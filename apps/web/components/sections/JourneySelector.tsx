"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Calendar, MapPin, Users } from "lucide-react";
import { SERVICE_META, SERVICE_TYPES, type ServiceType } from "@ns-tours/shared";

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
    <section id="journey-selector" className="relative z-20 scroll-mt-24 -mt-12 pb-16 md:-mt-16 md:pb-24">
      <div className="container-editorial">
        <div className="rounded-xl border border-[#E2DED5] bg-white p-6 shadow-xl md:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E2DED5] pb-5 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0D506E]">
                Enquiry Planner
              </p>
              <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#172B36]">
                Plan Your Travel Requirements
              </h2>
            </div>
            <p className="text-xs text-[#52636D] md:mr-36">
              Select a service to prefill your travel quotation enquiry.
            </p>
          </div>

          {/* Service selection tabs */}
          <div
            className="mt-5 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Travel Service Categories"
          >
            {SERVICE_TYPES.map((type) => {
              const selected = serviceType === type;
              return (
                <button
                  key={type}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setServiceType(type)}
                  className={`rounded-md px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    selected
                      ? "bg-[#082B3D] text-white shadow-xs ring-1 ring-[#C9A66B]"
                      : "border border-[#E2DED5] bg-[#F8F7F4] text-[#172B36] hover:border-[#0D506E]/40 hover:bg-white"
                  }`}
                >
                  {SERVICE_META[type].label}
                </button>
              );
            })}
          </div>

          <form onSubmit={handleSubmit} className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            <div>
              <label
                htmlFor="js-pickup"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#52636D]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#0D506E]" />
                <span>{serviceType === "CORPORATE_TRANSPORTATION" ? "City / Hub" : "Pickup Location"}</span>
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
                <span>{serviceType === "CORPORATE_TRANSPORTATION" ? "Company Name" : "Destination"}</span>
              </label>
              <input
                id="js-destination"
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder={
                  serviceType === "CORPORATE_TRANSPORTATION"
                    ? "Organisation name"
                    : "Where are you heading?"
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
                <span>Travel Date</span>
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
                <span>{serviceType === "CORPORATE_TRANSPORTATION" ? "Vehicles Needed" : "Passengers"}</span>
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

            <div className="flex items-end">
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-md bg-[#C9A66B] px-5 py-2.5 text-sm font-semibold text-[#082B3D] transition hover:bg-[#b8955a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A66B]"
              >
                <span>Get a Travel Quote</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

