import type { Metadata } from "next";
import { ServiceDetailTemplate } from "../_components/ServiceDetailTemplate";
export const metadata: Metadata = {
  title: "Self-Drive Car Rentals",
  description:
    "Rent a car without a driver for a day in town or a longer road trip. Choose your pickup point, return time and preferred car.",
  alternates: { canonical: "/services/self-drive-car-rentals" },
};
export default function ServicePage() {
  return (
    <ServiceDetailTemplate
      config={{
        serviceType: "SELF_DRIVE_RENTAL",
        eyebrow: "Service / Self-Drive Car Rentals",
        headline: "Drive at Your Own Pace",
        heroDescription:
          "Rent a car without a driver for a day in town or a longer road trip. Choose your pickup point, return time and preferred car.",
        overview: [
          "Tell us where and when you want to collect the car. Include your return time and expected distance so we can check availability for the full rental period.",
          "Before booking, ask about licence requirements, the deposit, fuel policy, included kilometres and the return inspection.",
        ],
        useCases: [
          "Day rentals for errands or meetings",
          "Weekend road trips with friends",
          "Family visits with flexible stops",
        ],
        suitableVehicles: ["SEDAN", "SUV"],
        faqs: [
          {
            q: "Does the rental come with a driver?",
            a: "No. You drive the car yourself. For a trip with a driver, choose Local Travel or Outstation Travel.",
          },
          {
            q: "What should I include in my request?",
            a: "Include the pickup and return locations, dates and times, preferred vehicle and approximate distance. Keep licence photos and payment details out of the enquiry form.",
          },
        ],
      }}
    />
  );
}
