import type { Metadata } from "next";
import { ServiceDetailTemplate } from "../_components/ServiceDetailTemplate";
export const metadata: Metadata = {
  title: "Package Trips",
  description:
    "Plan a weekend escape or a multi-day tour with transport, sightseeing stops and an itinerary shaped around your group.",
  alternates: { canonical: "/services/package-trips" },
};
export default function ServicePage() {
  return (
    <ServiceDetailTemplate
      config={{
        serviceType: "PACKAGE_TRIPS",
        eyebrow: "Service / Package Trips",
        headline: "Package Trips for Your Group",
        heroDescription:
          "Plan a weekend escape or a multi-day tour with transport, sightseeing stops and an itinerary shaped around your group.",
        overview: [
          "Start with your departure city, travel dates and group size. Tell us which places you want to visit and how much time you want at each stop.",
          "Ask for a day-by-day itinerary and a breakdown of costs. Confirm whether the quote covers accommodation, meals, entry tickets, parking and tolls before booking.",
        ],
        useCases: [
          "Weekend hill station breaks",
          "Family sightseeing holidays",
          "Multi-city tours and pilgrimage routes",
        ],
        suitableVehicles: ["SEDAN", "SUV", "TEMPO_TRAVELLER", "BUS"],
        faqs: [
          {
            q: "Can we change the itinerary?",
            a: "Share your preferred stops, rest days and daily driving time when requesting a quote so the team can plan around them.",
          },
          {
            q: "Are hotels and meals included?",
            a: "Inclusions vary by itinerary. Mention what you need and check the written quote for accommodation, meals and activities.",
          },
        ],
      }}
    />
  );
}
