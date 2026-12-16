import type { Metadata } from "next";
import { ServiceDetailTemplate } from "../_components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Local Travel",
  description:
    "Comfortable local city travel, point-to-point pickups and full-day urban mobility enquiries with NS Tours and Travels.",
  alternates: { canonical: "/services/local-travel" },
};

export default function LocalTravelPage() {
  return (
    <ServiceDetailTemplate
      config={{
        serviceType: "LOCAL_TRAVEL",
        eyebrow: "Service / Local Travel",
        headline: "Calm, Flexible City & Day Travel",
        heroDescription:
          "Point-to-point urban rides, multi-stop business days and personal family schedules handled with comfort and care.",
        image: "/images/service-local.jpg",
        imageAlt: "Clean urban avenue at golden hour",
        overview: [
          "Navigating city schedules requires flexibility and dependable coordination. Whether you are attending back-to-back meetings, hosting visiting relatives or planning a full day of local errands, our local travel service adapts to your itinerary.",
          "Share your pickup area, approximate duration and passenger count to receive a clear quotation tailored to your day.",
        ],
        useCases: [
          "Full-day and half-day city travel requirements",
          "Multi-stop business meetings and client visits",
          "Family outings, shopping and social engagements",
          "Sightseeing and local city orientation for visitors",
        ],
        suitableVehicles: ["SEDAN", "SUV", "INNOVA_CRYSTA"],
        faqs: [
          {
            q: "Can I enquire for multi-stop local travel within the city?",
            a: "Yes. Mention your approximate hours and stops in the enquiry notes so our team can suggest the most suitable package or vehicle.",
          },
          {
            q: "Which vehicle is best for 4–6 passengers in the city?",
            a: "For 1–4 passengers, a Sedan is typically ideal. For 5–7 passengers or extra comfort, an SUV or Innova / Crysta is recommended.",
          },
        ],
      }}
    />
  );
}
