"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import Link from "next/link";
import { Phone, MessageCircle, Mail, X, ShieldAlert } from "lucide-react";
import type { ServiceType } from "@ns-tours/shared";
import {
  businessConfig,
  getEmailAction,
  getPhoneAction,
  getWhatsAppAction,
} from "@/config/business";

interface DemoNoticeState {
  open: boolean;
  channel: "WhatsApp" | "Phone" | "Email";
  target: string;
  previewMessage?: string;
}

interface ContactContextValue {
  triggerWhatsApp: (serviceType?: ServiceType, customMessage?: string) => void;
  triggerPhone: () => void;
  triggerEmail: (subject?: string) => void;
}

const ContactContext = createContext<ContactContextValue | null>(null);

export function useContactActions(): ContactContextValue {
  const ctx = useContext(ContactContext);
  if (!ctx) {
    throw new Error("useContactActions must be used within ContactProvider");
  }
  return ctx;
}

export function ContactProvider({ children }: { children: React.ReactNode }) {
  const [notice, setNotice] = useState<DemoNoticeState | null>(null);

  const triggerWhatsApp = useCallback((serviceType?: ServiceType, customMessage?: string) => {
    const action = getWhatsAppAction(serviceType, customMessage);
    if (action.allowed && action.href) {
      window.open(action.href, "_blank", "noopener,noreferrer");
      return;
    }
    setNotice({
      open: true,
      channel: "WhatsApp",
      target: action.displayTarget,
      previewMessage: action.message,
    });
  }, []);

  const triggerPhone = useCallback(() => {
    const action = getPhoneAction();
    if (action.allowed && action.href) {
      window.location.href = action.href;
      return;
    }
    setNotice({
      open: true,
      channel: "Phone",
      target: action.displayTarget,
    });
  }, []);

  const triggerEmail = useCallback((subject?: string) => {
    const action = getEmailAction(subject);
    if (action.allowed && action.href) {
      window.location.href = action.href;
      return;
    }
    setNotice({
      open: true,
      channel: "Email",
      target: action.displayTarget,
    });
  }, []);

  return (
    <ContactContext.Provider value={{ triggerWhatsApp, triggerPhone, triggerEmail }}>
      {children}

      {notice?.open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#082B3D]/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-contact-title"
        >
          <div className="w-full max-w-md rounded-lg border border-[#E2DED5] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2.5 text-[#0D506E]">
                <ShieldAlert className="h-5 w-5 shrink-0 text-[#C9A66B]" />
                <h2 id="demo-contact-title" className="font-editorial text-xl font-semibold text-[#172B36]">
                  Demo Mode — {notice.channel} Preview
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setNotice(null)}
                className="rounded-md p-1 text-[#52636D] hover:bg-[#F8F7F4] hover:text-[#172B36]"
                aria-label="Close notice"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#52636D]">
              {businessConfig.name} is currently running in <strong>demonstration mode</strong>.
              External {notice.channel.toLowerCase()} communication is intercepted so no messages or
              calls are sent to placeholder numbers.
            </p>

            <div className="mt-4 rounded-md border border-[#E2DED5] bg-[#F8F7F4] p-3.5 text-sm">
              <div className="flex items-center gap-2 font-medium text-[#172B36]">
                {notice.channel === "WhatsApp" && <MessageCircle className="h-4 w-4 text-[#0D506E]" />}
                {notice.channel === "Phone" && <Phone className="h-4 w-4 text-[#0D506E]" />}
                {notice.channel === "Email" && <Mail className="h-4 w-4 text-[#0D506E]" />}
                <span>Configured Target: {notice.target}</span>
              </div>
              {notice.previewMessage && (
                <p className="mt-2 border-t border-[#E2DED5] pt-2 text-xs text-[#52636D]">
                  Prefilled message: &ldquo;{notice.previewMessage}&rdquo;
                </p>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setNotice(null)}
                className="rounded-md border border-[#E2DED5] px-4 py-2 text-sm font-medium text-[#172B36] hover:bg-[#F8F7F4]"
              >
                Close
              </button>
              <Link
                href="/get-quote"
                onClick={() => setNotice(null)}
                className="rounded-md bg-[#C9A66B] px-4 py-2 text-sm font-semibold text-[#082B3D] transition hover:bg-[#b8955a]"
              >
                Submit Online Enquiry
              </Link>
            </div>
          </div>
        </div>
      )}
    </ContactContext.Provider>
  );
}
