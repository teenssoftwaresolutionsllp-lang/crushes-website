import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
}

export function BrandLogo({ variant = "dark", size = "md" }: BrandLogoProps) {
  const iconSizes = {
    sm: "h-8 w-8",
    md: "h-9 w-9",
    lg: "h-11 w-11",
  };

  const textSizes = {
    sm: "text-xl",
    md: "text-2xl",
    lg: "text-3xl",
  };

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={iconSizes[size]}
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="crushzo-green-bg"
            x1="0"
            y1="0"
            x2="40"
            y2="40"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#017373" />
            <stop offset="100%" stopColor="#00E4E8" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="12" fill="url(#crushzo-green-bg)" />
        <path
          d="M20 30.2C20 30.2 10.5 24.3 10.5 16.9C10.5 13.7 13 11.2 16 11.2C17.8 11.2 19.3 12.1 20 13.4C20.7 12.1 22.2 11.2 24 11.2C27 11.2 29.5 13.7 29.5 16.9C29.5 24.3 20 30.2 20 30.2Z"
          fill="#FFFFFF"
        />
        <circle cx="28.5" cy="11.5" r="4" fill="#E8FCFD" stroke="#FFFFFF" strokeWidth="1.5" />
      </svg>
      <span
        className={`font-display tracking-tight font-normal ${textSizes[size]} ${
          variant === "light" ? "text-white" : "text-[#082F2F]"
        }`}
      >
        Crush<span className={variant === "light" ? "text-[#00F5FF]" : "text-[#017373]"}>zo</span>
      </span>
    </span>
  );
}
