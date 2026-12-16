"use client";

import React from "react";
import Link from "next/link";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 py-24 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A66B]">
        Something Went Wrong
      </p>
      <h1 className="font-editorial mt-3 text-3xl font-semibold text-[#172B36]">
        We Encountered an Unexpected Issue
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#52636D]">
        Please try refreshing the page or return to the homepage.
      </p>
      <div className="mt-7 flex gap-4">
        <button
          type="button"
          onClick={reset}
          className="rounded-md bg-[#082B3D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0D506E]"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="rounded-md border border-[#E2DED5] bg-white px-5 py-2.5 text-sm font-semibold text-[#172B36]"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
