"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { useContactActions } from "../ui/ContactContext";

export function FinalConversionSection() {
  const { triggerPhone, triggerWhatsApp } = useContactActions();

  return (
    <section className="hidden md:block bg-[#082B3D] py-14 text-white md:py-20">
      <div className="container-editorial flex flex-wrap items-center justify-between gap-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#ffda9f]">
            Bengaluru office &nbsp; / &nbsp; 10 AM to 6 PM
          </p>
          <h2 className="font-editorial mt-4 text-4xl font-semibold sm:text-5xl">
            Where to <em className="font-serif font-normal text-[#ffda9f]">next?</em>
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/get-quote"
            className="inline-flex items-center gap-2 rounded-full bg-[#efc386] px-7 py-3.5 text-sm font-semibold text-[#082B3D] transition hover:bg-[#b8955a]"
          >
            <span>Get a Quote</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => triggerWhatsApp()}
            className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-medium text-white transition hover:border-[#C9A66B] hover:bg-white/10"
          >
            <MessageCircle className="h-4 w-4 text-[#C9A66B]" />
            <span>WhatsApp Enquiry</span>
          </button>
          <button
            type="button"
            onClick={triggerPhone}
            className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-medium text-white transition hover:border-[#C9A66B] hover:bg-white/10"
          >
            <Phone className="h-4 w-4 text-[#C9A66B]" />
            <span>Call Us</span>
          </button>
        </div>
      </div>
    </section>
  );
}
