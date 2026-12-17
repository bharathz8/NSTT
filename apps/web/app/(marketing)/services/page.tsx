import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { TravelServicesSection } from "@/components/sections/TravelServicesSection";
import { FinalConversionSection } from "@/components/sections/FinalConversionSection";

export const metadata: Metadata = {
  title: "Travel Services",
  description:
    "Explore self-drive car rentals, package trips, school and college tenders, local and outstation travel, airport transfers and group or corporate transport.",
  alternates: { canonical: "/services" },
};

export default function ServicesOverviewPage() {
  return (
    <>
      <PageHeader
        panorama="services"
        eyebrow="Bengaluru & beyond"
        title="Travel services"
        accent="& car rentals"
        description="Drive yourself, plan a group holiday or request a transport quote for your business, school or college."
        breadcrumbs={[{ label: "Services" }]}
      />
      <TravelServicesSection />
      <FinalConversionSection />
    </>
  );
}
