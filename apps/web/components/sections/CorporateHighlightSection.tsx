import { servicePhotos } from "@/config/photos";
import React from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, Building, Car, FileCheck2, HardHat, Layers } from "lucide-react";
import { EditorialVisual } from "../ui/EditorialVisual";

const CORPORATE_CAPABILITIES = [
  { label: "Employee transportation", icon: Building },
  { label: "Corporate travel", icon: Briefcase },
  { label: "Dedicated vehicles", icon: Car },
  { label: "Yearly contracts", icon: FileCheck2 },
  { label: "Project and site transportation", icon: HardHat },
  { label: "Multiple vehicle requirements", icon: Layers },
];

export function CorporateHighlightSection() {
  return (
    <section className="bg-[#082B3D] py-8 text-white md:py-16">
      <div className="container-editorial">
        <div className="grid items-center gap-8 md:grid-cols-12 lg:gap-16">
          <div className="md:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A66B]">
              Corporate Mobility
            </p>
            <h2 className="font-editorial mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
              Transport for 12+ corporate clients
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#F8F7F4]/80">
              Plan employee pickups, executive trips and project site transport with our Bengaluru
              team. Yearly contracts are available for recurring routes.
            </p>

            <div className="mt-6 hidden lg:grid grid-cols-2 gap-2.5 sm:mt-8 sm:gap-3.5">
              {CORPORATE_CAPABILITIES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 border-t border-white/20 pt-3"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-[#C9A66B]" />
                    <span className="text-sm font-medium text-[#F8F7F4]">{item.label}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 md:mt-9">
              <Link
                href="/services/corporate-transportation#corporate-enquiry"
                className="inline-flex items-center gap-2 rounded-full bg-[#efc386] px-6 py-3.5 text-sm font-semibold text-[#082B3D] transition hover:bg-[#b8955a]"
              >
                <span>Plan corporate transport</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="hidden md:block md:col-span-6">
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-[#0D506E]">
              <EditorialVisual
                {...servicePhotos.CORPORATE_TRANSPORTATION}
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
