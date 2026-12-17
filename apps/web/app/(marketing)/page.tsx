import type { Metadata } from "next";
import { CinematicHero } from "@/components/hero/CinematicHero";
import { BrandIntroduction } from "@/components/sections/BrandIntroduction";
import { CorporateHighlightSection } from "@/components/sections/CorporateHighlightSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalConversionSection } from "@/components/sections/FinalConversionSection";
import { JourneySelector } from "@/components/sections/JourneySelector";
import { JourneyStorytelling } from "@/components/sections/JourneyStorytelling";
import { TravelServicesSection } from "@/components/sections/TravelServicesSection";
import { VehicleShowcase } from "@/components/sections/VehicleShowcase";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";

export const metadata: Metadata = {
  title: "NS Tours and Travels | Every Journey. An Extraordinary Experience.",
  description:
    "Discover comfortable local travel, outstation trips, airport transfers, group journeys and corporate transportation with NS Tours and Travels.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <CinematicHero />
      <JourneySelector />
      <BrandIntroduction />
      <TravelServicesSection compact />
      <JourneyStorytelling />
      <CorporateHighlightSection />
      <VehicleShowcase />
      <WhyChooseSection />
      <FaqSection />
      <FinalConversionSection />
    </>
  );
}
