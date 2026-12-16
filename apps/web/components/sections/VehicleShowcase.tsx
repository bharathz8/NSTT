"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Users } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import {
  VEHICLE_CATEGORIES,
  VEHICLE_META,
  type VehicleCategory,
} from "@ns-tours/shared";
import { EditorialVisual } from "../ui/EditorialVisual";

const VEHICLE_IMAGES: Record<VehicleCategory, string> = {
  SEDAN: "/images/fleet-sedan.jpg",
  SUV: "/images/fleet-suv.jpg",
  INNOVA_CRYSTA: "/images/fleet-innova.jpg",
  TEMPO_TRAVELLER: "/images/fleet-tempo.jpg",
  MINI_BUS: "/images/fleet-minibus.jpg",
  BUS: "/images/fleet-bus.jpg",
};

export function VehicleShowcase() {
  const [selected, setSelected] = useState<VehicleCategory>("INNOVA_CRYSTA");
  const meta = VEHICLE_META[selected];

  return (
    <section className="border-t border-[#E2DED5] bg-white py-20 md:py-28">
      <div className="container-editorial">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0D506E]">
              Vehicle Categories
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#172B36] sm:text-4xl lg:text-5xl">
              Vehicles Matched to Your Journey
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#52636D]">
              Select a category below to review indicative seating capacities and typical travel use
              cases. Final vehicle models and availability are confirmed upon enquiry.
            </p>
          </div>
          <Link
            href="/fleet"
            className="text-sm font-semibold text-[#0D506E] underline-offset-4 hover:underline"
          >
            View All Vehicle Categories &rarr;
          </Link>
        </div>

        {/* Category selector tabs */}
        <div
          className="mt-10 flex flex-wrap gap-2 border-b border-[#E2DED5] pb-4"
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
                className={`rounded-md px-4 py-2.5 text-sm font-semibold transition-all ${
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
        <AnimatePresence mode="wait">
          <motion.div
            key={selected}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="mt-10 grid items-center gap-10 lg:grid-cols-12"
          >
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-[#082B3D] shadow-md">
                <EditorialVisual
                  src={VEHICLE_IMAGES[selected]}
                  alt={`${meta.label} illustrative travel category`}
                  fallbackTitle={meta.label}
                  fallbackSubtitle={meta.indicativeCapacity}
                />
              </div>
              <p className="mt-2.5 text-xs text-[#52636D]">
                * Illustrative category representation. Exact vehicle model is confirmed during
                quotation.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E2DED5] bg-[#F8F7F4] px-3.5 py-1.5 text-xs font-semibold text-[#0D506E]">
                <Users className="h-3.5 w-3.5 text-[#C9A66B]" />
                <span>{meta.indicativeCapacity}</span>
              </div>

              <h3 className="font-editorial mt-4 text-3xl font-semibold text-[#172B36]">
                {meta.label}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#52636D]">{meta.summary}</p>

              <div className="mt-6">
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

              <div className="mt-8">
                <Link
                  href={`/get-quote?vehicle=${selected}`}
                  className="inline-flex items-center gap-2 rounded-md bg-[#C9A66B] px-6 py-3 text-sm font-semibold text-[#082B3D] transition hover:bg-[#b8955a]"
                >
                  <span>Enquire About This Vehicle</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
