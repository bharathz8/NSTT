"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ChevronDown, Moon, Sun, Sunset } from "lucide-react";
import HeroScene3D from "./HeroScene3D";
import styles from "./drive.module.css";

const skies = [
  { name: "Morning", Icon: Sun },
  { name: "Sunset", Icon: Sunset },
  { name: "Night", Icon: Moon },
];

export function CinematicHero() {
  const [sky, setSky] = useState("Sunset");
  return (
    <section className={styles.hero} aria-label="Hero" data-sky={sky}>
      <HeroScene3D />
      <div className={styles.shade} />
      <div className="container-editorial relative">
        <div className={styles.copy}>
          <p className="flex items-center gap-4 text-[11px] font-bold uppercase tracking-[.26em] text-[#ffd392]">
            <span className="h-px w-10 bg-current" />
            Bengaluru & beyond
          </p>
          <h1 className="font-editorial mt-5 font-semibold">
            Every Journey.
            <br />
            An <em>Extraordinary</em>
            <br />
            Experience.
          </h1>
          <p className="mt-6 max-w-[28rem] text-base leading-relaxed text-white/90 sm:text-lg">
            From office pickups to weekend getaways, our Bengaluru team has completed 40,000+ trips.
          </p>
          <div className={styles.links}>
            <Link href="#journey-selector">
              Plan Your Journey <ArrowRight size={17} />
            </Link>
            <Link href="/services">Explore Our Services</Link>
          </div>
        </div>
      </div>
      <div className={styles.bar}>
        <div className="container-editorial flex items-center justify-between">
          <a
            href="#journey-selector"
            className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.2em]"
          >
            <ChevronDown size={16} /> Trip planner
          </a>

          <div className={styles.controls} role="group" aria-label="Scene lighting">
            {skies.map(({ name, Icon }) => (
              <button
                type="button"
                key={name}
                aria-label={name}
                title={name}
                aria-pressed={sky === name}
                onClick={() => setSky(name)}
              >
                <Icon size={17} />
                {sky === name && <span>{name}</span>}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
