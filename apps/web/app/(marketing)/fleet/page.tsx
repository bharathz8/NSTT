import { MobileSlides } from "@/components/ui/MobileSlides";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Users } from "lucide-react";
import { VEHICLE_CATEGORIES, VEHICLE_META } from "@ns-tours/shared";
import { Milestones } from "@/components/sections/BrandIntroduction";
import { PageHeader } from "@/components/layout/PageHeader";
import { fleetPhotos } from "@/config/photos";
import { EditorialVisual } from "@/components/ui/EditorialVisual";
import { FinalConversionSection } from "@/components/sections/FinalConversionSection";

export const metadata: Metadata = {
  title: "Our Vehicles",
  description:
    "Explore passenger vehicle categories available for enquiry at NS Tours and Travels—Sedan, SUV, Innova / Crysta, Tempo Traveller, Mini Bus and Bus.",
  alternates: { canonical: "/fleet" },
};

export default function FleetPage() {
  return (
    <>
      <PageHeader
        panorama="fleet"
        eyebrow="Our vehicles"
        title="A fleet of"
        accent="500+ vehicles"
        description="Choose a vehicle for your group size and luggage. Our team confirms the model, seating and availability when preparing your quote."
        breadcrumbs={[{ label: "Our Vehicles" }]}
      />

      <section className="py-8 md:py-16">
        <div className="container-editorial mb-7 md:mb-14">
          <Milestones vehicles />
        </div>
        <div className="container-editorial">
          <MobileSlides
            label="vehicle"
            names={VEHICLE_CATEGORIES.map((cat) => VEHICLE_META[cat].label)}
            className="md:grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {VEHICLE_CATEGORIES.map((cat) => {
              const meta = VEHICLE_META[cat];
              return (
                <article
                  key={cat}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#E2DED5] bg-white shadow-xs"
                >
                  <div className="relative aspect-[16/10] bg-[#082B3D]">
                    <EditorialVisual
                      src={fleetPhotos[cat]}
                      alt={`${meta.label} illustrative category`}
                      fallbackTitle={meta.label}
                      fallbackSubtitle={meta.indicativeCapacity}
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4 md:p-6">
                    <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#F8F7F4] px-3 py-1 text-xs font-semibold text-[#0D506E]">
                      <Users className="h-3.5 w-3.5 text-[#C9A66B]" />
                      <span>{meta.indicativeCapacity}</span>
                    </div>
                    <h2 className="font-editorial mt-3 text-2xl font-semibold text-[#172B36]">
                      {meta.label}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#52636D]">{meta.summary}</p>
                    <ul className="mt-4 space-y-1.5">
                      {meta.useCases.map((uc) => (
                        <li key={uc} className="flex items-center gap-2 text-xs text-[#172B36]">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0D506E]" />
                          <span>{uc}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-6">
                      <Link
                        href={`/get-quote?vehicle=${cat}`}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#082B3D] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0D506E]"
                      >
                        <span>Enquire About {meta.label}</span>
                        <ArrowRight className="h-4 w-4 text-[#C9A66B]" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </MobileSlides>
        </div>

        <div className="container-editorial mt-10">
          <p className="text-xs text-[#52636D]">
            Note: Vehicle images and seating capacities are indicative for travel planning. Exact
            vehicle models, configurations and availability are confirmed by our team when preparing
            your quotation.
          </p>
        </div>
      </section>

      <FinalConversionSection />
    </>
  );
}
