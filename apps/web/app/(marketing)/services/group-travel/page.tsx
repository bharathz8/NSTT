import type { Metadata } from "next";
import { ServiceDetailTemplate } from "../_components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Group Travel",
  description:
    "Tempo Travellers, Mini Buses and Coaches for family reunions, weddings, corporate offsites and group tours.",
  alternates: { canonical: "/services/group-travel" },
};

export default function GroupTravelPage() {
  return (
    <ServiceDetailTemplate
      config={{
        serviceType: "GROUP_TRAVEL",
        eyebrow: "Service / Group Travel",
        headline: "Travel Together in Spacious Comfort",
        heroDescription:
          "Coordinated Tempo Travellers, mini buses and buses for family tours, celebrations, institutional trips and team offsites.",
        image: "/images/service-group.jpg",
        imageAlt: "Panoramic mountain pass road overlooking green valleys",
        overview: [
          "Travelling as a group is far more enjoyable when everyone shares the same journey. Instead of splitting across multiple cars, our group transportation options keep families, colleagues and guests together.",
          "Tell us your group size, itinerary and preferred dates so our coordinators can recommend the right vehicle category.",
        ],
        useCases: [
          "Extended family holidays and weekend retreats",
          "Wedding guest shuttles and celebration logistics",
          "Corporate team offsites and conference delegations",
          "Educational, institutional and community group tours",
        ],
        suitableVehicles: ["TEMPO_TRAVELLER", "MINI_BUS", "BUS"],
        faqs: [
          {
            q: "How do I choose between a Tempo Traveller, Mini Bus and Bus?",
            a: "As an indicative guide, Tempo Travellers suit 12–17 passengers, Mini Buses suit 20–27 passengers, and Buses suit 35–49 passengers. Our team will confirm the best fit.",
          },
          {
            q: "Can we enquire for multiple vehicles for a wedding or large event?",
            a: "Yes. Mention the total headcount and shuttle schedule in your enquiry notes and we will coordinate a tailored quotation.",
          },
        ],
      }}
    />
  );
}
