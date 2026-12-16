import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import {
  SERVICE_META,
  VEHICLE_META,
  type ServiceType,
  type VehicleCategory,
} from "@ns-tours/shared";
import { PageHeader } from "@/components/layout/PageHeader";
import { EditorialVisual } from "@/components/ui/EditorialVisual";
import { FinalConversionSection } from "@/components/sections/FinalConversionSection";

export interface ServiceDetailConfig {
  serviceType: ServiceType;
  eyebrow: string;
  headline: string;
  heroDescription: string;
  image: string;
  imageAlt: string;
  overview: string[];
  useCases: string[];
  suitableVehicles: VehicleCategory[];
  faqs: Array<{ q: string; a: string }>;
}

export function ServiceDetailTemplate({ config }: { config: ServiceDetailConfig }) {
  const meta = SERVICE_META[config.serviceType];

  return (
    <>
      <PageHeader
        eyebrow={config.eyebrow}
        title={config.headline}
        description={config.heroDescription}
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: meta.label }]}
      />

      <section className="py-16 md:py-24">
        <div className="container-editorial grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-[#082B3D] shadow-md">
              <EditorialVisual
                src={config.image}
                alt={config.imageAlt}
                fallbackTitle={meta.label}
                fallbackSubtitle={config.eyebrow}
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0D506E]">
              Overview
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#172B36]">
              Designed Around Your Schedule
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-[#52636D]">
              {config.overview.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-8">
              <Link
                href={`/get-quote?service=${config.serviceType}`}
                className="inline-flex items-center gap-2 rounded-md bg-[#C9A66B] px-6 py-3.5 text-sm font-semibold text-[#082B3D] hover:bg-[#b8955a]"
              >
                <span>Enquire for {meta.label}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#E2DED5] bg-white py-16 md:py-20">
        <div className="container-editorial grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0D506E]">
              Common Use Cases
            </p>
            <h2 className="font-editorial mt-3 text-2xl font-semibold text-[#172B36]">
              When Travellers Choose {meta.label}
            </h2>
            <ul className="mt-6 space-y-3">
              {config.useCases.map((uc) => (
                <li key={uc} className="flex items-start gap-2.5 text-sm text-[#172B36]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D506E]" />
                  <span>{uc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0D506E]">
              Suitable Vehicle Categories
            </p>
            <h2 className="font-editorial mt-3 text-2xl font-semibold text-[#172B36]">
              Recommended Options
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {config.suitableVehicles.map((cat) => {
                const v = VEHICLE_META[cat];
                return (
                  <div
                    key={cat}
                    className="rounded-lg border border-[#E2DED5] bg-[#F8F7F4] p-4"
                  >
                    <h3 className="font-editorial text-lg font-semibold text-[#172B36]">
                      {v.label}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#0D506E]">
                      {v.indicativeCapacity}
                    </p>
                    <Link
                      href={`/get-quote?service=${config.serviceType}&vehicle=${cat}`}
                      className="mt-3 inline-block text-xs font-semibold text-[#082B3D] underline-offset-4 hover:underline"
                    >
                      Enquire with {v.label} &rarr;
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F8F7F4] py-16">
        <div className="container-editorial">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0D506E]">
                Enquiry Process
              </p>
              <h2 className="font-editorial mt-2 text-2xl font-semibold text-[#172B36]">
                How It Works
              </h2>
              <ol className="mt-5 space-y-4 text-sm text-[#52636D]">
                <li>
                  <strong className="text-[#172B36]">1. Share Your Requirements:</strong> Submit your
                  pickup, destination, date and passenger count.
                </li>
                <li>
                  <strong className="text-[#172B36]">2. Receive Reference Number:</strong> Your
                  enquiry is logged immediately for our team.
                </li>
                <li>
                  <strong className="text-[#172B36]">3. Tailored Quotation:</strong> Our coordinator
                  contacts you to confirm vehicle availability and share pricing.
                </li>
              </ol>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0D506E]">
                Service FAQ
              </p>
              <div className="mt-4 space-y-4">
                {config.faqs.map((f) => (
                  <div key={f.q} className="rounded-lg border border-[#E2DED5] bg-white p-5">
                    <h3 className="text-sm font-semibold text-[#172B36]">{f.q}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#52636D]">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalConversionSection />
    </>
  );
}
