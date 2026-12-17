export const BRAND_COLORS = {
  primary: "#0D506E",
  darkHero: "#082B3D",
  accent: "#C9A66B",
  canvas: "#F8F7F4",
  text: "#172B36",
  surface: "#FFFFFF",
} as const;

export const ENQUIRY_TYPES = ["GENERAL", "CORPORATE"] as const;
export type EnquiryType = (typeof ENQUIRY_TYPES)[number];

export const SERVICE_TYPES = [
  "LOCAL_TRAVEL",
  "OUTSTATION_TRAVEL",
  "AIRPORT_TRANSFER",
  "CORPORATE_TRANSPORTATION",
  "GROUP_TRAVEL",
  "SELF_DRIVE_RENTAL",
  "INSTITUTIONAL_TENDERS",
  "PACKAGE_TRIPS",
] as const;
export type ServiceType = (typeof SERVICE_TYPES)[number];

export const SERVICE_META: Record<
  ServiceType,
  {
    label: string;
    shortLabel: string;
    slug: string;
    href: string;
    enquiryPrompt: string;
    notesHint?: string;
    destinationField?: { label: string; placeholder: string };
  }
> = {
  LOCAL_TRAVEL: {
    label: "Local Travel",
    shortLabel: "Local",
    slug: "local-travel",
    href: "/services/local-travel",
    enquiryPrompt: "local travel",
  },
  OUTSTATION_TRAVEL: {
    label: "Outstation Travel",
    shortLabel: "Outstation",
    slug: "outstation-travel",
    href: "/services/outstation-travel",
    enquiryPrompt: "outstation travel",
  },
  AIRPORT_TRANSFER: {
    label: "Airport Transfers",
    shortLabel: "Airport",
    slug: "airport-transfers",
    href: "/services/airport-transfers",
    enquiryPrompt: "airport transfers",
  },
  CORPORATE_TRANSPORTATION: {
    label: "Corporate Transportation",
    shortLabel: "Corporate",
    slug: "corporate-transportation",
    href: "/services/corporate-transportation",
    enquiryPrompt: "corporate transportation",
  },
  SELF_DRIVE_RENTAL: {
    label: "Self-Drive Car Rentals",
    shortLabel: "Self-Drive",
    slug: "self-drive-car-rentals",
    href: "/services/self-drive-car-rentals",
    enquiryPrompt: "self-drive car rentals",
    destinationField: { label: "Return Location", placeholder: "Where will you return the car?" },
    notesHint: "Pickup and return dates, times, locations and estimated distance",
  },
  INSTITUTIONAL_TENDERS: {
    label: "Institutional Tenders",
    shortLabel: "Tenders",
    slug: "institutional-tenders",
    href: "/services/institutional-tenders",
    enquiryPrompt: "institutional tenders",
    destinationField: { label: "School or College", placeholder: "Institution and campus" },
    notesHint:
      "School or college name, tender reference, deadline, routes, total riders and duration",
  },
  PACKAGE_TRIPS: {
    label: "Package Trips",
    shortLabel: "Packages",
    slug: "package-trips",
    href: "/services/package-trips",
    enquiryPrompt: "package trips",
    notesHint: "Destinations, number of days, budget and preferred package inclusions",
  },
  GROUP_TRAVEL: {
    label: "Group Travel",
    shortLabel: "Group",
    slug: "group-travel",
    href: "/services/group-travel",
    enquiryPrompt: "group travel",
  },
};

export const VEHICLE_CATEGORIES = [
  "SEDAN",
  "SUV",
  "INNOVA_CRYSTA",
  "TEMPO_TRAVELLER",
  "MINI_BUS",
  "BUS",
] as const;
export type VehicleCategory = (typeof VEHICLE_CATEGORIES)[number];

export const VEHICLE_META: Record<
  VehicleCategory,
  {
    label: string;
    indicativeCapacity: string;
    useCases: string[];
    summary: string;
  }
> = {
  SEDAN: {
    label: "Sedan",
    indicativeCapacity: "Indicative: up to 4 passengers",
    useCases: ["Airport transfers", "Executive city travel", "Solo & couple trips"],
    summary:
      "Comfortable, quiet cabin suited for city commutes, airport pickups and business meetings.",
  },
  SUV: {
    label: "SUV",
    indicativeCapacity: "Indicative: up to 6–7 passengers",
    useCases: ["Family outstation trips", "Hill & highway journeys", "Extra luggage travel"],
    summary: "Spacious seating and elevated ride comfort for highway drives and family getaways.",
  },
  INNOVA_CRYSTA: {
    label: "Innova / Crysta",
    indicativeCapacity: "Indicative: up to 6–7 passengers",
    useCases: ["Corporate executive travel", "Long-distance outstation", "VIP airport transfers"],
    summary:
      "Refined multi-purpose travel with generous legroom for extended journeys and business guests.",
  },
  TEMPO_TRAVELLER: {
    label: "Tempo Traveller",
    indicativeCapacity: "Indicative: 12–17 passengers",
    useCases: ["Family group tours", "Team offsites", "Pilgrimage & weekend retreats"],
    summary:
      "Coordinated group seating with ample luggage space so everyone travels together comfortably.",
  },
  MINI_BUS: {
    label: "Mini Bus",
    indicativeCapacity: "Indicative: 20–27 passengers",
    useCases: ["Medium corporate groups", "Wedding guest transport", "Event shuttles"],
    summary:
      "Reliable mid-size group transport for conferences, celebrations and institutional outings.",
  },
  BUS: {
    label: "Bus",
    indicativeCapacity: "Indicative: 35–49 passengers",
    useCases: ["Large employee shuttles", "Educational & tour groups", "Multi-city group charters"],
    summary:
      "Full-scale coach transportation for large delegations, corporate events and group itineraries.",
  },
};

export const LEAD_STATUSES = [
  "NEW",
  "CONTACTED",
  "QUOTATION_SENT",
  "NEGOTIATION",
  "CONVERTED_WON",
  "CLOSED_LOST",
] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const LEAD_STATUS_META: Record<
  LeadStatus,
  {
    label: string;
    description: string;
    badgeVariant: "info" | "warning" | "accent" | "neutral" | "success" | "danger";
  }
> = {
  NEW: {
    label: "New",
    description: "Enquiry received and awaiting initial outreach.",
    badgeVariant: "info",
  },
  CONTACTED: {
    label: "Contacted",
    description: "Team has reached out to confirm travel details.",
    badgeVariant: "warning",
  },
  QUOTATION_SENT: {
    label: "Quotation Sent",
    description: "Travel quotation shared with the customer.",
    badgeVariant: "accent",
  },
  NEGOTIATION: {
    label: "Negotiation",
    description: "Discussing itinerary, vehicle options or commercial terms.",
    badgeVariant: "neutral",
  },
  CONVERTED_WON: {
    label: "Converted / Won",
    description: "Enquiry confirmed and converted into a customer engagement.",
    badgeVariant: "success",
  },
  CLOSED_LOST: {
    label: "Closed / Lost",
    description: "Enquiry closed without conversion.",
    badgeVariant: "danger",
  },
};
