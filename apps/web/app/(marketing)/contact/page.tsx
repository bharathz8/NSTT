"use client";

import React, { Suspense } from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { GeneralEnquiryForm } from "@/components/enquiry/GeneralEnquiryForm";
import { useContactActions } from "@/components/ui/ContactContext";
import { businessConfig } from "@/config/business";

export default function ContactPage() {
  const { triggerEmail, triggerPhone, triggerWhatsApp } = useContactActions();

  return (
    <>
      <PageHeader
        eyebrow="Contact Us"
        title="Contact our Bengaluru office"
        description="Call, email or message our Jayanagar team about your trip, employee routes or a transport tender."
        breadcrumbs={[{ label: "Contact Us" }]}
      />

      <section className="py-16 md:py-24">
        <div className="container-editorial grid gap-12 lg:grid-cols-12">
          <div className="min-w-0 space-y-6 lg:col-span-4">
            <div className="rounded-lg border border-[#E2DED5] bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0D506E]">
                Direct Channels
              </p>
              {businessConfig.demoMode && (
                <p className="mt-2 rounded bg-[#C9A66B]/15 px-2.5 py-1.5 text-xs text-[#082B3D]">
                  Demo mode active: contact actions display a preview notice.
                </p>
              )}

              <div className="mt-5 space-y-4">
                <p className="flex items-center gap-3 rounded-md bg-brand-dark p-4 text-sm font-semibold text-white">
                  <Clock className="text-brand-accent" size={20} />
                  Office hours {businessConfig.hours}
                </p>
                <button
                  type="button"
                  onClick={triggerPhone}
                  className="flex w-full items-start gap-3 rounded-md border border-[#E2DED5] bg-[#F8F7F4] p-4 text-left transition hover:border-[#0D506E]"
                >
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0D506E]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#52636D]">
                      Phone
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#172B36]">
                      {businessConfig.phone}
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => triggerWhatsApp()}
                  className="flex w-full items-start gap-3 rounded-md border border-[#E2DED5] bg-[#F8F7F4] p-4 text-left transition hover:border-[#0D506E]"
                >
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#0D506E]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#52636D]">
                      WhatsApp
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#172B36]">
                      Start a WhatsApp Enquiry
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => triggerEmail()}
                  className="flex w-full items-start gap-3 rounded-md border border-[#E2DED5] bg-[#F8F7F4] p-4 text-left transition hover:border-[#0D506E]"
                >
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0D506E]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#52636D]">
                      Email
                    </p>
                    <p className="mt-0.5 text-[13px] font-semibold text-[#172B36] [overflow-wrap:anywhere]">
                      {businessConfig.email.split("@")[0]}@<wbr />
                      {businessConfig.email.split("@")[1]}
                    </p>
                  </div>
                </button>

                <div className="flex items-start gap-3 rounded-md border border-[#E2DED5] bg-[#F8F7F4] p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0D506E]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#52636D]">
                      Office Address
                    </p>
                    <p className="mt-0.5 text-sm text-[#172B36]">{businessConfig.address}</p>
                    <a
                      className="mt-3 inline-block text-sm font-bold text-brand-primary underline underline-offset-4"
                      href={businessConfig.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Search Google Maps
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <h2 className="font-editorial mb-4 text-2xl font-semibold text-[#172B36]">
              Send an Enquiry
            </h2>
            <Suspense fallback={<div className="p-8 text-sm text-[#52636D]">Loading form...</div>}>
              <GeneralEnquiryForm />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
