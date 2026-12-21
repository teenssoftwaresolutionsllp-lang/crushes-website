"use client";

import React from "react";
import { useDownloadModal } from "./DownloadModalContext";

interface DownloadTriggerButtonProps {
  children: React.ReactNode;
  className?: string;
}

export function DownloadTriggerButton({
  children,
  className = "cta-pink inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm cursor-pointer",
}: DownloadTriggerButtonProps) {
  const { openModal } = useDownloadModal();

  return (
    <button type="button" onClick={openModal} className={className}>
      {children}
    </button>
  );
}
