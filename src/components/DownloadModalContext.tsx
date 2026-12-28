"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { X, ShieldCheck, Smartphone, CheckCircle2, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { QrCodeSvg } from "./QrCodeSvg";
import { BrandLogo } from "./BrandLogo";

interface DownloadModalContextValue {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const DownloadModalContext = createContext<DownloadModalContextValue>({
  isOpen: false,
  openModal: () => {},
  closeModal: () => {},
});

export function useDownloadModal() {
  return useContext(DownloadModalContext);
}

export function DownloadModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = useCallback(() => setIsOpen(true), []);
  const closeModal = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeModal]);

  return (
    <DownloadModalContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#013B3B]/60 backdrop-blur-sm animate-fade-up"
          role="dialog"
          aria-modal="true"
          aria-labelledby="download-modal-title"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-lg rounded-3xl bg-white border border-[#B8F2F6] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-br from-[#E8FCFD] via-[#D6FAFD]/60 to-white px-6 pt-6 pb-5 border-b border-[#B8F2F6]">
              <div className="flex items-center justify-between">
                <BrandLogo size="sm" />
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close download modal"
                  className="rounded-full p-2 text-[#416666] hover:bg-white hover:text-[#082F2F] transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <h2
                id="download-modal-title"
                className="mt-4 font-display text-2xl sm:text-3xl text-[#082F2F]"
              >
                Get the Crushzo Mobile App
              </h2>
              <p className="mt-1.5 text-sm text-[#416666]">
                Crushzo is exclusively available on iOS and Android for 18+ KYC-verified members.
              </p>
            </div>

            <div className="p-6 space-y-6">
              <div className="flex flex-col sm:flex-row items-center gap-6 rounded-2xl bg-[#F2FDFE] border border-[#B8F2F6] p-5">
                <div className="shrink-0 rounded-2xl border border-[#D6FAFD] bg-white p-2 shadow-sm">
                  <QrCodeSvg size={140} />
                </div>
                <div className="text-center sm:text-left space-y-2">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E8FCFD] px-3 py-1 text-xs font-semibold text-[#017373]">
                    <Smartphone className="h-3.5 w-3.5" />
                    Scan with Phone Camera
                  </div>
                  <p className="text-sm font-medium text-[#082F2F]">
                    Point your iPhone or Android camera to install Crushzo directly.
                  </p>
                  <p className="text-xs text-[#416666]">
                    Requires iOS 15.0+ or Android 9.0+ with active +91 mobile number for OTP login.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="https://apps.apple.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl bg-[#082F2F] px-4 py-3.5 text-white hover:bg-[#163D3B] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3z" />
                    </svg>
                    <div className="text-left">
                      <div className="text-[10px] uppercase tracking-wider text-cyan-200">
                        Download on the
                      </div>
                      <div className="text-sm font-bold leading-tight">App Store</div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-cyan-300" />
                </a>

                <a
                  href="https://play.google.com/store/apps/details?id=com.crushzo.app&hl=en_IN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl bg-[#017373] px-4 py-3.5 text-white hover:bg-[#155749] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M3.609 1.814L13.792 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.34V3.154c0-.517.224-.998.609-1.34zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
                    </svg>
                    <div className="text-left">
                      <div className="text-[10px] uppercase tracking-wider text-cyan-100">
                        Get it on
                      </div>
                      <div className="text-sm font-bold leading-tight">Google Play</div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-cyan-100" />
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#B8F2F6] text-xs text-[#416666]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#017373]">
                  <ShieldCheck className="h-4 w-4" />
                  18+ KYC Verified Only
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#017373]" />
                  Free to join
                </span>
                <Link
                  href="/download"
                  onClick={closeModal}
                  className="font-semibold text-[#017373] hover:underline"
                >
                  Full download guide →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </DownloadModalContext.Provider>
  );
}
