import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PrismaClient } from "@prisma/client";
import { generateReferenceNumber } from "@ns-tours/shared";
import { hashPassword } from "../src/lib/crypto.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../../../.env") });
dotenv.config({ path: path.resolve(__dirname, "../.env") });

if (process.env.NODE_ENV === "production") {
  console.error("Refusing to run development seed script in production.");
  process.exit(1);
}

const prisma = new PrismaClient();

async function main() {
  const devEmail = (process.env.ADMIN_EMAIL || "admin@nstours.local").toLowerCase();
  const devPassword = process.env.ADMIN_PASSWORD || "DevAdmin!2026#Local";

  const passwordHash = await hashPassword(devPassword);
  const admin = await prisma.adminUser.upsert({
    where: { email: devEmail },
    update: { passwordHash, isActive: true },
    create: {
      email: devEmail,
      passwordHash,
      displayName: "NS Operations Lead (Dev)",
      isActive: true,
    },
  });

  const existingCount = await prisma.enquiry.count();
  if (existingCount === 0) {
    const sampleEnquiries = [
      {
        referenceNumber: generateReferenceNumber(new Date(), "D101"),
        enquiryType: "GENERAL" as const,
        fullName: "Rohan Deshmukh (Demo)",
        phone: "+91 90000 11101",
        email: "rohan.demo@example.com",
        serviceType: "OUTSTATION_TRAVEL" as const,
        travelDate: new Date(Date.now() + 7 * 86400000),
        pickupLocation: "Pune City",
        destination: "Mahabaleshwar",
        passengerCount: 5,
        vehicleType: "INNOVA_CRYSTA" as const,
        message: "Demo enquiry: Family weekend trip, looking for comfortable highway travel.",
        status: "NEW" as const,
      },
      {
        referenceNumber: generateReferenceNumber(new Date(), "D102"),
        enquiryType: "GENERAL" as const,
        fullName: "Meera Krishnan (Demo)",
        phone: "+91 90000 11102",
        email: "meera.demo@example.com",
        serviceType: "AIRPORT_TRANSFER" as const,
        travelDate: new Date(Date.now() + 2 * 86400000),
        pickupLocation: "Indiranagar",
        destination: "Kempegowda International Airport",
        passengerCount: 2,
        vehicleType: "SEDAN" as const,
        message: "Demo enquiry: Early morning flight pickup with 2 large suitcases.",
        status: "CONTACTED" as const,
      },
      {
        referenceNumber: generateReferenceNumber(new Date(), "D103"),
        enquiryType: "CORPORATE" as const,
        fullName: "Vikram Kulkarni (Demo)",
        phone: "+91 90000 11103",
        email: "vikram.demo@example.com",
        serviceType: "CORPORATE_TRANSPORTATION" as const,
        vehicleType: "TEMPO_TRAVELLER" as const,
        message: "Demo enquiry: Monthly shift transportation requirement for engineering team.",
        status: "QUOTATION_SENT" as const,
        corporate: {
          companyName: "Vertex Precision Systems (Demo)",
          location: "Bengaluru",
          vehicleCount: 3,
          vehicleType: "TEMPO_TRAVELLER" as const,
          requiredDuration: "12 months",
        },
      },
    ];

    for (const item of sampleEnquiries) {
      const enquiry = await prisma.enquiry.create({
        data: {
          referenceNumber: item.referenceNumber,
          enquiryType: item.enquiryType,
          fullName: item.fullName,
          phone: item.phone,
          email: item.email,
          serviceType: item.serviceType,
          travelDate: item.travelDate ?? null,
          pickupLocation: item.pickupLocation ?? null,
          destination: item.destination ?? null,
          passengerCount: item.passengerCount ?? null,
          vehicleType: item.vehicleType,
          message: item.message,
          status: item.status,
          privacyConsentAt: new Date(),
          privacyPolicyVersion: "1.0-draft",
        },
      });

      if (item.corporate) {
        await prisma.corporateEnquiryDetails.create({
          data: {
            enquiryId: enquiry.id,
            ...item.corporate,
          },
        });
      }

      await prisma.leadStatusHistory.create({
        data: {
          enquiryId: enquiry.id,
          previousStatus: null,
          newStatus: "NEW",
          changedBy: null,
        },
      });

      if (item.status !== "NEW") {
        await prisma.leadStatusHistory.create({
          data: {
            enquiryId: enquiry.id,
            previousStatus: "NEW",
            newStatus: item.status,
            changedBy: admin.id,
          },
        });
      }
    }
    console.log("Seeded 3 demo enquiries.");
  }

  console.log(`Development seed complete. Dev admin email: ${devEmail}`);
}

main()
  .catch((err) => {
    console.error("Seed error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
