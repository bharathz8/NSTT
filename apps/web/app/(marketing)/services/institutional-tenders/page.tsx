import type { Metadata } from "next";
import { ServiceDetailTemplate } from "../_components/ServiceDetailTemplate";
export const metadata: Metadata = {
  title: "Institutional Tenders",
  description:
    "Invite us to quote for school bus routes, college shuttles or transport contracts across campuses.",
  alternates: { canonical: "/services/institutional-tenders" },
};
export default function ServicePage() {
  return (
    <ServiceDetailTemplate
      config={{
        serviceType: "INSTITUTIONAL_TENDERS",
        eyebrow: "Service / Institutional Tenders",
        headline: "School and College Transport Tenders",
        heroDescription:
          "Invite us to quote for school bus routes, college shuttles or transport contracts across campuses.",
        overview: [
          "Share your institution’s name, tender reference, submission deadline and contact person. Include a public tender link or instructions for accessing the documents.",
          "Route maps, stop timings, student counts and vehicle specifications help us assess the scope. Please list any required documents and staffing conditions.",
        ],
        useCases: [
          "Daily school pickup and drop routes",
          "College shuttles between campuses and hostels",
          "Annual or multi-year fleet contracts",
        ],
        suitableVehicles: ["MINI_BUS", "BUS"],
        faqs: [
          {
            q: "Can we request a quote for several routes?",
            a: "Yes. List the stops, approximate number of riders and timings for each route. For larger fleets, include the full headcount in the notes.",
          },
          {
            q: "Does this form count as a formal bid?",
            a: "No. It lets your institution invite us to review the tender. Please specify the official submission process and deadline.",
          },
        ],
      }}
    />
  );
}
