"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { useContactActions } from "../ui/ContactContext";

export function FinalConversionSection() {
  const { triggerPhone, triggerWhatsApp } = useContactActions();

  return (
    <section className="relative overflow-hidden bg-[#082B3D] py-24 text-white">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 80% 20%, rgba(201,166,107,0.18), transparent 45%), linear-gradient(135deg, #082B3D 0%, #0D506E 100%)",
        }}
      />
      <div className="container-editorial relative z-10 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A66B]">
          Begin Your Enquiry
        </p>
        <h2 className="font-editorial mx-auto mt-4 max-w-2xl text-3xl font-semibold leading-tight text-white sm:text-5xl">
          Your Next Journey Starts Here.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#F8F7F4]/80">
          Share your travel dates, route or corporate mobility requirements and our team will prepare
          a tailored quotation.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/get-quote"
            className="inline-flex items-center gap-2 rounded-md bg-[#C9A66B] px-7 py-3.5 text-sm font-semibold text-[#082B3D] transition hover:bg-[#b8955a]"
          >
            <span>Get a Quote</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => triggerWhatsApp()}
            className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-medium text-white transition hover:border-[#C9A66B] hover:bg-white/10"
          >
            <MessageCircle className="h-4 w-4 text-[#C9A66B]" />
            <span>WhatsApp Enquiry</span>
          </button>
          <button
            type="button"
            onClick={triggerPhone}
            className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-medium text-white transition hover:border-[#C9A66B] hover:bg-white/10"
          >
            <Phone className="h-4 w-4 text-[#C9A66B]" />
            <span>Call Us</span>
          </button>
        </div>
      </div>
    </section>
  );
}
