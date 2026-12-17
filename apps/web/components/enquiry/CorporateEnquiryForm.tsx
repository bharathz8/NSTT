"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import {
  corporateEnquirySchema,
  VEHICLE_CATEGORIES,
  VEHICLE_META,
  type CorporateEnquiryInput,
} from "@ns-tours/shared";
import { businessConfig } from "@/config/business";

export function CorporateEnquiryForm() {
  const params = useSearchParams();
  const fleetSize = Number(params.get("passengers"));
  const start = params.get("date");
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{
    referenceNumber: string;
    message: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CorporateEnquiryInput>({
    resolver: zodResolver(corporateEnquirySchema),
    defaultValues: {
      enquiryType: "CORPORATE",
      location: params.get("pickup") ?? "",
      companyName: params.get("destination") ?? "",
      vehicleCount: Number.isInteger(fleetSize) && fleetSize > 0 ? fleetSize : undefined,
      message: start && /^\d{4}-\d{2}-\d{2}$/.test(start) ? "Requested start date: " + start : "",
      privacyPolicyVersion: businessConfig.privacyPolicyVersion,
      website: "",
    },
  });

  const onSubmit = async (data: CorporateEnquiryInput) => {
    setServerError(null);
    try {
      const res = await fetch("/api/v1/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json();
      if (body?.demoMode) {
        setServerError(body.message);
        return;
      }
      if (!res.ok) {
        setServerError(
          body?.error?.message || "Unable to submit corporate enquiry. Please review your details.",
        );
        return;
      }
      setSubmitted({
        referenceNumber: body.referenceNumber,
        message: body.message,
      });
    } catch {
      setServerError("Unable to reach the server right now. Please try again later.");
    }
  };

  if (submitted) {
    return (
      <div
        className="rounded-lg border border-[#0D506E]/30 bg-white p-8 shadow-sm"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#0D506E]" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#C9A66B]">
              Corporate Enquiry Received
            </p>
            <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#172B36]">
              Thank You for Reaching Out
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#52636D]">{submitted.message}</p>
            <div className="mt-5 inline-block rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-4 py-2.5">
              <span className="text-xs text-[#52636D]">Reference Number: </span>
              <span className="font-mono text-sm font-bold text-[#082B3D]">
                {submitted.referenceNumber}
              </span>
            </div>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => setSubmitted(null)}
                className="text-sm font-semibold text-[#0D506E] underline-offset-4 hover:underline"
              >
                Submit Another Corporate Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-lg border border-[#E2DED5] bg-white p-6 shadow-sm sm:p-8"
    >
      <input type="hidden" {...register("enquiryType")} value="CORPORATE" />
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register("website")}
      />

      {serverError && (
        <div
          className="mb-6 flex items-start gap-2.5 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-800"
          role="alert"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="ce-company" className="block text-sm font-semibold text-[#172B36]">
            Company / Organisation Name <span className="text-red-600">*</span>
          </label>
          <input
            id="ce-company"
            type="text"
            {...register("companyName")}
            placeholder="Company name"
            className="mt-1.5 w-full rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#172B36] focus:border-[#0D506E] focus:bg-white focus:outline-none"
          />
          {errors.companyName && (
            <p className="mt-1 text-xs text-red-600">{errors.companyName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="ce-contact" className="block text-sm font-semibold text-[#172B36]">
            Contact Person <span className="text-red-600">*</span>
          </label>
          <input
            id="ce-contact"
            type="text"
            {...register("fullName")}
            placeholder="Full name"
            className="mt-1.5 w-full rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#172B36] focus:border-[#0D506E] focus:bg-white focus:outline-none"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-600">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="ce-phone" className="block text-sm font-semibold text-[#172B36]">
            Phone Number <span className="text-red-600">*</span>
          </label>
          <input
            id="ce-phone"
            type="tel"
            {...register("phone")}
            placeholder="+91 98765 43210"
            className="mt-1.5 w-full rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#172B36] focus:border-[#0D506E] focus:bg-white focus:outline-none"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
        </div>

        <div>
          <label htmlFor="ce-email" className="block text-sm font-semibold text-[#172B36]">
            Business Email <span className="text-red-600">*</span>
          </label>
          <input
            id="ce-email"
            type="email"
            {...register("email")}
            placeholder="name@company.com"
            className="mt-1.5 w-full rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#172B36] focus:border-[#0D506E] focus:bg-white focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="ce-location" className="block text-sm font-semibold text-[#172B36]">
            Operating City / Location <span className="text-red-600">*</span>
          </label>
          <input
            id="ce-location"
            type="text"
            {...register("location")}
            placeholder="City or site location"
            className="mt-1.5 w-full rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#172B36] focus:border-[#0D506E] focus:bg-white focus:outline-none"
          />
          {errors.location && (
            <p className="mt-1 text-xs text-red-600">{errors.location.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="ce-vehicles" className="block text-sm font-semibold text-[#172B36]">
            Number of Vehicles Required
          </label>
          <input
            id="ce-vehicles"
            type="number"
            min={1}
            max={500}
            {...register("vehicleCount", { valueAsNumber: true })}
            placeholder="e.g. 5"
            className="mt-1.5 w-full rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#172B36] focus:border-[#0D506E] focus:bg-white focus:outline-none"
          />
          {errors.vehicleCount && (
            <p className="mt-1 text-xs text-red-600">{errors.vehicleCount.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="ce-type" className="block text-sm font-semibold text-[#172B36]">
            Preferred Vehicle Category
          </label>
          <select
            id="ce-type"
            {...register("vehicleType")}
            className="mt-1.5 w-full rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#172B36] focus:border-[#0D506E] focus:bg-white focus:outline-none"
          >
            <option value="">Mixed / To be discussed</option>
            {VEHICLE_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {VEHICLE_META[cat].label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="ce-duration" className="block text-sm font-semibold text-[#172B36]">
            Required Duration
          </label>
          <input
            id="ce-duration"
            type="text"
            {...register("requiredDuration")}
            placeholder="e.g. yearly contract or 3-day event"
            className="mt-1.5 w-full rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#172B36] focus:border-[#0D506E] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="ce-message" className="block text-sm font-semibold text-[#172B36]">
            Additional Requirements
          </label>
          <textarea
            id="ce-message"
            rows={4}
            {...register("message")}
            placeholder="Share shift timings, route coverage, employee count or procurement notes..."
            className="mt-1.5 w-full rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#172B36] focus:border-[#0D506E] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-start gap-2.5 text-sm text-[#52636D]">
            <input
              type="checkbox"
              {...register("privacyConsent")}
              className="mt-1 h-4 w-4 rounded border-[#E2DED5] text-[#0D506E] focus:ring-[#C9A66B]"
            />
            <span>
              I agree to the{" "}
              <Link href="/privacy-policy" className="font-semibold text-[#0D506E] underline">
                Privacy Policy
              </Link>{" "}
              and consent to NS Tours and Travels contacting our organisation regarding this
              enquiry. <span className="text-red-600">*</span>
            </span>
          </label>
          {errors.privacyConsent && (
            <p className="mt-1 text-xs text-red-600">{errors.privacyConsent.message}</p>
          )}
        </div>
      </div>

      <div className="mt-7">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#C9A66B] px-6 py-3.5 text-sm font-semibold text-[#082B3D] transition hover:bg-[#b8955a] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
          <span>{isSubmitting ? "Submitting..." : "Submit Corporate Enquiry"}</span>
        </button>
      </div>
    </form>
  );
}
