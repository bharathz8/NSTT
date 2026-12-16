import type { Metadata } from "next";
import React, { Suspense } from "react";
import Link from "next/link";
import { Building2 } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { GeneralEnquiryForm } from "@/components/enquiry/GeneralEnquiryForm";

export const metadata: Metadata = {
  title: "Get a Quote",
  description:
    "Request a tailored travel quotation for local travel, outstation journeys, airport transfers or group transportation.",
  alternates: { canonical: "/get-quote" },
};

export default function GetQuotePage() {
  return (
    <>
      <PageHeader
        eyebrow="Travel Quotation"
        title="Plan Your Journey & Request a Quote"
        description="Tell us about your upcoming trip. Our team will review your requirements and contact you with suitable vehicle options and pricing."
        breadcrumbs={[{ label: "Get a Quote" }]}
      />

      <section className="py-16 md:py-24">
        <div className="container-editorial grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Suspense fallback={<div className="p-8 text-sm text-[#52636D]">Loading enquiry form...</div>}>
              <GeneralEnquiryForm />
            </Suspense>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-lg border border-[#E2DED5] bg-white p-6">
              <Building2 className="h-6 w-6 text-[#0D506E]" />
              <h2 className="font-editorial mt-3 text-xl font-semibold text-[#172B36]">
                Corporate or Multi-Vehicle Requirement?
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#52636D]">
                For employee transportation, dedicated monthly vehicles or project site mobility,
                use our dedicated corporate enquiry form.
              </p>
              <Link
                href="/services/corporate-transportation#corporate-enquiry"
                className="mt-5 inline-block rounded-md bg-[#082B3D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0D506E]"
              >
                Go to Corporate Enquiry
              </Link>
            </div>

            <div className="rounded-lg border border-[#E2DED5] bg-[#F8F7F4] p-6 text-sm text-[#52636D]">
              <h3 className="font-semibold text-[#172B36]">What happens after you submit?</h3>
              <ul className="mt-3 space-y-2">
                <li>• You receive an immediate enquiry reference number.</li>
                <li>• Your details are securely logged for our operations team.</li>
                <li>• We review your route, dates and vehicle preferences before contacting you.</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
