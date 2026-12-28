"use client";

import React from "react";
import { QrCode } from "lucide-react";
import { useDownloadModal } from "./DownloadModalContext";

interface StoreBadgesProps {
  showQrTrigger?: boolean;
  variant?: "dark" | "light";
  className?: string;
}

export function StoreBadges({
  showQrTrigger = true,
  variant = "dark",
  className = "",
}: StoreBadgesProps) {
  const { openModal } = useDownloadModal();

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <a
        href="https://apps.apple.com"
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-3 rounded-full px-5 py-3 text-left transition-all hover:-translate-y-0.5 ${
          variant === "light"
            ? "bg-white text-[#082F2F] shadow-md hover:bg-[#F2FDFE]"
            : "bg-[#082F2F] text-white shadow-md hover:bg-[#163D3B]"
        }`}
      >
        <svg className="h-5 w-5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3z" />
        </svg>
        <div>
          <div className="text-[10px] uppercase tracking-wider opacity-75 leading-none">
            Download on
          </div>
          <div className="text-sm font-bold leading-tight">App Store</div>
        </div>
      </a>

      <a
        href="https://play.google.com/store/apps/details?id=com.crushzo.app&hl=en_IN"
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-3 rounded-full px-5 py-3 text-left transition-all hover:-translate-y-0.5 ${
          variant === "light"
            ? "bg-white/15 text-white border border-white/30 hover:bg-white/25"
            : "bg-white text-[#017373] border border-[#A7E3D4] shadow-sm hover:bg-[#E8FCFD]"
        }`}
      >
        <svg className="h-5 w-5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3.609 1.814L13.792 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.34V3.154c0-.517.224-.998.609-1.34zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
        </svg>
        <div>
          <div className="text-[10px] uppercase tracking-wider opacity-80 leading-none">
            Get it on
          </div>
          <div className="text-sm font-bold leading-tight">Google Play</div>
        </div>
      </a>

      {showQrTrigger && (
        <button
          type="button"
          onClick={openModal}
          className="cta-pink inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm cursor-pointer"
        >
          <QrCode className="h-4 w-4" />
          Scan QR Code
        </button>
      )}
    </div>
  );
}
