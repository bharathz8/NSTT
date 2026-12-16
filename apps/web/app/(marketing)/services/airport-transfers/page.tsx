import type { Metadata } from "next";
import { ServiceDetailTemplate } from "../_components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Airport Transfers",
  description:
    "Coordinated airport pickups and drops for individuals, families and corporate guests with NS Tours and Travels.",
  alternates: { canonical: "/services/airport-transfers" },
};

export default function AirportTransfersPage() {
  return (
    <ServiceDetailTemplate
      config={{
        serviceType: "AIRPORT_TRANSFER",
        eyebrow: "Service / Airport Transfers",
        headline: "Coordinated Arrivals & Departures",
        heroDescription:
          "Smooth, comfortable airport pickups and drops tailored around your terminal, flight timing and luggage needs.",
        image: "/images/service-airport.jpg",
        imageAlt: "Modern international airport terminal concourse",
        overview: [
          "The start and end of a flight should feel calm and predictable. Whether you are heading to the terminal for an early morning departure or arranging a pickup for visiting colleagues and family, we coordinate airport transfers around your schedule.",
          "Share your pickup address, terminal or airport name, travel date and luggage details when requesting a quotation.",
        ],
        useCases: [
          "Individual and family airport departures and arrivals",
          "Executive and VIP guest airport pickups",
          "Group airport transfers with extra luggage capacity",
          "Direct transfers between airports and outstation destinations",
        ],
        suitableVehicles: ["SEDAN", "INNOVA_CRYSTA", "SUV", "TEMPO_TRAVELLER"],
        faqs: [
          {
            q: "Should I mention my flight timing in the enquiry?",
            a: "Yes. Including your approximate arrival or departure window in the notes helps our team plan the transfer smoothly.",
          },
          {
            q: "Can you accommodate extra suitcases?",
            a: "Yes. Let us know your passenger and baggage count so we can suggest an Innova / Crysta, SUV or Tempo Traveller if needed.",
          },
        ],
      }}
    />
  );
}
