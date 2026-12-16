"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { MessageCircle, Phone, Search } from "lucide-react";
import {
  formatISTDateTime,
  LEAD_STATUS_META,
  LEAD_STATUSES,
  resolvePhoneAction,
  resolveWhatsAppAction,
  SERVICE_META,
  SERVICE_TYPES,
  type LeadStatus,
  type ServiceType,
} from "@ns-tours/shared";
import { AdminShell } from "@/components/admin/AdminShell";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { businessConfig } from "@/config/business";
import { adminFetch } from "@/lib/admin-api";

interface EnquiryListItem {
  id: string;
  referenceNumber: string;
  enquiryType: "GENERAL" | "CORPORATE";
  fullName: string;
  phone: string;
  email: string | null;
  serviceType: ServiceType;
  status: LeadStatus;
  createdAt: string;
  archivedAt: string | null;
  corporateDetails: { companyName: string } | null;
  _count: { followUpNotes: number };
}

interface EnquiriesListResponse {
  items: EnquiryListItem[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

function EnquiriesListContent() {
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [serviceType, setServiceType] = useState<string>(searchParams.get("service") || "");
  const [status, setStatus] = useState<string>(searchParams.get("status") || "");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [sort, setSort] = useState<"newest" | "oldest">("newest");
  const [archived, setArchived] = useState<"active" | "archived" | "all">("active");
  const [demoNotice, setDemoNotice] = useState<string | null>(null);

  const queryParams = new URLSearchParams({
    page: String(page),
    pageSize: "15",
    sort,
    archived,
  });
  if (search.trim()) queryParams.set("search", search.trim());
  if (serviceType) queryParams.set("serviceType", serviceType);
  if (status) queryParams.set("status", status);
  if (dateFrom) queryParams.set("dateFrom", dateFrom);
  if (dateTo) queryParams.set("dateTo", dateTo);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["admin-enquiries", queryParams.toString()],
    queryFn: () => adminFetch<EnquiriesListResponse>(`/api/v1/admin/enquiries?${queryParams.toString()}`),
  });

