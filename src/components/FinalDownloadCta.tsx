"use client";

import React from "react";
import { QrCode, ShieldCheck } from "lucide-react";
import { StoreBadges } from "./StoreBadges";
import { useDownloadModal } from "./DownloadModalContext";
import { QrCodeSvg } from "./QrCodeSvg";

interface FinalDownloadCtaProps {
  title?: string;
  subtitle?: string;
}

export function FinalDownloadCta({
  title = "Ready to meet real, verified people?",
  subtitle = "Download Crushzo on iOS or Android, verify your profile in under 2 minutes, and start matching with 18+ verified singles near you.",
}: FinalDownloadCtaProps) {
  const { openModal } = useDownloadModal();

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[36px] bg-gradient-to-br from-[#017373] via-[#017373] to-[#0D524E] p-8 sm:p-14 text-white shadow-2xl overflow-hidden relative">
        <div
          className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/15 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-bold text-[#D6FAFD]">
              <ShieldCheck className="h-4 w-4" />
              18+ KYC-Verified Community
            </span>
            <h2 className="font-display text-3xl sm:text-5xl leading-tight text-white">
              {title}
            </h2>
            <p className="max-w-2xl text-base sm:text-lg text-cyan-100 leading-relaxed">
              {subtitle}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <StoreBadges variant="light" showQrTrigger={false} />
              <button
                type="button"
                onClick={openModal}
                className="inline-flex items-center gap-2 rounded-full bg-white text-[#017373] font-bold px-6 py-3.5 text-sm shadow-lg hover:bg-[#E8FCFD] transition-colors cursor-pointer"
              >
                <QrCode className="h-4 w-4" />
                Get App via QR
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="rounded-3xl bg-white/15 backdrop-blur-md border border-white/25 p-5 text-center space-y-3">
              <QrCodeSvg size={150} className="mx-auto shadow-lg" />
              <p className="text-xs font-medium text-[#D6FAFD]">
                Scan to download on iOS &amp; Android
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
