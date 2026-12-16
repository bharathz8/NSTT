"use client";

import React from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "How can I request a travel quotation?",
    a: "You can submit your travel details through our Get a Quote form, use the Journey Planner on the homepage, or reach out directly via phone or WhatsApp. Our team reviews your route, dates and passenger count before sharing a tailored quotation.",
  },
  {
    q: "Can I enquire about corporate transportation?",
    a: "Yes. We handle corporate travel, employee transportation, dedicated vehicle arrangements, contract mobility and project or site transportation. You can submit your company's requirements on our Corporate Transportation page.",
  },
  {
    q: "Can I request airport transfers?",
    a: "Yes. We arrange airport pickups and drops for individuals, families and corporate guests. Sharing your pickup area, terminal details and passenger count helps us recommend the right vehicle category.",
  },
  {
    q: "Are group transportation options available?",
    a: "Yes. For family gatherings, events, team offsites and group tours, we offer enquiries for Tempo Travellers, Mini Buses and Buses depending on your group size and itinerary.",
  },
  {
    q: "Can I request a specific vehicle category?",
    a: "Yes. You can select a preferred vehicle category—such as Sedan, SUV, Innova / Crysta, Tempo Traveller, Mini Bus or Bus—in the enquiry form. Final vehicle availability and model details are confirmed by our team.",
  },
  {
    q: "How will my enquiry be handled?",
    a: "Once you submit an enquiry, you receive a unique reference number and your request is logged for our operations team. A coordinator reviews your requirements and contacts you via your preferred phone, WhatsApp or email channel to discuss options and share a quotation.",
  },
];

export function FaqSection() {
  return (
    <section className="border-t border-[#E2DED5] bg-white py-20 md:py-28">
      <div className="container-editorial">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0D506E]">
              Frequently Asked Questions
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#172B36] sm:text-4xl">
              Planning &amp; Enquiry Details
            </h2>
          </div>

          <Accordion.Root type="single" collapsible className="mt-10 divide-y divide-[#E2DED5] border-y border-[#E2DED5]">
            {FAQS.map((item, idx) => (
              <Accordion.Item key={item.q} value={`faq-${idx}`} className="py-1">
                <Accordion.Header>
                  <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-[#172B36] transition hover:text-[#0D506E] focus-visible:outline-2 focus-visible:outline-[#C9A66B]">
                    <span>{item.q}</span>
                    <ChevronDown className="h-5 w-5 shrink-0 text-[#0D506E] transition-transform duration-200 group-data-[state=open]:rotate-180" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden pb-5 text-sm leading-relaxed text-[#52636D]">
                  {item.a}
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>
      </div>
    </section>
  );
}
