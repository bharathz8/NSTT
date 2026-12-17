"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Archive,
  ArrowLeft,
  MessageCircle,
  Phone,
  RotateCcw,
  Trash2,
} from "lucide-react";
import {
  formatISTDate,
  formatISTDateTime,
  LEAD_STATUS_META,
  LEAD_STATUSES,
  resolvePhoneAction,
  resolveWhatsAppAction,
  SERVICE_META,
  VEHICLE_META,
  type LeadStatus,
  type ServiceType,
  type VehicleCategory,
} from "@ns-tours/shared";
import { AdminShell } from "@/components/admin/AdminShell";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { businessConfig } from "@/config/business";
import { adminFetch } from "@/lib/admin-api";

interface EnquiryDetail {
  id: string;
  referenceNumber: string;
  enquiryType: "GENERAL" | "CORPORATE";
  fullName: string;
  phone: string;
  email: string | null;
  serviceType: ServiceType;
  travelDate: string | null;
  pickupLocation: string | null;
  destination: string | null;
  passengerCount: number | null;
  vehicleType: VehicleCategory | null;
  message: string | null;
  status: LeadStatus;
  privacyConsentAt: string;
  privacyPolicyVersion: string;
  createdAt: string;
  archivedAt: string | null;
  corporateDetails: {
    companyName: string;
    location: string;
    vehicleCount: number | null;
    vehicleType: VehicleCategory | null;
    requiredDuration: string | null;
  } | null;
  followUpNotes: Array<{
    id: string;
    content: string;
    createdAt: string;
    adminUser: { id: string; displayName: string; email: string };
  }>;
  statusHistory: Array<{
    id: string;
    previousStatus: LeadStatus | null;
    newStatus: LeadStatus;
    createdAt: string;
    changedByUser: { id: string; displayName: string; email: string } | null;
  }>;
}

