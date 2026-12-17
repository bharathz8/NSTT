"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Calendar,
  MapPin,
  Users,
  Building2,
  Mountain,
  Plane,
  BriefcaseBusiness,
  KeyRound,
  GraduationCap,
  Luggage,
} from "lucide-react";
import { SERVICE_META, SERVICE_TYPES, type ServiceType } from "@ns-tours/shared";

const icons = {
  LOCAL_TRAVEL: Building2,
  OUTSTATION_TRAVEL: Mountain,
  AIRPORT_TRANSFER: Plane,
  CORPORATE_TRANSPORTATION: BriefcaseBusiness,
  GROUP_TRAVEL: Users,
  SELF_DRIVE_RENTAL: KeyRound,
  INSTITUTIONAL_TENDERS: GraduationCap,
  PACKAGE_TRIPS: Luggage,
};
export function JourneySelector() {
  const router = useRouter();
  const [serviceType, setServiceType] = useState<ServiceType>("OUTSTATION_TRAVEL");
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [passengers, setPassengers] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set("service", serviceType);
    if (pickup.trim()) params.set("pickup", pickup.trim());
    if (destination.trim()) params.set("destination", destination.trim());
    if (travelDate) params.set("date", travelDate);
    if (passengers) params.set("passengers", passengers);

    if (serviceType === "CORPORATE_TRANSPORTATION") {
      router.push(`/services/corporate-transportation?${params.toString()}#corporate-enquiry`);
      return;
    }
    router.push(`/get-quote?${params.toString()}`);
  };

  return (
    <section
      id="journey-selector"
      className="relative z-20 scroll-mt-24 -mt-12 pb-4 md:-mt-16 md:pb-14"
    >
      <div className="container-editorial">
        <div className="rounded-2xl border border-brand-border bg-white p-5 shadow-[0_16px_50px_-18px_#082b3d42] md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-editorial text-2xl font-semibold text-brand-dark md:text-3xl">
              Plan your journey
            </h2>
            <p className="hidden text-sm text-brand-muted md:block lg:mr-32">
              Choose a service and add your trip details.
            </p>
          </div>
          <label className="mt-5 block text-xs font-semibold uppercase tracking-wider text-brand-muted md:hidden">
            Travel service
            <select
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value as ServiceType)}
              className="mt-2 block w-full rounded-lg border border-brand-primary bg-white p-3 text-base font-semibold text-brand-dark"
            >
              {SERVICE_TYPES.map((type) => (
                <option key={type} value={type}>
                  {SERVICE_META[type].label}
                </option>
              ))}
            </select>
          </label>
          <fieldset className="mt-6 hidden grid-cols-4 gap-2 md:grid lg:grid-cols-8">
            <legend className="sr-only">Travel service</legend>
            {SERVICE_TYPES.map((type) => {
              const Icon = icons[type];
              return (
                <label key={type} className="cursor-pointer">
                  <input
                    type="radio"
                    className="peer sr-only"
                    name="service"
                    value={type}
                    aria-label={SERVICE_META[type].label}
                    checked={serviceType === type}
                    onChange={() => setServiceType(type)}
                  />
                  <span className="flex flex-col items-center gap-2 rounded-xl border border-brand-border bg-brand-canvas py-3 text-[13px] font-semibold text-brand-dark transition-colors hover:border-brand-accent peer-checked:border-brand-dark peer-checked:bg-brand-dark peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-brand-primary peer-focus-visible:ring-offset-2 peer-checked:[&>svg]:text-[#efc386]">
                    <Icon size={21} strokeWidth={1.7} />
                    {SERVICE_META[type].shortLabel}
                  </span>
                </label>
              );
            })}
          </fieldset>
          <form
            onSubmit={handleSubmit}
            className="planner-fields mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-5"
          >
            <div>
              <label
                htmlFor="js-pickup"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#52636D]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#0D506E]" />
                <span>
                  {serviceType === "CORPORATE_TRANSPORTATION" ? "City / Hub" : "Pickup Location"}
                </span>
              </label>
              <input
                id="js-pickup"
                type="text"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                placeholder={
                  serviceType === "AIRPORT_TRANSFER"
                    ? "Residence, hotel or office"
                    : "City or pickup area"
                }
                className="w-full rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#172B36] placeholder:text-[#52636D]/60 focus:border-[#0D506E] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="js-destination"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#52636D]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#0D506E]" />
                <span>
                  {serviceType === "CORPORATE_TRANSPORTATION"
                    ? "Company Name"
                    : (SERVICE_META[serviceType].destinationField?.label ?? "Destination")}
                </span>
              </label>
              <input
                id="js-destination"
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder={
                  serviceType === "CORPORATE_TRANSPORTATION"
                    ? "Organisation name"
                    : (SERVICE_META[serviceType].destinationField?.placeholder ??
                      "Where are you heading?")
                }
                className="w-full rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#172B36] placeholder:text-[#52636D]/60 focus:border-[#0D506E] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="js-date"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#52636D]"
              >
                <Calendar className="h-3.5 w-3.5 text-[#0D506E]" />
                <span>
                  {serviceType === "CORPORATE_TRANSPORTATION" ? "Start date" : "Travel date"}
                </span>
              </label>
              <input
                id="js-date"
                type="date"
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                className="w-full rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#172B36] focus:border-[#0D506E] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="js-passengers"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#52636D]"
              >
                <Users className="h-3.5 w-3.5 text-[#0D506E]" />
                <span>
                  {serviceType === "CORPORATE_TRANSPORTATION" ? "Vehicles Needed" : "Passengers"}
                </span>
              </label>
              <input
                id="js-passengers"
                type="number"
                min={1}
                max={200}
                value={passengers}
                onChange={(e) => setPassengers(e.target.value)}
                placeholder={serviceType === "CORPORATE_TRANSPORTATION" ? "e.g. 3" : "e.g. 4"}
                className="w-full rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#172B36] placeholder:text-[#52636D]/60 focus:border-[#0D506E] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="col-span-2 flex items-end lg:col-span-1">
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-md bg-[#C9A66B] px-5 py-2.5 text-sm font-semibold text-[#082B3D] transition hover:bg-[#b8955a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A66B]"
              >
                <span>Get a quote</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
