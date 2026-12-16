import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { EditorialVisual } from "@/components/ui/EditorialVisual";
import { FinalConversionSection } from "@/components/sections/FinalConversionSection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about NS Tours and Travels—our service philosophy, passenger transportation offerings and customer-focused approach.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About NS Tours and Travels"
        title="Thoughtful Travel Coordination for Every Journey"
        description="We provide comfortable, dependable passenger transportation for individuals, families, groups and corporate organisations."
        breadcrumbs={[{ label: "About Us" }]}
      />

      <section className="py-16 md:py-24">
        <div className="container-editorial grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#082B3D] shadow-md">
              <EditorialVisual
                src="/images/brand-intro.jpg"
                alt="Scenic mountain highway in mist"
                fallbackTitle="NS Tours and Travels"
                fallbackSubtitle="Journey-focused passenger transportation"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0D506E]">
              Service Philosophy
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#172B36]">
              Focused on Comfort, Clarity &amp; Reliability
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#52636D]">
              Whether planning a weekend family trip, coordinating an airport pickup for visiting
              guests or structuring daily employee transportation, travellers deserve clear
              communication and well-suited vehicles.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#52636D]">
              Rather than treating travel as a generic transaction, we review each enquiry
              individually—matching vehicle categories, luggage capacity and routing preferences to
              your exact schedule.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                "Individual, family and tourist travel enquiries",
                "Corporate and employee transportation coordination",
                "Multi-category vehicle options from sedans to buses",
                "Direct communication by enquiry form, phone or WhatsApp",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-[#172B36]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D506E]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/get-quote"
                className="inline-flex items-center gap-2 rounded-md bg-[#C9A66B] px-6 py-3 text-sm font-semibold text-[#082B3D] hover:bg-[#b8955a]"
              >
                <span>Plan Your Journey</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-[#E2DED5] bg-white px-6 py-3 text-sm font-semibold text-[#172B36] hover:bg-[#F8F7F4]"
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#E2DED5] bg-white py-16">
        <div className="container-editorial">
          <div className="rounded-lg border border-[#E2DED5] bg-[#F8F7F4] p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0D506E]">
              Service Areas
            </p>
            <h2 className="font-editorial mt-2 text-2xl font-semibold text-[#172B36]">
              Local, Intercity &amp; Corporate Coverage
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#52636D]">
              Our team supports local city travel, airport transfers, outstation routes and corporate
              site transportation. Share your pickup city and destination in our enquiry form so we
              can confirm coverage and vehicle options for your itinerary.
            </p>
          </div>
        </div>
      </section>

      <FinalConversionSection />
    </>
  );
}
