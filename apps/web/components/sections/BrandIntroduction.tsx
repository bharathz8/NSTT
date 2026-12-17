import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import styles from "./milestones.module.css";

const company = [
  ["40,000+", "Completed trips"],
  ["500+", "Vehicles"],
  ["300+", "Active drivers"],
  ["12+", "Corporate clients"],
];
const fleet = [
  ["500+", "Fleet vehicles"],
  ["150+", "Company-owned"],
  ["350+", "Partner vehicles"],
  ["300+", "Active drivers"],
];

export function Milestones({ vehicles = false }: { vehicles?: boolean }) {
  return (
    <dl className={styles.stops} aria-label={vehicles ? "Fleet figures" : "Company highlights"}>
      {(vehicles ? fleet : company).map(([value, label]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd className="font-editorial">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function BrandIntroduction({ about = false }: { about?: boolean }) {
  return (
    <section className="bg-brand-canvas pb-8 pt-4 md:pb-16" aria-label="Our story">
      <div className="container-editorial">
        <div className={styles.board} data-compact={!about}>
          <div
            className={
              about
                ? "relative grid items-end gap-6 lg:grid-cols-2 lg:gap-16"
                : "relative hidden items-end gap-6 md:grid lg:grid-cols-2 lg:gap-16"
            }
          >
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[.18em] text-[#f0c787]">
                <MapPin size={16} />
                Jayanagar, Bengaluru
              </p>
              <h2 className="font-editorial mt-5 text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                Two years on the road
              </h2>
            </div>
            <div>
              <p className="max-w-lg leading-relaxed text-white/85">
                NS Tours and Travels arranges everything from daily employee pickups to family trips
                across cities. We match each route to a vehicle from our own fleet or our network of
                local partners.
              </p>
              <Link
                href={about ? "/fleet" : "/about"}
                className="group mt-5 inline-flex items-center gap-2 border-b border-[#efc386] pb-1 text-sm font-semibold text-[#ffda9f]"
              >
                {about ? "Explore the fleet" : "Meet the founders"}
                <ArrowUpRight
                  size={16}
                  className="motion-safe:transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
          <Milestones />
        </div>
      </div>
    </section>
  );
}
