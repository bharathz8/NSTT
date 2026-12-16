import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  className?: string;
  variant?: "light" | "dark";
  priority?: boolean;
}

export function BrandLogo({
  className = "h-10 w-auto",
  variant = "dark",
  priority = false,
}: BrandLogoProps) {
  const src = variant === "light" ? "/brand/logo-light.png" : "/brand/logo-dark.png";

  return (
    <Image
      src={src}
      alt="NS Tours and Travels"
      width={850}
      height={265}
      unoptimized
      priority={priority}
      className={`${className} object-contain`}
    />
  );
}
