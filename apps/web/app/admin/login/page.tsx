"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, Loader2, Lock } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { adminFetch } from "@/lib/admin-api";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await adminFetch("/api/v1/admin/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      router.replace("/admin");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#082B3D] px-4 py-12">
      <div className="w-full max-w-md rounded-lg border border-[#E2DED5] bg-white p-8 shadow-2xl">
        <div className="flex flex-col items-center text-center">
          <BrandLogo variant="dark" className="h-11 w-auto" />
          <h1 className="font-editorial mt-5 text-2xl font-semibold text-[#172B36]">
            Administrator Sign In
          </h1>
          <p className="mt-1.5 text-xs text-[#52636D]">
            Authorized NS Tours and Travels staff only.
          </p>
        </div>

        {error && (
          <div
            className="mt-5 flex items-start gap-2 rounded-md border border-red-200 bg-red-50 p-3 text-xs text-red-800"
            role="alert"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-xs font-semibold text-[#172B36]">
              Email Address
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#172B36] focus:border-[#0D506E] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-xs font-semibold text-[#172B36]">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-[#E2DED5] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#172B36] focus:border-[#0D506E] focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-[#082B3D] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0D506E] disabled:opacity-60"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4 text-[#C9A66B]" />}
            <span>{loading ? "Signing In..." : "Sign In"}</span>
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link href="/" className="text-xs font-medium text-[#0D506E] hover:underline">
            &larr; Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
