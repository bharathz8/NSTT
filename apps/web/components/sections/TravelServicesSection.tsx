import { MobileSlides } from "../ui/MobileSlides";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SERVICE_META, type ServiceType } from "@ns-tours/shared";
import { servicePhotos } from "@/config/photos";
import { EditorialVisual } from "../ui/EditorialVisual";

const SERVICE_PANELS: Array<{
  type: ServiceType;
  eyebrow: string;
  description: string;
}> = [
  {
    type: "LOCAL_TRAVEL",
    eyebrow: "01 / City & Day Travel",
    description:
      "Flexible point-to-point and full-day urban travel for business meetings, family errands, city tours and personal schedules.",
  },
  {
    type: "OUTSTATION_TRAVEL",
    eyebrow: "02 / Intercity & Getaways",
    description:
      "Comfortable highway and hill-station travel for weekend escapes, family holidays and multi-day intercity itineraries.",
  },
  {
    type: "AIRPORT_TRANSFER",
    eyebrow: "03 / Arrivals & Departures",
    description:
      "Coordinated airport pickups and drops designed around flight schedules, luggage space and calm terminal transitions.",
  },
  {
    type: "CORPORATE_TRANSPORTATION",
    eyebrow: "04 / Enterprise & Staff Mobility",
    description:
      "Structured employee transportation, executive travel, dedicated vehicles and yearly contracts for businesses and project sites.",
  },
  {
    type: "GROUP_TRAVEL",
    eyebrow: "05 / Families, Events & Teams",
    description:
      "Spacious Tempo Travellers, mini buses and coaches so wedding guests, corporate offsites and tour groups travel together.",
  },
  {
    type: "SELF_DRIVE_RENTAL",
    eyebrow: "06 / Independent Journeys",
    description:
      "Well-maintained sedans and SUVs available for self-drive rentals when you prefer to take the wheel yourself.",
  },
  {
    type: "INSTITUTIONAL_TENDERS",
    eyebrow: "07 / Schools & Institutions",
    description:
      "Dedicated fleet contracts for schools, colleges and public-sector institutions with structured routing.",
  },
  {
    type: "PACKAGE_TRIPS",
    eyebrow: "08 / Curated Itineraries",
    description:
      "Multi-day family and group tour packages across South India and popular holiday destinations.",
  },
];

export function TravelServicesSection({ compact = false }: { compact?: boolean }) {
  const names = SERVICE_PANELS.map(({ type }) => SERVICE_META[type].label);
  return (
    <section id="travel-services" className="bg-white py-8 md:py-16">
      <div className="container-editorial">
        {compact && (
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3 md:mb-9">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[.2em] text-brand-primary">
                Travel services
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-semibold text-brand-dark lg:text-5xl">
                Where are you headed?
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-bold text-brand-primary hover:underline"
            >
              Explore all services <ArrowRight size={16} />
            </Link>
          </div>
        )}
        {compact && (
          <div className="hidden gap-10 md:grid md:grid-cols-2 lg:gap-16">
            <Link
              href={SERVICE_META.PACKAGE_TRIPS.href}
              className="group relative isolate flex items-end overflow-hidden rounded-2xl bg-brand-dark p-7 text-white lg:p-10"
            >
              <EditorialVisual {...servicePhotos.PACKAGE_TRIPS} fallbackTitle="Package Trips" />
              <div className="absolute inset-0 bg-linear-to-t from-[#041b29] via-[#041b29]/20 to-transparent" />
              <div className="relative flex w-full items-end justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[.2em] text-[#ffda9f]">
                    Weekend escapes
                  </p>
                  <h3 className="font-editorial mt-2 text-3xl font-semibold lg:text-5xl">
                    Package Trips
                  </h3>
                </div>
                <span className="grid size-12 shrink-0 place-items-center rounded-full border border-white/60 transition-colors group-hover:bg-white group-hover:text-brand-dark">
                  <ArrowUpRight />
                </span>
              </div>
            </Link>
            <ul className="divide-y divide-brand-border border-y border-brand-border">
              {SERVICE_PANELS.filter((panel) => panel.type !== "PACKAGE_TRIPS").map(
                ({ type }, i) => {
                  const { label, href } = SERVICE_META[type];
                  return (
                    <li key={type}>
                      <Link
                        href={href}
                        className="group flex items-center gap-4 py-4 text-brand-dark hover:text-brand-primary"
                      >
                        <span
                          aria-hidden
                          className="text-xs font-bold tabular-nums tracking-widest text-[#906127]"
                        >
                          0{i + 1}
                        </span>
                        <span className="font-editorial text-xl font-semibold lg:text-2xl">
                          {label}
                        </span>
                        <ArrowUpRight className="ml-auto size-5 shrink-0 text-brand-primary motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1" />
                      </Link>
                    </li>
                  );
                },
              )}
            </ul>
          </div>
        )}
        <div className={compact ? "md:hidden" : ""}>
          <MobileSlides label="service" names={names} className="md:grid md:grid-cols-2 md:gap-10">
            {SERVICE_PANELS.map((panel) => {
              const meta = SERVICE_META[panel.type];
              const enquiryHref =
                panel.type === "CORPORATE_TRANSPORTATION"
                  ? meta.href + "#corporate-enquiry"
                  : "/get-quote?service=" + panel.type;
              return (
                <article
                  key={panel.type}
                  className="flex flex-col md:border-b md:border-brand-border md:pb-8"
                >
                  <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-brand-dark">
                    <EditorialVisual {...servicePhotos[panel.type]} fallbackTitle={meta.label} />
                  </div>
                  <p className="mt-5 text-[11px] font-bold uppercase tracking-[.16em] text-brand-primary">
                    {panel.eyebrow}
                  </p>
                  <h3 className="font-editorial mt-2 text-2xl font-semibold text-brand-dark lg:text-3xl">
                    {meta.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted md:text-base">
                    {panel.description}
                  </p>
                  <div className="mt-auto flex flex-wrap items-center gap-4 pt-5">
                    <Link
                      href={enquiryHref}
                      className="inline-flex items-center gap-2 rounded-full bg-brand-dark px-4 py-3 text-sm font-semibold text-white hover:bg-brand-primary"
                    >
                      Enquire Now <ArrowRight size={16} className="text-brand-accent" />
                    </Link>
                    <Link
                      href={meta.href}
                      className="py-2 text-sm font-bold text-brand-primary hover:underline"
                    >
                      Service Details
                    </Link>
                  </div>
                </article>
              );
            })}
          </MobileSlides>
        </div>
      </div>
    </section>
  );
}
