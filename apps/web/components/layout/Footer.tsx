"use client";

import React from "react";
import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SERVICE_META, SERVICE_TYPES } from "@ns-tours/shared";
import { businessConfig } from "@/config/business";
import { useContactActions } from "../ui/ContactContext";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const { triggerEmail, triggerPhone, triggerWhatsApp } = useContactActions();
  const [open, setOpen] = React.useState("");
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { label: "Instagram", href: businessConfig.social.instagram },
    { label: "Facebook", href: businessConfig.social.facebook },
    { label: "LinkedIn", href: businessConfig.social.linkedin },
  ].filter((s) => Boolean(s.href));

  return (
    <footer className="bg-[#082B3D] text-[#F8F7F4]">
      <div className="container-editorial pt-8 pb-[calc(5rem+env(safe-area-inset-bottom))] md:py-14">
        <div className="grid gap-2 md:gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block">
              <BrandLogo variant="light" className="h-11 w-auto" />
            </Link>
            <p className="mt-4 hidden md:block text-sm leading-relaxed text-[#F8F7F4]/75">
              Comfortable, reliable and professionally managed travel and corporate transportation
              solutions tailored to your journey.
            </p>
            {businessConfig.demoMode && (
              <p className="mt-4 inline-block rounded border border-[#C9A66B]/40 bg-[#C9A66B]/10 px-2.5 py-1 text-xs text-[#C9A66B]">
                Demo Configuration Active
              </p>
            )}
          </div>

          {/* Navigation */}
          <div>
            <button
              type="button"
              className="flex w-full items-center justify-between border-b border-white/20 py-3 text-left text-sm font-semibold md:hidden"
              aria-expanded={open === "Explore"}
              onClick={() => setOpen(open === "Explore" ? "" : "Explore")}
            >
              Explore
              <span aria-hidden className="text-lg text-brand-accent">
                {open === "Explore" ? "−" : "+"}
              </span>
            </button>
            <h3 className="hidden md:block text-xs font-semibold uppercase tracking-widest text-[#C9A66B]">
              Explore
            </h3>
            <ul
              data-expanded={open === "Explore"}
              className="hidden data-[expanded=true]:block md:block mt-4 space-y-2.5 text-sm text-[#F8F7F4]/80"
            >
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/fleet" className="hover:text-white transition-colors">
                  Our Vehicles
                </Link>
              </li>
              <li>
                <Link href="/get-quote" className="hover:text-white transition-colors">
                  Get a Quote
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-white transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <button
              type="button"
              className="flex w-full items-center justify-between border-b border-white/20 py-3 text-left text-sm font-semibold md:hidden"
              aria-expanded={open === "Travel Services"}
              onClick={() => setOpen(open === "Travel Services" ? "" : "Travel Services")}
            >
              Travel Services
              <span aria-hidden className="text-lg text-brand-accent">
                {open === "Travel Services" ? "−" : "+"}
              </span>
            </button>
            <h3 className="hidden md:block text-xs font-semibold uppercase tracking-widest text-[#C9A66B]">
              Travel Services
            </h3>
            <ul
              data-expanded={open === "Travel Services"}
              className="hidden data-[expanded=true]:block md:block mt-4 space-y-2.5 text-sm text-[#F8F7F4]/80"
            >
              {SERVICE_TYPES.map((type) => (
                <li key={type}>
                  <Link
                    href={SERVICE_META[type].href}
                    className="hover:text-white transition-colors"
                  >
                    {SERVICE_META[type].label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <button
              type="button"
              className="flex w-full items-center justify-between border-b border-white/20 py-3 text-left text-sm font-semibold md:hidden"
              aria-expanded={open === "Direct Enquiries"}
              onClick={() => setOpen(open === "Direct Enquiries" ? "" : "Direct Enquiries")}
            >
              Direct Enquiries
              <span aria-hidden className="text-lg text-brand-accent">
                {open === "Direct Enquiries" ? "−" : "+"}
              </span>
            </button>
            <h3 className="hidden md:block text-xs font-semibold uppercase tracking-widest text-[#C9A66B]">
              Direct Enquiries
            </h3>
            <ul
              data-expanded={open === "Direct Enquiries"}
              className="hidden data-[expanded=true]:block md:block mt-4 space-y-3 text-sm text-[#F8F7F4]/80"
            >
              <li>
                <button
                  type="button"
                  onClick={triggerPhone}
                  className="flex items-center gap-2.5 text-left hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#C9A66B]" />
                  <span>{businessConfig.phone}</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => triggerWhatsApp()}
                  className="flex items-center gap-2.5 text-left hover:text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#C9A66B]" />
                  <span>WhatsApp Enquiry</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => triggerEmail()}
                  className="flex items-center gap-2.5 text-left hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#C9A66B]" />
                  <span className="[overflow-wrap:anywhere]">
                    {businessConfig.email.split("@")[0]}@<wbr />
                    {businessConfig.email.split("@")[1]}
                  </span>
                </button>
              </li>
              <li className="flex items-start gap-2.5 text-[#F8F7F4]/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A66B]" />
                <a
                  href={businessConfig.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  {businessConfig.address}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock size={16} className="text-brand-accent" /> Office hours{" "}
                {businessConfig.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 md:mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#F8F7F4]/65 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {businessConfig.name}. All rights reserved.{" "}
            <span className="ml-2 inline-block">GSTIN {businessConfig.gstin}</span>
          </p>
          <div className="flex flex-wrap items-center gap-6">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                {social.label}
              </a>
            ))}
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
