"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ExternalLink, Inbox, LayoutDashboard, LogOut } from "lucide-react";
import { adminFetch } from "@/lib/admin-api";
import { BrandLogo } from "../layout/BrandLogo";

interface AdminMeResponse {
  admin: {
    id: string;
    email: string;
    displayName: string;
  };
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["admin-me"],
    queryFn: () => adminFetch<AdminMeResponse>("/api/v1/admin/auth/me"),
    retry: false,
  });

  useEffect(() => {
    if (isError) {
      router.replace("/admin/login");
    }
  }, [isError, router]);

  const handleLogout = async () => {
    try {
      await adminFetch("/api/v1/admin/auth/logout", { method: "POST" });
    } finally {
      queryClient.clear();
      router.replace("/admin/login");
    }
  };

  if (isLoading || !data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8F7F4]">
        <p className="text-sm font-medium text-[#52636D]">Verifying administrator session...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#F8F7F4] text-[#172B36]">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-[#E2DED5] bg-[#082B3D] text-white md:flex">
        <div className="border-b border-white/10 px-5 py-5">
          <Link href="/admin" className="inline-block">
            <BrandLogo variant="light" className="h-9 w-auto" />
          </Link>
          <p className="mt-2 text-[11px] uppercase tracking-widest text-[#C9A66B]">
            Lead Management
          </p>
        </div>

        <nav className="flex-1 space-y-1 p-4" aria-label="Admin Navigation">
          <Link
            href="/admin"
            className={`flex items-center gap-2.5 rounded-md px-3.5 py-2.5 text-sm font-medium transition ${
              pathname === "/admin"
                ? "bg-[#0D506E] text-white"
                : "text-white/75 hover:bg-white/5 hover:text-white"
            }`}
          >
            <LayoutDashboard className="h-4 w-4 text-[#C9A66B]" />
            <span>Overview</span>
          </Link>
          <Link
            href="/admin/enquiries"
            className={`flex items-center gap-2.5 rounded-md px-3.5 py-2.5 text-sm font-medium transition ${
              pathname.startsWith("/admin/enquiries")
                ? "bg-[#0D506E] text-white"
                : "text-white/75 hover:bg-white/5 hover:text-white"
            }`}
          >
            <Inbox className="h-4 w-4 text-[#C9A66B]" />
            <span>Enquiries</span>
          </Link>
        </nav>

        <div className="border-t border-white/10 p-4 text-xs">
          <p className="font-semibold text-white">{data.admin.displayName}</p>
          <p className="truncate text-white/60">{data.admin.email}</p>

          <div className="mt-4 flex flex-col gap-2">
            <Link
              href="/"
              className="flex items-center gap-2 rounded-md border border-white/15 px-3 py-2 text-white/80 hover:bg-white/5 hover:text-white"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Public Website</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-md border border-white/15 px-3 py-2 text-left text-white/80 hover:bg-white/5 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5 text-[#C9A66B]" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Mobile top bar */}
        <header className="flex items-center justify-between border-b border-[#E2DED5] bg-white px-4 py-3 md:hidden">
          <div className="flex items-center gap-4">
            <Link href="/admin" className="text-sm font-semibold text-[#082B3D]">
              Overview
            </Link>
            <Link href="/admin/enquiries" className="text-sm font-semibold text-[#0D506E]">
              Enquiries
            </Link>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded border border-[#E2DED5] px-3 py-1.5 text-xs font-semibold text-[#172B36]"
          >
            Sign Out
          </button>
        </header>

        <main className="flex-1 p-5 md:p-8">{children}</main>
      </div>
    </div>
  );
}
