"use client";

import React from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import {
  formatISTDateTime,
  LEAD_STATUS_META,
  LEAD_STATUSES,
  SERVICE_META,
  type LeadStatus,
  type ServiceType,
} from "@ns-tours/shared";
import { AdminShell } from "@/components/admin/AdminShell";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { adminFetch } from "@/lib/admin-api";

interface DashboardSummaryResponse {
  metrics: {
    totalEnquiries: number;
    archivedEnquiries: number;
    byStatus: Record<LeadStatus, number>;
  };
  recentEnquiries: Array<{
    id: string;
    referenceNumber: string;
    enquiryType: "GENERAL" | "CORPORATE";
    fullName: string;
    phone: string;
    serviceType: ServiceType;
    status: LeadStatus;
    createdAt: string;
    corporateDetails: { companyName: string } | null;
  }>;
}

export default function AdminDashboardPage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["admin-dashboard-summary"],
    queryFn: () => adminFetch<DashboardSummaryResponse>("/api/v1/admin/dashboard/summary"),
  });

  return (
    <AdminShell>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-editorial text-2xl font-semibold text-[#172B36] sm:text-3xl">
            Operations Overview
          </h1>
          <p className="mt-1 text-sm text-[#52636D]">
            Live enquiry pipeline metrics and recent incoming requests.
          </p>
        </div>
        <Link
          href="/admin/enquiries"
          className="inline-flex items-center gap-2 rounded-md bg-[#082B3D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0D506E]"
        >
          <span>Manage All Enquiries</span>
          <ArrowRight className="h-4 w-4 text-[#C9A66B]" />
        </Link>
      </div>

      {isLoading && (
        <div className="mt-8 rounded-lg border border-[#E2DED5] bg-white p-8 text-sm text-[#52636D]">
          Loading dashboard metrics...
        </div>
      )}

      {isError && (
        <div className="mt-8 rounded-lg border border-red-200 bg-red-50 p-6 text-sm text-red-800">
          Unable to load dashboard metrics. Please refresh the page.
        </div>
      )}

      {data && (
        <>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-[#E2DED5] bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#52636D]">
                Total Active Enquiries
              </p>
              <p className="mt-2 text-3xl font-bold text-[#082B3D]">
                {data.metrics.totalEnquiries}
              </p>
              <p className="mt-1 text-xs text-[#52636D]">
                Archived: {data.metrics.archivedEnquiries}
              </p>
            </div>

            {LEAD_STATUSES.map((status) => (
              <Link
                key={status}
                href={`/admin/enquiries?status=${status}`}
                className="rounded-lg border border-[#E2DED5] bg-white p-5 transition hover:border-[#0D506E]"
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#52636D]">
                    {LEAD_STATUS_META[status].label}
                  </p>
                  <StatusBadge status={status} />
                </div>
                <p className="mt-2 text-3xl font-bold text-[#172B36]">
                  {data.metrics.byStatus[status]}
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-10 rounded-lg border border-[#E2DED5] bg-white">
            <div className="flex items-center justify-between border-b border-[#E2DED5] px-6 py-4">
              <h2 className="font-editorial text-xl font-semibold text-[#172B36]">
                Recent Enquiries
              </h2>
              <Link
                href="/admin/enquiries"
                className="text-xs font-semibold text-[#0D506E] hover:underline"
              >
                View All &rarr;
              </Link>
            </div>

            {data.recentEnquiries.length === 0 ? (
              <div className="p-8 text-center text-sm text-[#52636D]">
                No active enquiries yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[#E2DED5] bg-[#F8F7F4] text-xs font-semibold uppercase tracking-wider text-[#52636D]">
                    <tr>
                      <th className="px-5 py-3">Reference</th>
                      <th className="px-5 py-3">Customer / Company</th>
                      <th className="px-5 py-3">Service</th>
                      <th className="px-5 py-3">Status</th>
                      <th className="px-5 py-3">Received (IST)</th>
                      <th className="px-5 py-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2DED5]">
                    {data.recentEnquiries.map((item) => (
                      <tr key={item.id} className="hover:bg-[#F8F7F4]/60">
                        <td className="px-5 py-3.5 font-mono text-xs font-semibold text-[#082B3D]">
                          {item.referenceNumber}
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="font-medium text-[#172B36]">{item.fullName}</div>
                          {item.corporateDetails && (
                            <div className="text-xs text-[#52636D]">
                              {item.corporateDetails.companyName}
                            </div>
                          )}
                        </td>
                        <td className="px-5 py-3.5 text-xs text-[#52636D]">
                          {SERVICE_META[item.serviceType].label}
                        </td>
                        <td className="px-5 py-3.5">
                          <StatusBadge status={item.status} />
                        </td>
                        <td className="px-5 py-3.5 text-xs text-[#52636D]">
                          {formatISTDateTime(item.createdAt)}
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <Link
                            href={`/admin/enquiries/${item.id}`}
                            className="text-xs font-semibold text-[#0D506E] hover:underline"
                          >
                            Open
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </AdminShell>
  );
}
