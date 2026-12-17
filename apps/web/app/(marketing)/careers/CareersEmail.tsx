"use client";
import { Mail } from "lucide-react";
import { useContactActions } from "@/components/ui/ContactContext";

export function CareersEmail() {
  const { triggerEmail } = useContactActions();
  return (
    <button
      type="button"
      onClick={() => triggerEmail("Careers enquiry - NS Tours and Travels")}
      className="inline-flex w-fit shrink-0 items-center gap-2 rounded-md bg-brand-accent px-5 py-3 text-sm font-semibold text-brand-dark hover:bg-[#e4c58d]"
    >
      <Mail size={17} />
      Email the team
    </button>
  );
}
