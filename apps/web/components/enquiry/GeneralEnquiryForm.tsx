"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import {
  generalEnquirySchema,
  SERVICE_META,
  SERVICE_TYPES,
  VEHICLE_CATEGORIES,
  VEHICLE_META,
  type GeneralEnquiryInput,
  type ServiceType,
  type VehicleCategory,
} from "@ns-tours/shared";
import { businessConfig } from "@/config/business";

interface SubmissionSuccess {
  referenceNumber: string;
  message: string;
}

export function GeneralEnquiryForm() {
  const searchParams = useSearchParams();
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmissionSuccess | null>(null);

  const initialService = searchParams.get("service") as ServiceType | null;
  const initialVehicle = searchParams.get("vehicle") as VehicleCategory | null;

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<GeneralEnquiryInput>({
    resolver: zodResolver(generalEnquirySchema),
    defaultValues: {
      enquiryType: "GENERAL",
      serviceType:
        initialService && SERVICE_TYPES.includes(initialService)
          ? initialService
          : "OUTSTATION_TRAVEL",
      pickupLocation: searchParams.get("pickup") || "",
      destination: searchParams.get("destination") || "",
      travelDate: searchParams.get("date") || "",
      passengerCount: searchParams.get("passengers")
        ? Number(searchParams.get("passengers"))
        : undefined,
      vehicleType:
        initialVehicle && VEHICLE_CATEGORIES.includes(initialVehicle)
          ? initialVehicle
          : undefined,
      privacyPolicyVersion: businessConfig.privacyPolicyVersion,
      website: "",
    },
  });

  useEffect(() => {
    if (initialService && SERVICE_TYPES.includes(initialService)) {
      setValue("serviceType", initialService);
    }
    if (initialVehicle && VEHICLE_CATEGORIES.includes(initialVehicle)) {
      setValue("vehicleType", initialVehicle);
    }
  }, [initialService, initialVehicle, setValue]);

  const selectedService = watch("serviceType");
  const isPickupRequired =
    selectedService === "OUTSTATION_TRAVEL" || selectedService === "AIRPORT_TRANSFER";

  const onSubmit = async (data: GeneralEnquiryInput) => {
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
          body?.error?.message || "Unable to submit your enquiry. Please check your details.",
        );
        return;
      }

      setSubmitted({
        referenceNumber: body.referenceNumber,
        message: body.message,
      });
    } catch {
      setServerError(
        "Unable to reach the server right now. Please try again or contact us directly.",
      );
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
              Enquiry Received
            </p>
            <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#172B36]">
              Thank You for Your Enquiry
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
                Submit Another Enquiry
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
      <input type="hidden" {...register("enquiryType")} value="GENERAL" />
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
        <div className="sm:col-span-2">
          <label htmlFor="ge-service" className="block text-sm font-semibold text-[#172B36]">
            Service Type <span className="text-red-600">*</span>
          </label>
          <select
            id="ge-service"
            {...register("serviceType")}
            className="mt-1.5 w-full rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#172B36] focus:border-[#0D506E] focus:bg-white focus:outline-none"
          >
            {SERVICE_TYPES.map((type) => (
              <option key={type} value={type}>
                {SERVICE_META[type].label}
              </option>
            ))}
          </select>
          {errors.serviceType && (
            <p className="mt-1 text-xs text-red-600">{errors.serviceType.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="ge-name" className="block text-sm font-semibold text-[#172B36]">
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="ge-name"
            type="text"
            autoComplete="name"
            {...register("fullName")}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#172B36] focus:border-[#0D506E] focus:bg-white focus:outline-none"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-600">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="ge-phone" className="block text-sm font-semibold text-[#172B36]">
            Phone Number <span className="text-red-600">*</span>
          </label>
          <input
            id="ge-phone"
            type="tel"
            autoComplete="tel"
            {...register("phone")}
            placeholder="+91 98765 43210"
            className="mt-1.5 w-full rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#172B36] focus:border-[#0D506E] focus:bg-white focus:outline-none"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
        </div>

        <div>
          <label htmlFor="ge-email" className="block text-sm font-semibold text-[#172B36]">
            Email Address
          </label>
          <input
            id="ge-email"
            type="email"
            autoComplete="email"
            {...register("email")}
            placeholder="you@example.com"
            className="mt-1.5 w-full rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#172B36] focus:border-[#0D506E] focus:bg-white focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="ge-date" className="block text-sm font-semibold text-[#172B36]">
            Preferred Travel Date
          </label>
          <input
            id="ge-date"
            type="date"
            {...register("travelDate")}
            className="mt-1.5 w-full rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#172B36] focus:border-[#0D506E] focus:bg-white focus:outline-none"
          />
          {errors.travelDate && (
            <p className="mt-1 text-xs text-red-600">{errors.travelDate.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="ge-pickup" className="block text-sm font-semibold text-[#172B36]">
            Pickup Location {isPickupRequired && <span className="text-red-600">*</span>}
          </label>
          <input
            id="ge-pickup"
            type="text"
            {...register("pickupLocation")}
            placeholder="City, area or landmark"
            className="mt-1.5 w-full rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#172B36] focus:border-[#0D506E] focus:bg-white focus:outline-none"
          />
          {errors.pickupLocation && (
            <p className="mt-1 text-xs text-red-600">{errors.pickupLocation.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="ge-destination" className="block text-sm font-semibold text-[#172B36]">
            {SERVICE_META[selectedService]?.destinationField?.label ?? "Destination / Travel Location"}
          </label>
          <input
            id="ge-destination"
            type="text"
            {...register("destination")}
            placeholder={SERVICE_META[selectedService]?.destinationField?.placeholder ?? "Destination city or airport"}
            className="mt-1.5 w-full rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#172B36] focus:border-[#0D506E] focus:bg-white focus:outline-none"
          />
          {errors.destination && (
            <p className="mt-1 text-xs text-red-600">{errors.destination.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="ge-passengers" className="block text-sm font-semibold text-[#172B36]">
            Number of Passengers
          </label>
          <input
            id="ge-passengers"
            type="number"
            min={1}
            max={200}
            {...register("passengerCount", { valueAsNumber: true })}
            placeholder="e.g. 4"
            className="mt-1.5 w-full rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#172B36] focus:border-[#0D506E] focus:bg-white focus:outline-none"
          />
          {errors.passengerCount && (
            <p className="mt-1 text-xs text-red-600">{errors.passengerCount.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="ge-vehicle" className="block text-sm font-semibold text-[#172B36]">
            Preferred Vehicle Category
          </label>
          <select
            id="ge-vehicle"
            {...register("vehicleType")}
            className="mt-1.5 w-full rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#172B36] focus:border-[#0D506E] focus:bg-white focus:outline-none"
          >
            <option value="">No preference / Suggest suitable</option>
            {VEHICLE_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {VEHICLE_META[cat].label} ({VEHICLE_META[cat].indicativeCapacity})
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="ge-message" className="block text-sm font-semibold text-[#172B36]">
            Additional Requirements or Itinerary Notes
          </label>
          <textarea
            id="ge-message"
            rows={4}
            {...register("message")}
            placeholder={SERVICE_META[selectedService]?.notesHint ?? "Share trip duration, return date, luggage requirements or special requests..."}
            className="mt-1.5 w-full rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#172B36] focus:border-[#0D506E] focus:bg-white focus:outline-none"
          />
          {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>}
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
              and consent to NS Tours and Travels contacting me regarding this enquiry.{" "}
              <span className="text-red-600">*</span>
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
          <span>{isSubmitting ? "Submitting Enquiry..." : "Request Travel Quotation"}</span>
        </button>
      </div>
    </form>
  );
}
