import { Router } from "express";
import rateLimit from "express-rate-limit";
import { createEnquirySchema, generateReferenceNumber } from "@ns-tours/shared";
import { env } from "../../config/env.js";
import { prisma } from "../../lib/prisma.js";
import { AppError } from "../../middleware/errorHandler.js";

export const publicEnquiriesRouter = Router();

const enquiryRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: env.NODE_ENV === "test" ? 100 : 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: {
      code: "RATE_LIMITED",
      message: "Too many enquiry submissions from this address. Please try again shortly.",
    },
  },
});

async function generateUniqueReferenceNumber(): Promise<string> {
  for (let attempt = 0; attempt < 5; attempt++) {
    const candidate = generateReferenceNumber();
    const existing = await prisma.enquiry.findUnique({
      where: { referenceNumber: candidate },
      select: { id: true },
    });
    if (!existing) return candidate;
  }
  return generateReferenceNumber(new Date(), Date.now().toString(36).slice(-4).toUpperCase());
}

publicEnquiriesRouter.post("/", enquiryRateLimiter, async (req, res, next) => {
  try {
    const parsed = createEnquirySchema.parse(req.body);
    const normalizedPhone = parsed.phone.replace(/\s+/g, " ").trim();
    const serviceType =
      parsed.enquiryType === "CORPORATE" ? "CORPORATE_TRANSPORTATION" : parsed.serviceType;

    // Duplicate submission protection: reject identical phone + serviceType within 2 minutes
    const twoMinutesAgo = new Date(Date.now() - 2 * 60 * 1000);
    const recentDuplicate = await prisma.enquiry.findFirst({
      where: {
        phone: normalizedPhone,
        serviceType,
        enquiryType: parsed.enquiryType,
        createdAt: { gte: twoMinutesAgo },
        deletedAt: null,
      },
      select: { referenceNumber: true },
    });

    if (recentDuplicate) {
      throw new AppError(
        409,
        "DUPLICATE_ENQUIRY",
        `We already received a similar enquiry recently (Reference: ${recentDuplicate.referenceNumber}). Our team will review it and contact you.`,
      );
    }

    const referenceNumber = await generateUniqueReferenceNumber();
    const now = new Date();
    const policyVersion = parsed.privacyPolicyVersion ?? "1.0-draft";

    const created = await prisma.$transaction(async (tx) => {
      const enquiry = await tx.enquiry.create({
        data: {
          referenceNumber,
          enquiryType: parsed.enquiryType,
          fullName: parsed.fullName,
          phone: normalizedPhone,
          email: parsed.email ?? null,
          serviceType,
          travelDate:
            parsed.enquiryType === "GENERAL" && parsed.travelDate
              ? new Date(parsed.travelDate)
              : null,
          pickupLocation: parsed.enquiryType === "GENERAL" ? (parsed.pickupLocation ?? null) : null,
          destination: parsed.enquiryType === "GENERAL" ? (parsed.destination ?? null) : null,
          passengerCount: parsed.enquiryType === "GENERAL" ? (parsed.passengerCount ?? null) : null,
          vehicleType: parsed.vehicleType ?? null,
          message: parsed.message ?? null,
          status: "NEW",
          privacyConsentAt: now,
          privacyPolicyVersion: policyVersion,
        },
      });

      if (parsed.enquiryType === "CORPORATE") {
        await tx.corporateEnquiryDetails.create({
          data: {
            enquiryId: enquiry.id,
            companyName: parsed.companyName,
            location: parsed.location,
            vehicleCount: parsed.vehicleCount ?? null,
            vehicleType: parsed.vehicleType ?? null,
            requiredDuration: parsed.requiredDuration ?? null,
          },
        });
      }

      await tx.leadStatusHistory.create({
        data: {
          enquiryId: enquiry.id,
          previousStatus: null,
          newStatus: "NEW",
          changedBy: null,
        },
      });

      return enquiry;
    });

    res.status(201).json({
      referenceNumber: created.referenceNumber,
      status: created.status,
      createdAt: created.createdAt.toISOString(),
      message: "Thank you for your enquiry. Our team will review your requirements and contact you.",
    });
  } catch (err) {
    next(err);
  }
});
