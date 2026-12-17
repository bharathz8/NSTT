import { servicePhotos } from "@/config/photos";
import { Suspense } from "react";
import type { Metadata } from "next";
import { Briefcase, Building, Car, FileCheck2, HardHat, Layers } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { CorporateEnquiryForm } from "@/components/enquiry/CorporateEnquiryForm";
import { EditorialVisual } from "@/components/ui/EditorialVisual";

export const metadata: Metadata = {
  title: "Corporate Transportation",
  description:
    "Employee transportation, dedicated vehicles, contract mobility, project site transport and multi-vehicle corporate enquiries.",
  alternates: { canonical: "/services/corporate-transportation" },
};

const OFFERINGS = [
  {
    title: "Employee Transportation",
    description:
      "Structured daily commute and shift-based transportation planning for office campuses and operations centres.",
    icon: Building,
  },
  {
    title: "Corporate Travel",
    description:
      "Executive airport transfers, client visits and intercity business travel coordinated with professionalism.",
    icon: Briefcase,
  },
  {
    title: "Dedicated Vehicles",
    description:
      "Dedicated vehicle arrangements for leadership, visiting teams and recurring departmental mobility.",
    icon: Car,
  },
  {
    title: "Contract Transportation",
    description:
      "Yearly contracts for recurring routes. Share your start date, shift timings and expected passenger count.",
    icon: FileCheck2,
  },
  {
    title: "Project & Site Transportation",
    description:
      "Reliable crew and staff movement for engineering sites, infrastructure projects and off-campus facilities.",
    icon: HardHat,
  },
  {
    title: "Multiple Vehicle Requirements",
    description:
      "Scalable multi-vehicle coordination for conferences, townhalls, corporate offsites and onboarding batches.",
    icon: Layers,
  },
];

export default function CorporateTransportationPage() {
  return (
    <>
      <PageHeader
        eyebrow="Corporate Solutions"
        title="Corporate & Employee Transportation"
        description="We serve 12+ corporate clients with employee pickups, business travel and yearly transport contracts."
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: "Corporate Transportation" },
        ]}
      />

      <section className="py-16 md:py-24">
        <div className="container-editorial grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0D506E]">
              Built for Organisations
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#172B36]">
              Dependable Mobility for Teams &amp; Operations
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#52636D]">
              Managing employee commutes, executive travel and multi-vehicle project requirements
              demands responsive coordination. We work with businesses to understand shift
              schedules, vehicle categories, operating locations and contract durations before
              preparing a clear commercial proposal.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-[#082B3D] shadow-md">
              <EditorialVisual
                {...servicePhotos.CORPORATE_TRANSPORTATION}
                fallbackTitle="Corporate Transportation"
                fallbackSubtitle="Employee commutes, executive travel and contract mobility"
              />
            </div>
          </div>
        </div>

        <div className="container-editorial mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {OFFERINGS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-lg border border-[#E2DED5] bg-white p-6">
                <Icon className="h-5 w-5 text-[#0D506E]" />
                <h3 className="font-editorial mt-4 text-xl font-semibold text-[#172B36]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52636D]">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section
        id="corporate-enquiry"
        className="scroll-mt-20 border-t border-[#E2DED5] bg-white py-16 md:py-24"
      >
        <div className="container-editorial">
          <div className="mx-auto max-w-3xl">
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0D506E]">
                Corporate Enquiry Form
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-semibold text-[#172B36]">
                Discuss Your Corporate Requirements
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#52636D]">
                Share your company&apos;s location, vehicle count and duration. Our team will review
                your requirements and contact you.
              </p>
            </div>
            <Suspense fallback={<p>Loading form...</p>}>
              <CorporateEnquiryForm />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
