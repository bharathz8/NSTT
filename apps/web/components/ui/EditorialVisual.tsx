"use client";

import React, { useState } from "react";
import Image from "next/image";

interface EditorialVisualProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  className?: string;
  priority?: boolean;
}

export function EditorialVisual({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  className = "",
  priority = false,
}: EditorialVisualProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-end overflow-hidden bg-[#082B3D] p-8 text-white ${className}`}
        style={{
          backgroundImage:
            "radial-gradient(circle at 75% 25%, rgba(201,166,107,0.22), transparent 55%), linear-gradient(145deg, #082B3D 0%, #0D506E 65%, #082B3D 100%)",
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "repeating-linear-gradient(120deg, transparent, transparent 28px, rgba(201,166,107,0.35) 28px, rgba(201,166,107,0.35) 29px)",
          }}
        />
        <div className="relative z-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9A66B]">
            NS Tours and Travels
          </p>
          <p className="font-editorial mt-2 text-2xl font-semibold text-white">{fallbackTitle}</p>
          {fallbackSubtitle && (
            <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-white/75">
              {fallbackSubtitle}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      unoptimized
      priority={priority}
      sizes="(max-width: 768px) 100vw, 50vw"
      className={`object-cover ${className}`}
      onError={() => setFailed(true)}
    />
  );
}
