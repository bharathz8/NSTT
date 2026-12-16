import type { Metadata } from "next";
import { ServiceDetailTemplate } from "../_components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Outstation Travel",
  description:
    "Intercity highways, hill-station getaways and multi-day family or group outstation travel enquiries with NS Tours and Travels.",
  alternates: { canonical: "/services/outstation-travel" },
};

export default function OutstationTravelPage() {
  return (
    <ServiceDetailTemplate
      config={{
        serviceType: "OUTSTATION_TRAVEL",
        eyebrow: "Service / Outstation Travel",
        headline: "Intercity Highways & Memorable Getaways",
        heroDescription:
          "Travel between cities, hill stations and weekend destinations in spacious, highway-ready comfort.",
        image: "/images/service-outstation.jpg",
        imageAlt: "Scenic highway curving through misty green mountains",
        overview: [
          "Outstation journeys are best enjoyed when the travel itself feels unhurried and comfortable. From one-way intercity drops to multi-day family vacations, we coordinate vehicles suited to highway distances and mountain terrain.",
          "Tell us your pickup city, destination, travel dates and passenger count, and our team will prepare an outstation travel quotation for your itinerary.",
        ],
        useCases: [
          "Weekend hill-station and coastal getaways",
          "Multi-day family vacations and pilgrimage trips",
          "Intercity business visits and regional travel",
          "One-way or round-trip outstation itineraries",
        ],
        suitableVehicles: ["SEDAN", "SUV", "INNOVA_CRYSTA", "TEMPO_TRAVELLER"],
        faqs: [
          {
            q: "Can I request a multi-day outstation itinerary?",
            a: "Yes. Include your departure date, return date or approximate number of days in the enquiry form so we can quote accurately.",
          },
          {
            q: "What if we are travelling with family luggage?",
            a: "We recommend mentioning your passenger and luggage count; SUVs, Innova / Crysta and Tempo Travellers offer generous boot and cabin space.",
          },
        ],
      }}
    />
  );
}
