import React from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, Building, Car, FileCheck2, HardHat, Layers } from "lucide-react";
import { EditorialVisual } from "../ui/EditorialVisual";

const CORPORATE_CAPABILITIES = [
  { label: "Employee transportation", icon: Building },
  { label: "Corporate travel", icon: Briefcase },
  { label: "Dedicated vehicles", icon: Car },
  { label: "Contract transportation", icon: FileCheck2 },
  { label: "Project and site transportation", icon: HardHat },
  { label: "Multiple vehicle requirements", icon: Layers },
];

export function CorporateHighlightSection() {
  return (
    <section className="bg-[#082B3D] py-20 text-white md:py-28">
      <div className="container-editorial">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A66B]">
              Corporate Mobility
            </p>
            <h2 className="font-editorial mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
              Business Moves Better With Us.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#F8F7F4]/80">
              We support HR, operations, administration and procurement teams with structured
              transportation enquiries—from single executive pickups to ongoing multi-vehicle
              requirements.
            </p>

            <div className="mt-8 grid gap-3.5 sm:grid-cols-2">
              {CORPORATE_CAPABILITIES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 rounded-md border border-white/10 bg-white/5 px-4 py-3"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-[#C9A66B]" />
                    <span className="text-sm font-medium text-[#F8F7F4]">{item.label}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-9">
              <Link
                href="/services/corporate-transportation#corporate-enquiry"
                className="inline-flex items-center gap-2 rounded-md bg-[#C9A66B] px-6 py-3.5 text-sm font-semibold text-[#082B3D] transition hover:bg-[#b8955a]"
              >
                <span>Discuss Your Corporate Requirements</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-white/10 bg-[#0D506E]">
              <EditorialVisual
                src="/images/service-corporate.jpg"
                alt="Modern corporate business district for executive and employee transportation"
                fallbackTitle="Corporate Transportation"
                fallbackSubtitle="Dedicated vehicles, employee commutes and contract mobility"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
