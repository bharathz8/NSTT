import React from "react";
import { Armchair, Briefcase, Compass, HeartHandshake, MessageSquare, SlidersHorizontal } from "lucide-react";

const VALUES = [
  {
    title: "Comfortable Journeys",
    description:
      "Well-kept, spacious passenger vehicles chosen to make both short transfers and long highway drives relaxing.",
    icon: Armchair,
  },
  {
    title: "Professional Service",
    description:
      "Courteous coordination and attentive communication from your initial enquiry through the completion of your trip.",
    icon: Compass,
  },
  {
    title: "Flexible Travel Requirements",
    description:
      "Whether your plans involve a single airport pickup, multi-day outstation route or custom stops, we adapt to your schedule.",
    icon: SlidersHorizontal,
  },
  {
    title: "Corporate & Individual Support",
    description:
      "Dedicated support for families and tourists as well as structured requirements for HR, operations and procurement teams.",
    icon: Briefcase,
  },
  {
    title: "Convenient Communication",
    description:
      "Reach our team easily via online quotation enquiry, direct phone call or WhatsApp—whichever is most convenient for you.",
    icon: MessageSquare,
  },
  {
    title: "Customer-Focused Transportation",
    description:
      "Every quotation is prepared around your passenger count, luggage needs and route preferences rather than one-size-fits-all templates.",
    icon: HeartHandshake,
  },
];

export function WhyChooseSection() {
  return (
    <section className="bg-[#F8F7F4] py-20 md:py-28">
      <div className="container-editorial">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0D506E]">
              Why NS Tours and Travels
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold leading-tight text-[#172B36] sm:text-4xl">
              Built Around Your Journey
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#52636D]">
              We focus on clarity, comfort and responsive coordination so you can plan your travel
              with confidence.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            {VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-lg border border-[#E2DED5] bg-white p-6"
                >
                  <Icon className="h-5 w-5 text-[#0D506E]" />
                  <h3 className="font-editorial mt-4 text-xl font-semibold text-[#172B36]">
                    {val.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#52636D]">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
