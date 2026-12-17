import { describe, expect, it } from "vitest";
import {
  buildWhatsAppEnquiryMessage,
  corporateEnquirySchema,
  formatISTDateTime,
  generalEnquirySchema,
  generateReferenceNumber,
  getLeadStatusLabel,
  resolveEmailAction,
  resolvePhoneAction,
  resolveWhatsAppAction,
} from "../src/index.js";

describe("shared validation schemas", () => {
  it.each(["LOCAL_TRAVEL", "SELF_DRIVE_RENTAL", "INSTITUTIONAL_TENDERS", "PACKAGE_TRIPS"])(
    "accepts %s enquiries",
    (serviceType) => {
      const result = generalEnquirySchema.safeParse({
        enquiryType: "GENERAL",
        fullName: "Aarav Sharma",
        phone: "+91 98765 43210",
        serviceType,
        privacyConsent: true,
      });
      expect(result.success).toBe(true);
    },
  );

  it("requires pickupLocation for outstation and airport enquiries", () => {
    const result = generalEnquirySchema.safeParse({
      enquiryType: "GENERAL",
      fullName: "Aarav Sharma",
      phone: "+91 98765 43210",
      serviceType: "OUTSTATION_TRAVEL",
      privacyConsent: true,
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.pickupLocation).toBeDefined();
    }
  });

  it("rejects honeypot spam submissions", () => {
    const result = generalEnquirySchema.safeParse({
      enquiryType: "GENERAL",
      fullName: "Spam Bot",
      phone: "9876543210",
      serviceType: "LOCAL_TRAVEL",
      privacyConsent: true,
      website: "https://spam.example",
    });
    expect(result.success).toBe(false);
  });

  it("validates a valid corporate enquiry", () => {
    const result = corporateEnquirySchema.safeParse({
      enquiryType: "CORPORATE",
      companyName: "Meridian Logistics Pvt Ltd",
      fullName: "Priya Nair",
      phone: "9820012345",
      email: "priya@meridian.in",
      location: "Bengaluru",
      vehicleCount: 4,
      vehicleType: "INNOVA_CRYSTA",
      requiredDuration: "6 months",
      privacyConsent: true,
    });
    expect(result.success).toBe(true);
  });
});

describe("contact link generation & demo mode", () => {
  it("intercepts WhatsApp action in demo mode", () => {
    const res = resolveWhatsAppAction({
      whatsappNumber: "919876543210",
      businessName: "NS Tours and Travels",
      demoMode: true,
      serviceType: "OUTSTATION_TRAVEL",
    });
    expect(res.allowed).toBe(false);
    expect(res.demoMode).toBe(true);
    expect(res.href).toBeNull();
  });

  it("generates live WhatsApp URL when demo mode is off and number is valid", () => {
    const res = resolveWhatsAppAction({
      whatsappNumber: "+91 98765 43210",
      businessName: "NS Tours and Travels",
      demoMode: false,
      serviceType: "OUTSTATION_TRAVEL",
    });
    expect(res.allowed).toBe(true);
    expect(res.href).toContain("https://wa.me/919876543210?text=");
    expect(res.href).toContain(encodeURIComponent("outstation travel"));
  });

  it("intercepts phone and email in demo mode", () => {
    expect(resolvePhoneAction({ phoneNumber: "+91 98765 43210", demoMode: true }).allowed).toBe(
      false,
    );
    expect(
      resolveEmailAction({
        email: "info@nstours.in",
        businessName: "NS Tours and Travels",
        demoMode: true,
      }).allowed,
    ).toBe(false);
  });

  it("builds context-aware WhatsApp message", () => {
    const msg = buildWhatsAppEnquiryMessage("NS Tours and Travels", "AIRPORT_TRANSFER");
    expect(msg).toContain("airport transfers");
  });
});

describe("utilities", () => {
  it("formats reference number deterministically when date and suffix are provided", () => {
    const ref = generateReferenceNumber(new Date("2026-05-10T10:00:00Z"), "AB12");
    expect(ref).toBe("NST-20260510-AB12");
  });

  it("formats IST timestamps and lead status labels", () => {
    expect(formatISTDateTime("2026-05-10T06:30:00Z")).toContain("2026");
    expect(getLeadStatusLabel("QUOTATION_SENT")).toBe("Quotation Sent");
  });
});
