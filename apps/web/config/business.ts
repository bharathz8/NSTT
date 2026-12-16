import {
  resolveEmailAction,
  resolvePhoneAction,
  resolveWhatsAppAction,
  type ServiceType,
} from "@ns-tours/shared";

const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE !== "false";

export const businessConfig = {
  name: process.env.NEXT_PUBLIC_BUSINESS_NAME || "NS Tours and Travels",
  phone: process.env.NEXT_PUBLIC_BUSINESS_PHONE || "+91 00000 00000 (Demo)",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "910000000000",
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "enquiries@nstours.example.com",
  address:
    process.env.NEXT_PUBLIC_BUSINESS_ADDRESS ||
    "Demo Office Address — To Be Confirmed by Client",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  privacyPolicyVersion: process.env.NEXT_PUBLIC_PRIVACY_POLICY_VERSION || "1.0-draft",
  demoMode: isDemoMode,
  social: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || "",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
  },
} as const;

export function getWhatsAppAction(serviceType?: ServiceType, customMessage?: string) {
  return resolveWhatsAppAction({
    whatsappNumber: businessConfig.whatsappNumber,
    businessName: businessConfig.name,
    demoMode: businessConfig.demoMode,
    serviceType,
    customMessage,
  });
}

export function getPhoneAction() {
  return resolvePhoneAction({
    phoneNumber: businessConfig.phone,
    demoMode: businessConfig.demoMode,
  });
}

export function getEmailAction(subject?: string) {
  return resolveEmailAction({
    email: businessConfig.email,
    businessName: businessConfig.name,
    demoMode: businessConfig.demoMode,
    subject,
  });
}
