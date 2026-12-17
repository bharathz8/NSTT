"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle, Phone, FileText } from "lucide-react";
import { useContactActions } from "../ui/ContactContext";

export function FloatingContactBar() {
  const pathname = usePathname();
  const { triggerPhone, triggerWhatsApp } = useContactActions();

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <>
      {/* Desktop floating WhatsApp action */}
      <div className="fixed bottom-6 right-1 z-30 hidden md:block min-[1380px]:right-6">
        <button
          type="button"
          onClick={() => triggerWhatsApp()}
          className="flex items-center gap-2.5 rounded-full bg-[#082B3D] px-3 py-3 min-[1550px]:px-4 text-sm font-medium text-white shadow-lg ring-1 ring-[#C9A66B]/50 transition hover:bg-[#0D506E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A66B]"
          aria-label="WhatsApp Enquiry"
        >
          <MessageCircle className="h-5 w-5 text-[#C9A66B]" />
          <span className="hidden min-[1550px]:inline">WhatsApp</span>
        </button>
      </div>

      {/* Mobile bottom contact bar */}
      <div
        className="fixed inset-x-0 bottom-0 pb-[env(safe-area-inset-bottom)] z-30 grid grid-cols-3 border-t border-[#E2DED5] bg-white/95 backdrop-blur-md md:hidden"
        role="region"
        aria-label="Quick Contact Actions"
      >
        <button
          type="button"
          onClick={triggerPhone}
          className="flex items-center justify-center gap-1.5 py-3.5 text-xs font-semibold text-[#172B36] hover:bg-[#F8F7F4]"
        >
          <Phone className="h-4 w-4 text-[#0D506E]" />
          <span>Call</span>
        </button>
        <button
          type="button"
          onClick={() => triggerWhatsApp()}
          className="flex items-center justify-center gap-1.5 border-x border-[#E2DED5] py-3 text-xs font-semibold text-[#172B36] hover:bg-[#F8F7F4]"
        >
          <MessageCircle className="h-4 w-4 text-[#0D506E]" />
          <span>WhatsApp</span>
        </button>
        <Link
          href="/get-quote"
          className="flex items-center justify-center gap-1.5 bg-[#C9A66B] py-3 text-xs font-semibold text-[#082B3D]"
        >
          <FileText className="h-4 w-4" />
          <span>Get Quote</span>
        </Link>
      </div>
    </>
  );
}
