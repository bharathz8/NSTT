"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Minus } from "lucide-react";
import { TravelCompass } from "../ui/TravelCompass";

const guides = [
  {
    title: "An airport pickup",
    bearing: 42,
    text: "Share your flight number, arrival time and terminal. Include the number of large bags so we can match the boot space to your group.",
    link: "Plan an airport transfer",
    href: "/get-quote?service=AIRPORT_TRANSFER",
  },
  {
    title: "A weekend away",
    bearing: 130,
    text: "Tell us your departure city, preferred stops and return time. We can plan a one-way transfer or keep a vehicle with you for the return journey.",
    link: "Plan an outstation trip",
    href: "/get-quote?service=OUTSTATION_TRAVEL",
  },
  {
    title: "A wedding or group event",
    bearing: 221,
    text: "List the venues, pickup windows and guests at each stop. Flag anyone who needs easier boarding so the team can suggest a suitable vehicle.",
    link: "Arrange group travel",
    href: "/get-quote?service=GROUP_TRAVEL",
  },
  {
    title: "A daily office commute",
    bearing: 315,
    text: "Start with your office location, shift timings and headcount for each route. Include the expected start date if you need a yearly contract.",
    link: "Discuss employee transport",
    href: "/services/corporate-transportation#corporate-enquiry",
  },
];

export function JourneyStorytelling() {
  const [active, setActive] = useState(0);
  return (
    <section aria-labelledby="trip-guide" className="bg-brand-canvas py-8 md:py-16">
      <div className="container-editorial grid items-center gap-7 md:grid-cols-2 md:gap-16">
        <div className="relative grid grid-cols-[1fr_82px] items-center gap-4 md:block">
          <div>
            <p className="text-xs font-bold tracking-[.18em] text-brand-primary uppercase">
              Trip guide
            </p>
            <h2
              id="trip-guide"
              className="font-editorial mt-3 text-3xl font-semibold text-balance text-brand-dark lg:text-[2.7rem]"
            >
              What are you planning?
            </h2>
          </div>
          <div className="relative mx-auto w-full md:mt-10 md:w-52 lg:w-60">
            <div
              className="pointer-events-none absolute -inset-[10%] hidden rounded-full border border-dashed border-brand-accent/60 md:block"
              aria-hidden
            />
            <TravelCompass bearing={guides[active]!.bearing} />
          </div>
        </div>
        <div className="divide-y divide-brand-border border-y border-brand-border">
          {guides.map(({ title, text, href, link }, i) => {
            const open = active === i;
            return (
              <div key={title}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`guide-${i}`}
                    aria-disabled={open}
                    onClick={() => setActive(i)}
                    className="flex w-full items-center gap-4 py-4 text-left font-semibold text-brand-dark hover:text-brand-primary"
                  >
                    <span className="font-editorial text-lg text-[#906229]">0{i + 1}</span>
                    <span className="flex-1 text-base sm:text-lg">{title}</span>
                    {open ? <Minus size={18} /> : <Plus size={18} />}
                  </button>
                </h3>
                <div hidden={!open} id={`guide-${i}`} className="guide-copy pb-6 pl-10">
                  <p className="max-w-md text-[15px] leading-relaxed text-brand-muted">{text}</p>
                  <Link
                    href={href}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-primary hover:underline"
                  >
                    {link}
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
