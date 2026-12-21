"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, Download } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useDownloadModal } from "./DownloadModalContext";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Safety & Trust", href: "/#safety" },
  { label: "Subscriptions", href: "/gold" },
  { label: "Support", href: "/support" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openModal } = useDownloadModal();

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-[#FCE7F3]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16 sm:h-20">
        <Link
          href="/"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FE3562] rounded-lg"
          aria-label="Crushzo Home"
        >
          <BrandLogo size="md" />
        </Link>

        <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#1E1522] hover:text-[#FE3562] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={openModal}
            className="cta-pink hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm cursor-pointer"
          >
            <Download className="h-4 w-4" />
            Download App
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center rounded-xl p-2 text-[#1E1522] hover:bg-[#FFF0F5] border border-[#FCE7F3]"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#FCE7F3] bg-white px-4 py-4 space-y-3 shadow-lg">
          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base font-medium text-[#1E1522] hover:bg-[#FFF0F5] hover:text-[#FE3562] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openModal();
            }}
            className="cta-pink w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm cursor-pointer"
          >
            <Download className="h-4 w-4" />
            Download App
          </button>
        </div>
      )}
    </header>
  );
}
