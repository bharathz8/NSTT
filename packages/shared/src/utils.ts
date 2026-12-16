import { LEAD_STATUS_META, SERVICE_META, type LeadStatus, type ServiceType } from "./constants.js";

/**
 * Generates a human-readable enquiry reference number: NST-YYYYMMDD-XXXX
 */
export function generateReferenceNumber(date: Date = new Date(), suffix?: string): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  const code =
    suffix ??
    Math.random()
      .toString(36)
      .substring(2, 6)
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "X");
  return `NST-${year}${month}${day}-${code}`;
}

/**
 * Strips non-digit characters for international WhatsApp links.
 */
export function sanitizeWhatsAppNumber(raw: string): string {
  return raw.replace(/\D/g, "");
}

/**
 * Builds a context-aware prefilled WhatsApp enquiry message.
 */
export function buildWhatsAppEnquiryMessage(
  businessName: string,
  serviceType?: ServiceType,
  extraContext?: string,
): string {
  const servicePart = serviceType
    ? ` about ${SERVICE_META[serviceType].enquiryPrompt}`
    : "";
  const extraPart = extraContext ? ` (${extraContext})` : "";
  return `Hello ${businessName}, I would like to enquire${servicePart}${extraPart}. Please share more details.`;
}

export interface ContactActionResult {
  allowed: boolean;
  demoMode: boolean;
  href: string | null;
  displayTarget: string;
  message?: string;
}

/**
 * Generates a WhatsApp link when live, or returns a safe demo-mode result when demo mode is enabled.
 */
export function resolveWhatsAppAction(params: {
  whatsappNumber: string;
  businessName: string;
  demoMode: boolean;
  serviceType?: ServiceType;
  customMessage?: string;
}): ContactActionResult {
  const cleanNumber = sanitizeWhatsAppNumber(params.whatsappNumber);
  const text =
    params.customMessage ??
    buildWhatsAppEnquiryMessage(params.businessName, params.serviceType);

  if (params.demoMode || !cleanNumber || /^910+$|^0+$/.test(cleanNumber)) {
    return {
      allowed: false,
      demoMode: true,
      href: null,
      displayTarget: params.whatsappNumber || "Demo WhatsApp",
      message: text,
    };
  }

  return {
    allowed: true,
    demoMode: false,
    href: `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`,
    displayTarget: `+${cleanNumber}`,
    message: text,
  };
}

/**
 * Generates a tel: link when live, or intercepts in demo mode.
 */
export function resolvePhoneAction(params: {
  phoneNumber: string;
  demoMode: boolean;
}): ContactActionResult {
  const digits = params.phoneNumber.replace(/[^\d+]/g, "");
  if (params.demoMode || !digits || /^[+]?910+$|^[+]?0+$/.test(digits)) {
    return {
      allowed: false,
      demoMode: true,
      href: null,
      displayTarget: params.phoneNumber || "Demo Phone",
    };
  }

  return {
    allowed: true,
    demoMode: false,
    href: `tel:${digits}`,
    displayTarget: params.phoneNumber,
  };
}

/**
 * Generates a mailto: link when live, or intercepts in demo mode.
 */
export function resolveEmailAction(params: {
  email: string;
  businessName: string;
  demoMode: boolean;
  subject?: string;
}): ContactActionResult {
  const trimmed = params.email.trim();
  const isExample = trimmed.endsWith(".example.com") || trimmed.endsWith(".example");

  if (params.demoMode || !trimmed || isExample) {
    return {
      allowed: false,
      demoMode: true,
      href: null,
      displayTarget: trimmed || "Demo Email",
    };
  }

  const subject = encodeURIComponent(
    params.subject ?? `Travel Enquiry — ${params.businessName}`,
  );
  return {
    allowed: true,
    demoMode: false,
    href: `mailto:${trimmed}?subject=${subject}`,
    displayTarget: trimmed,
  };
}

/**
 * Formats a UTC timestamp or ISO string into Asia/Kolkata (IST) display format.
 */
export function formatISTDateTime(input: string | Date): string {
  const date = typeof input === "string" ? new Date(input) : input;
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

export function formatISTDate(input: string | Date): string {
  const date = typeof input === "string" ? new Date(input) : input;
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function getLeadStatusLabel(status: LeadStatus): string {
  return LEAD_STATUS_META[status]?.label ?? status;
}
