import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { TravelServicesSection } from "@/components/sections/TravelServicesSection";
import { FinalConversionSection } from "@/components/sections/FinalConversionSection";

export const metadata: Metadata = {
  title: "Travel Services",
  description:
    "Explore Local Travel, Outstation Travel, Airport Transfers, Corporate Transportation and Group Travel services from NS Tours and Travels.",
  alternates: { canonical: "/services" },
};

export default function ServicesOverviewPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Services"
        title="Passenger & Corporate Transportation Services"
        description="Choose the travel service that fits your schedule—from short city transfers to long-term corporate vehicle arrangements."
        breadcrumbs={[{ label: "Services" }]}
      />
      <TravelServicesSection />
      <FinalConversionSection />
    </>
  );
}
