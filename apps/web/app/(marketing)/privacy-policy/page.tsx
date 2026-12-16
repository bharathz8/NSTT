import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { businessConfig } from "@/config/business";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Draft Privacy Policy for the NS Tours and Travels enquiry platform.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal & Privacy (Draft)"
        title="Privacy Policy"
        description="How NS Tours and Travels collects, uses and protects personal information submitted through our enquiry forms."
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />

      <section className="py-16 md:py-20">
        <div className="container-editorial">
          <div className="mx-auto max-w-3xl space-y-6 rounded-lg border border-[#E2DED5] bg-white p-8 text-sm leading-relaxed text-[#52636D]">
            <div className="rounded-md border border-[#C9A66B]/40 bg-[#F8F7F4] p-4 text-xs text-[#172B36]">
              <strong>Draft Notice (Version {businessConfig.privacyPolicyVersion}):</strong> This
              privacy policy is a draft prepared for the enquiry platform and must be reviewed and
              approved by the client&apos;s legal advisor prior to production launch.
            </div>

            <div>
              <h2 className="font-editorial text-xl font-semibold text-[#172B36]">
                1. Information We Collect
              </h2>
              <p className="mt-2">
                When you submit a travel or corporate transportation enquiry on our website, we
                collect the details you provide, such as your name, phone number, email address,
                company name (for corporate enquiries), travel dates, pickup and destination
                locations, passenger count, preferred vehicle category and additional notes, along
                with the timestamp of your privacy consent.
              </p>
            </div>

            <div>
              <h2 className="font-editorial text-xl font-semibold text-[#172B36]">
                2. How We Use Your Information
              </h2>
              <p className="mt-2">
                We use your information solely to review your travel requirements, prepare
                quotations, coordinate follow-up communication via phone, WhatsApp or email, and
                manage customer enquiries internally. We do not sell your personal information to
                third parties.
              </p>
            </div>

            <div>
              <h2 className="font-editorial text-xl font-semibold text-[#172B36]">
                3. Data Security &amp; Retention
              </h2>
              <p className="mt-2">
                Enquiry records are stored in a secured database accessible only to authorized{" "}
                {businessConfig.name} administrators. Records are retained as needed to respond to
                your enquiry and maintain business correspondence.
              </p>
            </div>

            <div>
              <h2 className="font-editorial text-xl font-semibold text-[#172B36]">
                4. Contact for Privacy Requests
              </h2>
              <p className="mt-2">
                To request updates or deletion of your enquiry details, please contact{" "}
                {businessConfig.name} at {businessConfig.email}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
