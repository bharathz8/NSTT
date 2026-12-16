import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICE_META, type ServiceType } from "@ns-tours/shared";
import { EditorialVisual } from "../ui/EditorialVisual";

const SERVICE_PANELS: Array<{
  type: ServiceType;
  eyebrow: string;
  description: string;
  image: string;
  alt: string;
}> = [
  {
    type: "LOCAL_TRAVEL",
    eyebrow: "01 / City & Day Travel",
    description:
      "Flexible point-to-point and full-day urban travel for business meetings, family errands, city tours and personal schedules.",
    image: "/images/service-local.jpg",
    alt: "Tree-lined urban avenue at golden hour",
  },
  {
    type: "OUTSTATION_TRAVEL",
    eyebrow: "02 / Intercity & Getaways",
    description:
      "Comfortable highway and hill-station travel for weekend escapes, family holidays and multi-day intercity itineraries.",
    image: "/images/service-outstation.jpg",
    alt: "Scenic highway winding through misty hills",
  },
  {
    type: "AIRPORT_TRANSFER",
    eyebrow: "03 / Arrivals & Departures",
    description:
      "Coordinated airport pickups and drops designed around flight schedules, luggage space and calm terminal transitions.",
    image: "/images/service-airport.jpg",
    alt: "Modern international airport terminal concourse",
  },
  {
    type: "CORPORATE_TRANSPORTATION",
    eyebrow: "04 / Enterprise & Staff Mobility",
    description:
      "Structured employee transportation, executive travel, dedicated vehicles and contract mobility for businesses and project sites.",
    image: "/images/service-corporate.jpg",
    alt: "Contemporary corporate business district",
  },
  {
    type: "GROUP_TRAVEL",
    eyebrow: "05 / Families, Events & Teams",
    description:
      "Spacious Tempo Travellers, mini buses and coaches so wedding guests, corporate offsites and tour groups travel together.",
    image: "/images/service-group.jpg",
    alt: "Panoramic mountain pass road overlooking green valleys",
  },
];

export function TravelServicesSection() {
  return (
    <section className="border-t border-[#E2DED5] bg-white py-20 md:py-28">
      <div className="container-editorial">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0D506E]">
            Travel Services
          </p>
          <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#172B36] sm:text-4xl lg:text-5xl">
            Tailored Solutions for Every Mile
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#52636D]">
            From individual airport transfers to multi-vehicle corporate contracts, choose a service
            built around your itinerary.
          </p>
        </div>

        <div className="mt-14 space-y-14 md:space-y-20">
          {SERVICE_PANELS.map((panel, idx) => {
            const meta = SERVICE_META[panel.type];
            const reversed = idx % 2 === 1;
            const enquiryHref =
              panel.type === "CORPORATE_TRANSPORTATION"
                ? "/services/corporate-transportation#corporate-enquiry"
                : `/get-quote?service=${panel.type}`;

            return (
              <article
                key={panel.type}
                className="grid items-center gap-8 border-b border-[#E2DED5] pb-14 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-14"
              >
                <div className={`lg:col-span-7 ${reversed ? "lg:order-2" : ""}`}>
                  <div className="group relative aspect-[16/10] overflow-hidden rounded-lg bg-[#082B3D]">
                    <EditorialVisual
                      src={panel.image}
                      alt={panel.alt}
                      fallbackTitle={meta.label}
                      fallbackSubtitle={panel.eyebrow}
                      className="transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-5 ${reversed ? "lg:order-1" : ""}`}>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A66B]">
                    {panel.eyebrow}
                  </p>
                  <h3 className="font-editorial mt-3 text-2xl font-semibold text-[#172B36] sm:text-3xl">
                    {meta.label}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[#52636D]">
                    {panel.description}
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <Link
                      href={enquiryHref}
                      className="inline-flex items-center gap-2 rounded-md bg-[#082B3D] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#0D506E]"
                    >
                      <span>Enquire Now</span>
                      <ArrowRight className="h-4 w-4 text-[#C9A66B]" />
                    </Link>
                    <Link
                      href={meta.href}
                      className="text-sm font-semibold text-[#0D506E] underline-offset-4 hover:underline"
                    >
                      Service Details
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
