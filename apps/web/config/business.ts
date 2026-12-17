import {
  resolveEmailAction,
  resolvePhoneAction,
  resolveWhatsAppAction,
  type ServiceType,
} from "@ns-tours/shared";

const phone = process.env.NEXT_PUBLIC_BUSINESS_PHONE || "+91 91488 39097";
const address =
  process.env.NEXT_PUBLIC_BUSINESS_ADDRESS ||
  "#2, 31st Cross, 22nd Main, near Murugan Temple, Thilak Nagar, Jayanagar, Bengaluru 560041";

export const businessConfig = {
  name: process.env.NEXT_PUBLIC_BUSINESS_NAME || "NS Tours and Travels",
  phone,
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || phone.replace(/\D/g, ""),
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "nstoursandtravels2623@gmail.com",
  address,
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(address),
  hours: "10 AM to 6 PM",
  gstin: "29AAYFN0563F1ZT",
  leadership: [
    { name: "R Vivek", role: "Founder & Managing Partner", initials: "RV" },
    { name: "Kiran S", role: "Founder", initials: "KS" },
    { name: "Vinod Khar", role: "Co-founder", initials: "VK" },
  ],
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  privacyPolicyVersion: process.env.NEXT_PUBLIC_PRIVACY_POLICY_VERSION || "1.0-draft",
  demoMode: process.env.NEXT_PUBLIC_DEMO_MODE === "true",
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
