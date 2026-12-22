import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
}

export function BrandLogo({ variant = "dark", size = "md" }: BrandLogoProps) {
  const logoDimensions = {
    sm: { width: 140, height: 48, className: "h-10 w-auto" },
    md: { width: 180, height: 64, className: "h-12 sm:h-14 w-auto" },
    lg: { width: 210, height: 74, className: "h-16 w-auto" },
  };

  const dims = logoDimensions[size];

  if (variant === "light") {
    return (
      <span className="inline-flex items-center rounded-2xl bg-white px-3.5 py-1.5 shadow-sm select-none">
        <Image
          src="/crushzo-logo-teal.png"
          alt="CrushZo"
          width={dims.width}
          height={dims.height}
          className={`${dims.className} object-contain`}
          unoptimized
          priority
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center select-none">
      <Image
        src="/crushzo-logo-teal.png"
        alt="CrushZo"
        width={dims.width}
        height={dims.height}
        className={`${dims.className} object-contain`}
        unoptimized
        priority
      />
    </span>
  );
}
