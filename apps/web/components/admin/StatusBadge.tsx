import React from "react";
import { LEAD_STATUS_META, type LeadStatus } from "@ns-tours/shared";

const VARIANT_CLASSES: Record<
  (typeof LEAD_STATUS_META)[LeadStatus]["badgeVariant"],
  string
> = {
  info: "bg-sky-50 text-sky-800 border-sky-200",
  warning: "bg-amber-50 text-amber-800 border-amber-200",
  accent: "bg-[#C9A66B]/20 text-[#082B3D] border-[#C9A66B]/50",
  neutral: "bg-slate-100 text-slate-700 border-slate-300",
  success: "bg-emerald-50 text-emerald-800 border-emerald-200",
  danger: "bg-rose-50 text-rose-800 border-rose-200",
};

export function StatusBadge({ status }: { status: LeadStatus }) {
  const meta = LEAD_STATUS_META[status];
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
        VARIANT_CLASSES[meta.badgeVariant]
      }`}
    >
      {meta.label}
    </span>
  );
}
