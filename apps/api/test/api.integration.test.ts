import request from "supertest";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";
import { hashPassword } from "../src/lib/crypto.js";
import { prisma } from "../src/lib/prisma.js";

const app = createApp();
const testAdminEmail = `test-admin-${Date.now()}@nstours.local`;
const testAdminPassword = "TestPassword!2026#Secure";
let dbAvailable = false;
let adminUserId = "";

beforeAll(async () => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    dbAvailable = true;
    const passwordHash = await hashPassword(testAdminPassword);
    const admin = await prisma.adminUser.create({
      data: {
        email: testAdminEmail,
        passwordHash,
        displayName: "Integration Test Admin",
        isActive: true,
      },
    });
    adminUserId = admin.id;
  } catch {
    dbAvailable = false;
  }
});

afterAll(async () => {
  if (dbAvailable && adminUserId) {
    await prisma.enquiry.deleteMany({
      where: { phone: { startsWith: "+91 99999" } },
    });
    await prisma.adminUser.deleteMany({
      where: { id: adminUserId },
    });
  }
  await prisma.$disconnect();
});

describe("API Integration Tests", () => {
  it("GET /api/v1/health returns 200", async () => {
    const res = await request(app).get("/api/v1/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
  });

  it("rejects unauthorized admin requests", async () => {
    const res = await request(app).get("/api/v1/admin/dashboard/summary");
    expect(res.status).toBe(401);
  });

  it("handles full enquiry & admin lead management lifecycle", async (ctx) => {
    if (!dbAvailable) {
      ctx.skip();
      return;
    }

    // 1. Invalid enquiry rejected
    const badRes = await request(app).post("/api/v1/enquiries").send({
      enquiryType: "GENERAL",
      fullName: "A",
      phone: "123",
      serviceType: "LOCAL_TRAVEL",
      privacyConsent: false,
    });
    expect(badRes.status).toBe(400);

    // 2. Submit general enquiry
    const uniquePhone = `+91 99999 ${Math.floor(10000 + Math.random() * 89999)}`;
    const genRes = await request(app).post("/api/v1/enquiries").send({
      enquiryType: "GENERAL",
      fullName: "Ananya Rao",
      phone: uniquePhone,
      email: "ananya@example.com",
      serviceType: "OUTSTATION_TRAVEL",
      pickupLocation: "Pune",
      destination: "Lonavala",
      passengerCount: 4,
      vehicleType: "INNOVA_CRYSTA",
      privacyConsent: true,
    });
    expect(genRes.status).toBe(201);
    expect(genRes.body.referenceNumber).toMatch(/^NST-\d{8}-/);

    // 3. Duplicate submission within 2 minutes rejected
    const dupRes = await request(app).post("/api/v1/enquiries").send({
      enquiryType: "GENERAL",
      fullName: "Ananya Rao",
      phone: uniquePhone,
      serviceType: "OUTSTATION_TRAVEL",
      pickupLocation: "Pune",
      privacyConsent: true,
    });
    expect(dupRes.status).toBe(409);

    // 4. Submit corporate enquiry
    const corpPhone = `+91 99999 ${Math.floor(10000 + Math.random() * 89999)}`;
    const corpRes = await request(app).post("/api/v1/enquiries").send({
      enquiryType: "CORPORATE",
      companyName: "Acme Mobility Corp",
      fullName: "Karthik Menon",
      phone: corpPhone,
      email: "karthik@acmemobility.in",
      location: "Hyderabad",
      vehicleCount: 6,
      vehicleType: "TEMPO_TRAVELLER",
      requiredDuration: "12 months",
      privacyConsent: true,
    });
    expect(corpRes.status).toBe(201);

    // 5. Admin login
    const agent = request.agent(app);
    const loginRes = await agent.post("/api/v1/admin/auth/login").send({
      email: testAdminEmail,
      password: testAdminPassword,
    });
    expect(loginRes.status).toBe(200);
    const csrfToken = loginRes.body.csrfToken as string;
    expect(csrfToken).toBeTruthy();

    // 6. Search & list enquiries
    const listRes = await agent.get(`/api/v1/admin/enquiries?search=${encodeURIComponent("Ananya")}`);
    expect(listRes.status).toBe(200);
    expect(listRes.body.items.length).toBeGreaterThanOrEqual(1);
    const enquiryId = listRes.body.items[0].id as string;

    // 7. Update status (with CSRF)
    const statusRes = await agent
      .patch(`/api/v1/admin/enquiries/${enquiryId}/status`)
      .set("x-csrf-token", csrfToken)
      .send({ status: "CONTACTED" });
    expect(statusRes.status).toBe(200);
    expect(statusRes.body.enquiry.status).toBe("CONTACTED");

    // 8. Add follow-up note
    const noteRes = await agent
      .post(`/api/v1/admin/enquiries/${enquiryId}/notes`)
      .set("x-csrf-token", csrfToken)
      .send({ content: "Spoke with customer, sharing quotation shortly." });
    expect(noteRes.status).toBe(201);

    // 9. Verify history & notes
    const detailRes = await agent.get(`/api/v1/admin/enquiries/${enquiryId}`);
    expect(detailRes.status).toBe(200);
    expect(detailRes.body.enquiry.followUpNotes.length).toBe(1);
    expect(detailRes.body.enquiry.statusHistory.length).toBe(2);

    // 10. Archive & restore
    const archRes = await agent
      .patch(`/api/v1/admin/enquiries/${enquiryId}/archive`)
      .set("x-csrf-token", csrfToken);
    expect(archRes.status).toBe(200);
    expect(archRes.body.enquiry.archivedAt).toBeTruthy();

    const restRes = await agent
      .patch(`/api/v1/admin/enquiries/${enquiryId}/restore`)
      .set("x-csrf-token", csrfToken);
    expect(restRes.status).toBe(200);
    expect(restRes.body.enquiry.archivedAt).toBeNull();

    // 11. Soft delete
    const delRes = await agent
      .delete(`/api/v1/admin/enquiries/${enquiryId}`)
      .set("x-csrf-token", csrfToken);
    expect(delRes.status).toBe(200);

    // 12. Logout revokes session
    const logoutRes = await agent
      .post("/api/v1/admin/auth/logout")
      .set("x-csrf-token", csrfToken);
    expect(logoutRes.status).toBe(200);

    const afterLogout = await agent.get("/api/v1/admin/auth/me");
    expect(afterLogout.status).toBe(401);
  });
});
