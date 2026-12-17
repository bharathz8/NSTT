import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { BrandIntroduction } from "@/components/sections/BrandIntroduction";
import { businessConfig } from "@/config/business";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the founders of NS Tours and Travels in Jayanagar, Bengaluru, and explore our fleet and transport services.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        panorama="city"
        eyebrow="About us"
        title="NS Tours"
        accent="and Travels"
        description="Based in Bengaluru, we arrange self-drive rentals, family holidays, school transport and yearly employee travel contracts."
        breadcrumbs={[{ label: "About Us" }]}
      />
      <section className="container-editorial py-14 md:py-20">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-brand-primary">Leadership</p>
        <h2 className="font-editorial mt-3 text-3xl font-semibold text-brand-dark sm:text-4xl">
          Meet the founders
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {businessConfig.leadership.map(({ name, role, initials }) => (
            <article
              key={name}
              className="travel-reveal flex items-center gap-4 rounded-xl border border-brand-border bg-white p-5 md:flex-col md:items-start lg:flex-row lg:items-center lg:p-7"
            >
              <span
                aria-hidden
                className="font-editorial grid size-16 shrink-0 place-items-center rounded-full bg-brand-dark text-2xl text-[#ffda9f] ring-1 ring-inset ring-brand-accent ring-offset-2"
              >
                {initials}
              </span>
              <div>
                <h3 className="font-editorial text-2xl font-semibold">{name}</h3>
                <p className="mt-1 text-sm text-brand-muted">{role}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <BrandIntroduction about />
      <section className="bg-white py-14 md:py-20">
        <div className="container-editorial grid gap-10 md:grid-cols-2">
          <div>
            <ShieldCheck className="mb-4 size-8 text-brand-primary" />
            <h2 className="font-editorial text-2xl font-semibold">Drivers and vehicles</h2>
            <p className="mt-3 max-w-lg leading-relaxed text-brand-muted">
              We check driver experience and complete driver verification. Our fleet includes 150+
              company-owned vehicles and 350+ partner vehicles, from sedans to buses.
            </p>
            <Link
              href="/careers"
              className="mt-5 inline-flex items-center gap-2 font-semibold text-brand-primary"
            >
              Explore careers <ArrowRight size={16} />
            </Link>
          </div>
          <div className="rounded-xl bg-brand-canvas p-7">
            <h2 className="font-editorial text-2xl font-semibold">Registered business</h2>
            <p className="mt-3 font-semibold">{businessConfig.name}</p>
            <p className="mt-1 text-sm">GSTIN {businessConfig.gstin}</p>
            <p className="mt-3 text-brand-muted">{businessConfig.address}</p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 font-semibold text-brand-primary"
            >
              Contact the office <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