  const archiveMutation = useMutation({
    mutationFn: ({ id, action }: { id: string; action: "archive" | "restore" }) =>
      adminFetch(`/api/v1/admin/enquiries/${id}/${action}`, { method: "PATCH" }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["admin-enquiries"] });
      void queryClient.invalidateQueries({ queryKey: ["admin-dashboard-summary"] });
    },
  });

  const handleQuickCall = (phone: string) => {
    const action = resolvePhoneAction({ phoneNumber: phone, demoMode: businessConfig.demoMode });
    if (action.allowed && action.href) {
      window.location.href = action.href;
      return;
    }
    setDemoNotice(`Demo mode active — Quick Call intercepted for ${phone}.`);
  };

  const handleQuickWhatsApp = (item: EnquiryListItem) => {
    const action = resolveWhatsAppAction({
      whatsappNumber: item.phone,
      businessName: businessConfig.name,
      demoMode: businessConfig.demoMode,
      serviceType: item.serviceType,
      customMessage: `Hello ${item.fullName}, regarding your ${SERVICE_META[item.serviceType].label} enquiry (${item.referenceNumber}) with ${businessConfig.name}...`,
    });
    if (action.allowed && action.href) {
      window.open(action.href, "_blank", "noopener,noreferrer");
      return;
    }
    setDemoNotice(
      `Demo mode active — Quick WhatsApp intercepted for ${item.phone}. Message: "${action.message}"`,
    );
  };

  return (
    <AdminShell>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-editorial text-2xl font-semibold text-[#172B36] sm:text-3xl">
            Enquiries
          </h1>
          <p className="mt-1 text-sm text-[#52636D]">
            Search, filter and follow up on customer and corporate travel leads.
          </p>
        </div>
      </div>

      {demoNotice && (
        <div className="mt-4 flex items-center justify-between rounded-md border border-[#C9A66B] bg-[#C9A66B]/15 px-4 py-2.5 text-xs text-[#082B3D]">
          <span>{demoNotice}</span>
          <button
            type="button"
            onClick={() => setDemoNotice(null)}
            className="font-semibold underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Filters */}
      <div className="mt-6 grid gap-3 rounded-lg border border-[#E2DED5] bg-white p-4 sm:grid-cols-2 lg:grid-cols-6">
        <div className="relative lg:col-span-2">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#52636D]" />
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search name, phone, email, company, ref..."
            className="w-full rounded-md border border-[#E2DED5] bg-[#F8F7F4] py-2 pl-9 pr-3 text-sm focus:border-[#0D506E] focus:bg-white focus:outline-none"
          />
        </div>

        <select
          value={serviceType}
          onChange={(e) => {
            setServiceType(e.target.value);
            setPage(1);
          }}
          aria-label="Filter by service"
          className="rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3 py-2 text-sm focus:border-[#0D506E] focus:outline-none"
        >
          <option value="">All Services</option>
          {SERVICE_TYPES.map((t) => (
            <option key={t} value={t}>
              {SERVICE_META[t].label}
            </option>
          ))}
        </select>

        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
          aria-label="Filter by status"
          className="rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3 py-2 text-sm focus:border-[#0D506E] focus:outline-none"
        >
          <option value="">All Statuses</option>
          {LEAD_STATUSES.map((s) => (
            <option key={s} value={s}>
              {LEAD_STATUS_META[s].label}
            </option>
          ))}
        </select>

        <select
          value={archived}
          onChange={(e) => {
            setArchived(e.target.value as "active" | "archived" | "all");
            setPage(1);
          }}
          aria-label="Archive filter"
          className="rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3 py-2 text-sm focus:border-[#0D506E] focus:outline-none"
        >
          <option value="active">Active Leads</option>
          <option value="archived">Archived</option>
          <option value="all">All (incl. Archived)</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as "newest" | "oldest")}
          aria-label="Sort order"
          className="rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3 py-2 text-sm focus:border-[#0D506E] focus:outline-none"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>

        <div className="flex items-center gap-2 lg:col-span-3">
          <label className="text-xs text-[#52636D]">From:</label>
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => {
              setDateFrom(e.target.value);
              setPage(1);
            }}
            className="rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-2.5 py-1.5 text-xs"
          />
          <label className="text-xs text-[#52636D]">To:</label>
          <input
            type="date"
            value={dateTo}
            onChange={(e) => {
              setDateTo(e.target.value);
              setPage(1);
            }}
            className="rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-2.5 py-1.5 text-xs"
          />
        </div>
      </div>

      {/* Table */}
      <div className="mt-6 rounded-lg border border-[#E2DED5] bg-white">
        {isLoading && <div className="p-8 text-sm text-[#52636D]">Loading enquiries...</div>}
        {isError && (
          <div className="p-8 text-sm text-red-700">Failed to load enquiries.</div>
        )}

        {data && data.items.length === 0 && (
          <div className="p-10 text-center text-sm text-[#52636D]">
            No enquiries match the selected filters.
          </div>
        )}

        {data && data.items.length > 0 && (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#E2DED5] bg-[#F8F7F4] text-xs font-semibold uppercase tracking-wider text-[#52636D]">
                  <tr>
                    <th className="px-4 py-3">Reference</th>
                    <th className="px-4 py-3">Contact</th>
                    <th className="px-4 py-3">Service</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Notes</th>
                    <th className="px-4 py-3">Created (IST)</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2DED5]">
                  {data.items.map((item) => (
                    <tr key={item.id} className="hover:bg-[#F8F7F4]/60">
                      <td className="px-4 py-3.5 font-mono text-xs font-semibold text-[#082B3D]">
                        <Link href={`/admin/enquiries/${item.id}`} className="hover:underline">
                          {item.referenceNumber}
                        </Link>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="font-medium text-[#172B36]">{item.fullName}</div>
                        <div className="text-xs text-[#52636D]">{item.phone}</div>
                        {item.corporateDetails && (
                          <div className="text-xs font-medium text-[#0D506E]">
                            {item.corporateDetails.companyName}
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-[#52636D]">
                        {SERVICE_META[item.serviceType].label}
                      </td>
                      <td className="px-4 py-3.5">
                        <StatusBadge status={item.status} />
                      </td>
                      <td className="px-4 py-3.5 text-xs text-[#52636D]">
                        {item._count.followUpNotes}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-[#52636D]">
                        {formatISTDateTime(item.createdAt)}
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => handleQuickCall(item.phone)}
                            title="Quick Call"
                            className="rounded border border-[#E2DED5] p-1.5 text-[#0D506E] hover:bg-[#F8F7F4]"
                          >
                            <Phone className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleQuickWhatsApp(item)}
                            title="Quick WhatsApp"
                            className="rounded border border-[#E2DED5] p-1.5 text-[#0D506E] hover:bg-[#F8F7F4]"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              archiveMutation.mutate({
                                id: item.id,
                                action: item.archivedAt ? "restore" : "archive",
                              })
                            }
                            className="rounded border border-[#E2DED5] px-2 py-1 text-xs font-medium text-[#52636D] hover:bg-[#F8F7F4]"
                          >
                            {item.archivedAt ? "Restore" : "Archive"}
                          </button>
                          <Link
                            href={`/admin/enquiries/${item.id}`}
                            className="rounded bg-[#082B3D] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#0D506E]"
                          >
                            View
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between border-t border-[#E2DED5] px-4 py-3 text-xs text-[#52636D]">
              <span>
                Showing page {data.pagination.page} of {data.pagination.totalPages} (
                {data.pagination.total} total)
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="rounded border border-[#E2DED5] px-3 py-1 disabled:opacity-50"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={page >= data.pagination.totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  className="rounded border border-[#E2DED5] px-3 py-1 disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </AdminShell>
  );
}

export default function AdminEnquiriesPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-[#52636D]">Loading...</div>}>
      <EnquiriesListContent />
    </Suspense>
  );
}
