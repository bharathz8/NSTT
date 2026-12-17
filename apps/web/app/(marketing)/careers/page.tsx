import type { Metadata } from "next";
import { BusFront, Headset, MapPinned } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { CareersEmail } from "./CareersEmail";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore driving, transport operations and travel planning at NS Tours and Travels and ask about opportunities.",
  alternates: { canonical: "/careers" },
};

const teams = [
  {
    icon: BusFront,
    title: "Driving",
    body: "Drive local and outstation routes, check the vehicle before pickup and help passengers travel comfortably.",
    hint: "Mention the vehicle types you drive, your licence category and the routes you know.",
  },
  {
    icon: Headset,
    title: "Transport Operations",
    body: "Coordinate vehicle assignments, track pickup times and keep drivers and passengers informed when plans change.",
    hint: "Tell us about schedules, routes or fleet assignments you have managed.",
  },
  {
    icon: MapPinned,
    title: "Travel Planning",
    body: "Help travellers choose a route, prepare quotes and plan daily stops for family holidays and group trips.",
    hint: "Share a trip you planned and the destinations or languages you know well.",
  },
];

export default function CareersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Careers"
        title="Work with NS Tours and Travels"
        description="Explore the teams that plan our trips, coordinate pickups and take passengers to their destinations."
        breadcrumbs={[{ label: "Careers" }]}
      />
      <section className="container-editorial py-16 md:py-20">
        <h2 className="font-editorial text-3xl font-semibold text-brand-dark">Explore our teams</h2>
        <p className="mt-3 text-brand-muted">
          These are areas of work. Contact us to check which positions are open.
        </p>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {teams.map(({ icon: Icon, title, body, hint }) => (
            <article key={title} className="travel-reveal rounded-xl border border-brand-border bg-white p-7">
              <Icon className="size-8 text-brand-primary" aria-hidden="true" />
              <h3 className="font-editorial mt-5 text-2xl font-semibold text-brand-dark">
                {title}
              </h3>
              <p className="mt-3 leading-relaxed text-brand-muted">{body}</p>
              <p className="mt-5 border-t border-brand-border pt-5 text-sm leading-relaxed text-brand-primary">
                {hint}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-6 rounded-xl bg-brand-dark p-8 text-white md:flex-row md:items-center md:justify-between md:p-10">
          <div className="max-w-2xl">
            <h2 className="font-editorial text-2xl font-semibold">Ask about opportunities</h2>
            <p className="mt-3 leading-relaxed text-white/85">
              Email us your preferred role, city, relevant experience and availability. You can
              attach your résumé. Please leave out identity documents and bank details.
            </p>
          </div>
          <CareersEmail />
        </div>
      </section>
    </>
  );
}
