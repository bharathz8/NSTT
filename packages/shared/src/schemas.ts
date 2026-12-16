import { z } from "zod";
import {
  LEAD_STATUSES,
  SERVICE_TYPES,
  VEHICLE_CATEGORIES,
} from "./constants.js";

const phoneRegex = /^[+]?[\d\s()-]{7,20}$/;

const optionalTrimmedString = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Must be at most ${max} characters`)
    .optional()
    .transform((val) => (val === "" ? undefined : val));

const optionalEmail = z
  .string()
  .trim()
  .max(160, "Email must be at most 160 characters")
  .email("Please enter a valid email address")
  .optional()
  .or(z.literal("").transform(() => undefined));

const optionalTravelDate = z
  .string()
  .trim()
  .optional()
  .transform((val) => (val === "" ? undefined : val))
  .refine(
    (val) => {
      if (!val) return true;
      const parsed = Date.parse(val);
      return !Number.isNaN(parsed);
    },
    { message: "Please provide a valid travel date" },
  );

const generalEnquiryBaseSchema = z.object({
  enquiryType: z.literal("GENERAL"),
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(120, "Name must be at most 120 characters"),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Please enter a valid phone number (7–20 digits)"),
  email: optionalEmail,
  serviceType: z.enum(SERVICE_TYPES, {
    errorMap: () => ({ message: "Please select a travel service" }),
  }),
  travelDate: optionalTravelDate,
  pickupLocation: optionalTrimmedString(200),
  destination: optionalTrimmedString(200),
  passengerCount: z
    .union([z.number().int().min(1).max(200), z.nan(), z.undefined(), z.null()])
    .optional()
    .transform((val) => (typeof val === "number" && !Number.isNaN(val) ? val : undefined)),
  vehicleType: z
    .enum(VEHICLE_CATEGORIES)
    .optional()
    .or(z.literal("").transform(() => undefined)),
  message: optionalTrimmedString(2000),
  privacyConsent: z.literal(true, {
    errorMap: () => ({ message: "Please accept the privacy policy to submit your enquiry" }),
  }),
  privacyPolicyVersion: z.string().trim().max(40).optional(),
  website: z.string().max(0, "Invalid submission").optional(),
});

function validateGeneralPickup(
  data: z.infer<typeof generalEnquiryBaseSchema>,
  ctx: z.RefinementCtx,
) {
  if (
    (data.serviceType === "OUTSTATION_TRAVEL" || data.serviceType === "AIRPORT_TRANSFER") &&
    !data.pickupLocation
  ) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["pickupLocation"],
      message: "Pickup location is helpful for airport and outstation journeys",
    });
  }
}

export const generalEnquirySchema = generalEnquiryBaseSchema.superRefine(validateGeneralPickup);

export const corporateEnquirySchema = z.object({
  enquiryType: z.literal("CORPORATE"),
  companyName: z
    .string()
    .trim()
    .min(2, "Please enter your company name")
    .max(160, "Company name must be at most 160 characters"),
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter the contact person's name")
    .max(120, "Contact person name must be at most 120 characters"),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Please enter a valid phone number (7–20 digits)"),
  email: z
    .string()
    .trim()
    .min(1, "Business email is required for corporate enquiries")
    .max(160, "Email must be at most 160 characters")
    .email("Please enter a valid business email address"),
  location: z
    .string()
    .trim()
    .min(2, "Please enter your city or operating location")
    .max(200, "Location must be at most 200 characters"),
  vehicleCount: z
    .union([z.number().int().min(1).max(500), z.nan(), z.undefined(), z.null()])
    .optional()
    .transform((val) => (typeof val === "number" && !Number.isNaN(val) ? val : undefined)),
  vehicleType: z
    .enum(VEHICLE_CATEGORIES)
    .optional()
    .or(z.literal("").transform(() => undefined)),
  requiredDuration: optionalTrimmedString(120),
  message: optionalTrimmedString(2000),
  privacyConsent: z.literal(true, {
    errorMap: () => ({ message: "Please accept the privacy policy to submit your enquiry" }),
  }),
  privacyPolicyVersion: z.string().trim().max(40).optional(),
  website: z.string().max(0, "Invalid submission").optional(),
});

export const createEnquirySchema = z
  .discriminatedUnion("enquiryType", [generalEnquiryBaseSchema, corporateEnquirySchema])
  .superRefine((data, ctx) => {
    if (data.enquiryType === "GENERAL") {
      validateGeneralPickup(data, ctx);
    }
  });

export type GeneralEnquiryInput = z.input<typeof generalEnquirySchema>;
export type CorporateEnquiryInput = z.input<typeof corporateEnquirySchema>;
export type CreateEnquiryInput = z.infer<typeof createEnquirySchema>;

export const adminLoginSchema = z.object({
  email: z.string().trim().email("Valid email is required").max(160),
  password: z.string().min(8, "Password must be at least 8 characters").max(200),
});
export type AdminLoginInput = z.infer<typeof adminLoginSchema>;

export const updateLeadStatusSchema = z.object({
  status: z.enum(LEAD_STATUSES),
});
export type UpdateLeadStatusInput = z.infer<typeof updateLeadStatusSchema>;

export const createFollowUpNoteSchema = z.object({
  content: z
    .string()
    .trim()
    .min(2, "Note cannot be empty")
    .max(2000, "Note must be at most 2000 characters"),
});
export type CreateFollowUpNoteInput = z.infer<typeof createFollowUpNoteSchema>;

export const enquiryQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().trim().max(120).optional(),
  serviceType: z.enum(SERVICE_TYPES).optional(),
  status: z.enum(LEAD_STATUSES).optional(),
  dateFrom: z.string().trim().optional(),
  dateTo: z.string().trim().optional(),
  sort: z.enum(["newest", "oldest"]).default("newest"),
  archived: z.enum(["active", "archived", "all"]).default("active"),
});
export type EnquiryQueryInput = z.infer<typeof enquiryQuerySchema>;