export default function AdminEnquiryDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const queryClient = useQueryClient();
  const id = params.id;

  const [noteText, setNoteText] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [demoNotice, setDemoNotice] = useState<string | null>(null);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["admin-enquiry", id],
    queryFn: () => adminFetch<{ enquiry: EnquiryDetail }>(`/api/v1/admin/enquiries/${id}`),
  });

  const statusMutation = useMutation({
    mutationFn: (status: LeadStatus) =>
      adminFetch(`/api/v1/admin/enquiries/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["admin-enquiry", id] });
      void queryClient.invalidateQueries({ queryKey: ["admin-dashboard-summary"] });
    },
  });

  const noteMutation = useMutation({
    mutationFn: (content: string) =>
      adminFetch(`/api/v1/admin/enquiries/${id}/notes`, {
        method: "POST",
        body: JSON.stringify({ content }),
      }),
    onSuccess: () => {
      setNoteText("");
      void queryClient.invalidateQueries({ queryKey: ["admin-enquiry", id] });
    },
  });

  const archiveMutation = useMutation({
    mutationFn: (action: "archive" | "restore") =>
      adminFetch(`/api/v1/admin/enquiries/${id}/${action}`, { method: "PATCH" }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["admin-enquiry", id] });
      void queryClient.invalidateQueries({ queryKey: ["admin-dashboard-summary"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => adminFetch(`/api/v1/admin/enquiries/${id}`, { method: "DELETE" }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["admin-enquiries"] });
      void queryClient.invalidateQueries({ queryKey: ["admin-dashboard-summary"] });
      router.replace("/admin/enquiries");
    },
  });

  const enquiry = data?.enquiry;

  return (
    <AdminShell>
      <div className="mb-6">
        <Link
          href="/admin/enquiries"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D506E] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Enquiries</span>
        </Link>
      </div>

      {isLoading && <div className="rounded-lg bg-white p-8 text-sm text-[#52636D]">Loading enquiry...</div>}
      {isError && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-sm text-red-800">
          Enquiry not found or unable to load.
        </div>
      )}

      {enquiry && (
        <>
          {demoNotice && (
            <div className="mb-4 flex items-center justify-between rounded-md border border-[#C9A66B] bg-[#C9A66B]/15 px-4 py-2.5 text-xs text-[#082B3D]">
              <span>{demoNotice}</span>
              <button type="button" onClick={() => setDemoNotice(null)} className="font-semibold underline">
                Dismiss
              </button>
            </div>
          )}

          {/* Header bar */}
          <div className="flex flex-col justify-between gap-4 rounded-lg border border-[#E2DED5] bg-white p-6 lg:flex-row lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-sm font-bold text-[#082B3D]">
                  {enquiry.referenceNumber}
                </span>
                <StatusBadge status={enquiry.status} />
                {enquiry.archivedAt && (
                  <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                    Archived
                  </span>
                )}
              </div>
              <h1 className="font-editorial mt-2 text-2xl font-semibold text-[#172B36]">
                {enquiry.fullName}
                {enquiry.corporateDetails ? ` — ${enquiry.corporateDetails.companyName}` : ""}
              </h1>
              <p className="mt-1 text-xs text-[#52636D]">
                Received on {formatISTDateTime(enquiry.createdAt)} IST
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  const res = resolvePhoneAction({
                    phoneNumber: enquiry.phone,
                    demoMode: businessConfig.demoMode,
                  });
                  if (res.allowed && res.href) {
                    window.location.href = res.href;
                  } else {
                    setDemoNotice(`Demo mode active — Call intercepted for ${enquiry.phone}.`);
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3.5 py-2 text-xs font-semibold text-[#172B36] hover:bg-white"
              >
                <Phone className="h-3.5 w-3.5 text-[#0D506E]" />
                <span>Call</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const res = resolveWhatsAppAction({
                    whatsappNumber: enquiry.phone,
                    businessName: businessConfig.name,
                    demoMode: businessConfig.demoMode,
                    serviceType: enquiry.serviceType,
                  });
                  if (res.allowed && res.href) {
                    window.open(res.href, "_blank", "noopener,noreferrer");
                  } else {
                    setDemoNotice(`Demo mode active — WhatsApp intercepted for ${enquiry.phone}.`);
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3.5 py-2 text-xs font-semibold text-[#172B36] hover:bg-white"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#0D506E]" />
                <span>WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  archiveMutation.mutate(enquiry.archivedAt ? "restore" : "archive")
                }
                className="inline-flex items-center gap-1.5 rounded-md border border-[#E2DED5] px-3.5 py-2 text-xs font-semibold text-[#52636D] hover:bg-[#F8F7F4]"
              >
                {enquiry.archivedAt ? (
                  <>
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Restore</span>
                  </>
                ) : (
                  <>
                    <Archive className="h-3.5 w-3.5" />
                    <span>Archive</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="inline-flex items-center gap-1.5 rounded-md border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Delete</span>
              </button>
            </div>
          </div>

          {confirmDelete && (
            <div className="mt-4 rounded-lg border border-rose-300 bg-rose-50 p-4">
              <p className="text-sm font-semibold text-rose-900">
                Confirm Enquiry Deletion
              </p>
              <p className="mt-1 text-xs text-rose-800">
                This will soft-delete enquiry {enquiry.referenceNumber} from the active dashboard.
              </p>
              <div className="mt-3 flex gap-3">
                <button
                  type="button"
                  onClick={() => deleteMutation.mutate()}
                  disabled={deleteMutation.isPending}
                  className="rounded bg-rose-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-800"
                >
                  {deleteMutation.isPending ? "Deleting..." : "Confirm Delete"}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="rounded border border-[#E2DED5] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#172B36]"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            {/* Left column: details */}
            <div className="space-y-6 lg:col-span-7">
              <div className="rounded-lg border border-[#E2DED5] bg-white p-6">
                <h2 className="font-editorial text-lg font-semibold text-[#172B36]">
                  Customer &amp; Travel Requirements
                </h2>
                <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-[#52636D]">Contact Name</dt>
                    <dd className="font-medium text-[#172B36]">{enquiry.fullName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#52636D]">Phone</dt>
                    <dd className="font-medium text-[#172B36]">{enquiry.phone}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#52636D]">Email</dt>
                    <dd className="text-[#172B36]">{enquiry.email || "—"}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#52636D]">Service Type</dt>
                    <dd className="font-medium text-[#0D506E]">
                      {SERVICE_META[enquiry.serviceType].label}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#52636D]">Travel Date</dt>
                    <dd className="text-[#172B36]">
                      {enquiry.travelDate ? formatISTDate(enquiry.travelDate) : "—"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#52636D]">Preferred Vehicle</dt>
                    <dd className="text-[#172B36]">
                      {enquiry.vehicleType ? VEHICLE_META[enquiry.vehicleType].label : "Not specified"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#52636D]">Pickup Location</dt>
                    <dd className="text-[#172B36]">{enquiry.pickupLocation || "—"}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#52636D]">{SERVICE_META[enquiry.serviceType].destinationField?.label ?? "Destination"}</dt>
                    <dd className="text-[#172B36]">{enquiry.destination || "—"}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#52636D]">Passengers</dt>
                    <dd className="text-[#172B36]">{enquiry.passengerCount ?? "—"}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#52636D]">Privacy Consent</dt>
                    <dd className="text-xs text-[#52636D]">
                      v{enquiry.privacyPolicyVersion} ({formatISTDateTime(enquiry.privacyConsentAt)})
                    </dd>
                  </div>
                </dl>

                {enquiry.message && (
                  <div className="mt-5 border-t border-[#E2DED5] pt-4">
                    <p className="text-xs text-[#52636D]">Customer Notes</p>
                    <p className="mt-1 whitespace-pre-wrap text-sm text-[#172B36]">
                      {enquiry.message}
                    </p>
                  </div>
                )}
              </div>

              {enquiry.corporateDetails && (
                <div className="rounded-lg border border-[#E2DED5] bg-white p-6">
                  <h2 className="font-editorial text-lg font-semibold text-[#172B36]">
                    Corporate Details
                  </h2>
                  <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-[#52636D]">Company Name</dt>
                      <dd className="font-medium text-[#172B36]">
                        {enquiry.corporateDetails.companyName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#52636D]">Operating Location</dt>
                      <dd className="text-[#172B36]">{enquiry.corporateDetails.location}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#52636D]">Vehicles Required</dt>
                      <dd className="text-[#172B36]">
                        {enquiry.corporateDetails.vehicleCount ?? "—"}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#52636D]">Required Duration</dt>
                      <dd className="text-[#172B36]">
                        {enquiry.corporateDetails.requiredDuration || "—"}
                      </dd>
                    </div>
                  </dl>
                </div>
              )}

              {/* Follow-up notes */}
              <div className="rounded-lg border border-[#E2DED5] bg-white p-6">
                <h2 className="font-editorial text-lg font-semibold text-[#172B36]">
                  Follow-up Notes
                </h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (noteText.trim().length >= 2) {
                      noteMutation.mutate(noteText.trim());
                    }
                  }}
                  className="mt-4"
                >
                  <textarea
                    rows={3}
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="Add a follow-up note (previous notes are preserved)..."
                    className="w-full rounded-md border border-[#E2DED5] bg-[#F8F7F4] p-3 text-sm focus:border-[#0D506E] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={noteMutation.isPending || noteText.trim().length < 2}
                    className="mt-2.5 rounded-md bg-[#082B3D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0D506E] disabled:opacity-50"
                  >
                    {noteMutation.isPending ? "Saving Note..." : "Add Follow-up Note"}
                  </button>
                </form>

                <div className="mt-6 space-y-3">
                  {enquiry.followUpNotes.length === 0 ? (
                    <p className="text-xs text-[#52636D]">No follow-up notes recorded yet.</p>
                  ) : (
                    enquiry.followUpNotes.map((note) => (
                      <div
                        key={note.id}
                        className="rounded-md border border-[#E2DED5] bg-[#F8F7F4] p-3.5 text-sm"
                      >
                        <p className="whitespace-pre-wrap text-[#172B36]">{note.content}</p>
                        <p className="mt-2 text-[11px] text-[#52636D]">
                          By {note.adminUser.displayName} &middot;{" "}
                          {formatISTDateTime(note.createdAt)} IST
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Right column: status & history */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-lg border border-[#E2DED5] bg-white p-6">
                <h2 className="font-editorial text-lg font-semibold text-[#172B36]">
                  Lead Status
                </h2>
                <p className="mt-1 text-xs text-[#52636D]">
                  Update the enquiry stage. Every change is recorded in the audit history.
                </p>

                <label htmlFor="lead-status-select" className="sr-only">
                  Lead Status
                </label>
                <select
                  id="lead-status-select"
                  value={enquiry.status}
                  disabled={statusMutation.isPending}
                  onChange={(e) => statusMutation.mutate(e.target.value as LeadStatus)}
                  className="mt-4 w-full rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3.5 py-2.5 text-sm font-semibold text-[#172B36] focus:border-[#0D506E] focus:outline-none"
                >
                  {LEAD_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {LEAD_STATUS_META[s].label}
                    </option>
                  ))}
                </select>
                <p className="mt-2 text-xs text-[#52636D]">
                  {LEAD_STATUS_META[enquiry.status].description}
                </p>
              </div>

              <div className="rounded-lg border border-[#E2DED5] bg-white p-6">
                <h2 className="font-editorial text-lg font-semibold text-[#172B36]">
                  Status History
                </h2>
                <div className="mt-4 space-y-3">
                  {enquiry.statusHistory.map((h) => (
                    <div
                      key={h.id}
                      className="border-l-2 border-[#C9A66B] pl-3 text-xs"
                    >
                      <p className="font-semibold text-[#172B36]">
                        {h.previousStatus
                          ? `${LEAD_STATUS_META[h.previousStatus].label} → ${LEAD_STATUS_META[h.newStatus].label}`
                          : `Created as ${LEAD_STATUS_META[h.newStatus].label}`}
                      </p>
                      <p className="mt-0.5 text-[#52636D]">
                        {h.changedByUser ? h.changedByUser.displayName : "System"} &middot;{" "}
                        {formatISTDateTime(h.createdAt)} IST
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </AdminShell>
  );
}
