import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EditorialVisual } from "../ui/EditorialVisual";

export function BrandIntroduction() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-editorial">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#082B3D] shadow-lg">
              <EditorialVisual
                src="/images/brand-intro.jpg"
                alt="Scenic mountain road surrounded by misty green landscape"
                fallbackTitle="Scenic Journeys"
                fallbackSubtitle="Comfortable, unhurried travel across cities and highways"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0D506E]">
              Our Philosophy
            </p>
            <h2 className="font-editorial mt-4 text-3xl font-semibold leading-tight text-[#172B36] sm:text-4xl lg:text-5xl">
              More Than a Ride.
              <br />A Better Way to Travel.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#52636D]">
              <p>
                Every journey carries a purpose—whether it is an early morning airport departure, a
                family getaway into the hills, or daily employee transportation that keeps an
                organisation moving smoothly.
              </p>
              <p>
                At NS Tours and Travels, we focus on comfortable journeys, attentive coordination and
                flexible travel solutions tailored to individuals, families, groups and corporate
                teams.
              </p>
            </div>
            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 border-b border-[#0D506E] pb-1 text-sm font-semibold text-[#0D506E] transition hover:border-[#C9A66B] hover:text-[#082B3D]"
              >
                <span>Discover Our Story &amp; Approach</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
