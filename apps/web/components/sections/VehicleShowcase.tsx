"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Users } from "lucide-react";

import { VEHICLE_CATEGORIES, VEHICLE_META, type VehicleCategory } from "@ns-tours/shared";
import { fleetPhotos } from "@/config/photos";
import { EditorialVisual } from "../ui/EditorialVisual";

export function VehicleShowcase() {
  const [selected, setSelected] = useState<VehicleCategory>("INNOVA_CRYSTA");
  const meta = VEHICLE_META[selected];

  return (
    <section className="border-t border-[#E2DED5] bg-white py-8 md:py-16">
      <div className="container-editorial">
        <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0D506E]">
              Vehicle Categories
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#172B36] sm:text-4xl lg:text-5xl">
              Choose from 500+ vehicles
            </h2>
            <p className="hidden mt-3 text-base leading-relaxed text-[#52636D] md:block">
              Our fleet combines 150+ company-owned vehicles and 350+ partner vehicles. Compare
              seating and luggage space for your trip.
            </p>
          </div>
          <Link
            href="/fleet"
            className="text-sm font-semibold text-[#0D506E] underline-offset-4 hover:underline"
          >
            View the fleet &rarr;
          </Link>
        </div>

        {/* Category selector tabs */}
        <div
          className="no-scrollbar -mx-5 mt-6 flex flex-nowrap gap-2 overflow-x-auto border-b border-brand-border px-5 pb-4 sm:mx-0 sm:mt-8 sm:grid sm:grid-cols-3 sm:px-0 sm:pb-5 lg:grid-cols-6"
          role="tablist"
          aria-label="Vehicle Categories"
        >
          {VEHICLE_CATEGORIES.map((cat) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(cat)}
                className={`shrink-0 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors sm:px-2 sm:py-3 sm:text-sm ${
                  active
                    ? "bg-[#082B3D] text-white shadow-xs ring-1 ring-[#C9A66B]"
                    : "bg-[#F8F7F4] text-[#172B36] hover:bg-[#EDEAE2]"
                }`}
              >
                {VEHICLE_META[cat].label}
              </button>
            );
          })}
        </div>

        {/* Selected vehicle panel */}
        <div
          key={selected}
          className="mt-4 grid items-center gap-4 md:mt-8 md:gap-8 md:grid-cols-12"
        >
          <div className="md:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-[#082B3D] shadow-md">
              <EditorialVisual
                src={fleetPhotos[selected]}
                alt={`${meta.label} illustrative travel category`}
                fallbackTitle={meta.label}
                fallbackSubtitle={meta.indicativeCapacity}
              />
            </div>
            <p className="mt-2.5 text-xs text-[#52636D]">
              Example vehicle. We confirm the model with your quote.
            </p>
          </div>

          <div className="md:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E2DED5] bg-[#F8F7F4] px-3.5 py-1.5 text-xs font-semibold text-[#0D506E]">
              <Users className="h-3.5 w-3.5 text-[#C9A66B]" />
              <span>{meta.indicativeCapacity}</span>
            </div>

            <h3 className="font-editorial mt-4 text-3xl font-semibold text-[#172B36]">
              {meta.label}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-[#52636D]">{meta.summary}</p>

            <div className="hidden md:block mt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#52636D]">
                Suitable Travel Use Cases
              </p>
              <ul className="mt-3 space-y-2.5">
                {meta.useCases.map((useCase) => (
                  <li key={useCase} className="flex items-center gap-2.5 text-sm text-[#172B36]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D506E]" />
                    <span>{useCase}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 md:mt-8">
              <Link
                href={`/get-quote?vehicle=${selected}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#efc386] px-6 py-3 text-sm font-semibold text-[#082B3D] transition hover:bg-[#b8955a]"
              >
                <span>Enquire About This Vehicle</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
