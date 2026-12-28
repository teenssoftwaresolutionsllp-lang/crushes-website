"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Printer, Calendar, ChevronRight, Mail } from "lucide-react";

export interface TocItem {
  id: string;
  title: string;
}

interface LegalPageLayoutProps {
  title: string;
  subtitle: string;
  lastUpdated: string;
  badgeText?: string;
  contactEmail: string;
  toc: TocItem[];
  children: React.ReactNode;
}

const OTHER_LEGAL_PAGES = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-of-use" },
  { label: "Safety guidelines", href: "/safety-guidelines" },
  { label: "Hiring Scam Public Notice", href: "/hiring-scam-notice" },
  { label: "Child Safety", href: "/child-safety" },
  { label: "Report Vulnerability", href: "/report-vulnerability" },
  { label: "Account Logout, Deactivation & Deletion Policy", href: "/account-deletion-policy" },
];

export function LegalPageLayout({
  title,
  subtitle,
  lastUpdated,
  badgeText = "Legal & Compliance",
  contactEmail,
  toc,
  children,
}: LegalPageLayoutProps) {
  return (
    <div className="bg-[#F2FDFE] min-h-screen print:bg-white print:min-h-0">
      {/* Screen Header Banner */}
      <section className="bg-white border-b border-[#B8F2F6] no-print">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <nav
            className="flex items-center gap-1.5 text-xs font-medium text-[#416666] mb-4"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-[#017373] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span>Legal</span>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-[#082F2F] font-semibold">{title}</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <span className="inline-flex items-center rounded-full bg-[#E8FCFD] border border-[#A7E3D4] px-3 py-1 text-xs font-bold text-[#017373] mb-3">
                {badgeText}
              </span>
              <h1 className="font-display text-3xl sm:text-5xl text-[#082F2F] tracking-tight">
                {title}
              </h1>
              <p className="mt-3 text-base sm:text-lg text-[#416666] leading-relaxed">
                {subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2FDFE] border border-[#B8F2F6] px-3.5 py-2 text-xs font-medium text-[#416666]">
                <Calendar className="h-3.5 w-3.5 text-[#017373]" />
                Last Updated: {lastUpdated}
              </span>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#B8F2F6] px-4 py-2 text-xs font-semibold text-[#082F2F] hover:border-[#017373] hover:text-[#017373] transition-colors cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" />
                Print / Save PDF
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky TOC (Wrapped in print table for clean repeating margins without browser stamps) */}
      <div className="print-page-table mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 print:p-0 print:max-w-none">
        {/* Repeating Top Margin in Print */}
        <div className="hidden print-page-header-space">
          <div className="h-[16mm]" />
        </div>

        {/* Repeating Bottom Margin in Print */}
        <div className="hidden print-page-footer-space">
          <div className="h-[16mm]" />
        </div>

        <div className="print-page-body">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 print:block print:px-[18mm]">
            {/* Formal Letterhead (Print / PDF Only) */}
            <div className="hidden print-only mb-6 pb-5 border-b-2 border-[#017373]">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <Image
                    src="/crushzo-logo-teal.png"
                    alt="CrushZo"
                    width={150}
                    height={52}
                    className="h-10 w-auto object-contain mb-3"
                    unoptimized
                  />
                  <p className="text-[9pt] font-bold uppercase tracking-widest text-[#017373]">
                    {badgeText}
                  </p>
                  <h1 className="font-display text-2xl text-[#0f172a] mt-1">{title}</h1>
                  <p className="text-[10pt] text-[#475569] mt-1">{subtitle}</p>
                </div>
                <div className="text-right text-[9pt] text-[#475569] shrink-0 space-y-1">
                  <div className="font-semibold text-[#0f172a]">CrushZo Official Policy</div>
                  <div>Last Updated: {lastUpdated}</div>
                  <div>Contact: {contactEmail}</div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 xl:col-span-3 no-print">
              <div className="lg:sticky lg:top-24 space-y-6">
                <div className="rounded-2xl bg-white border border-[#B8F2F6] p-5 shadow-sm">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#017373] mb-3">
                    On This Page
                  </h2>
                  <nav aria-label="Table of contents">
                    <ul className="space-y-2 text-sm">
                      {toc.map((item) => (
                        <li key={item.id}>
                          <a
                            href={`#${item.id}`}
                            className="block rounded-lg px-2.5 py-1.5 text-[#416666] hover:bg-[#E8FCFD] hover:text-[#017373] transition-colors"
                          >
                            {item.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>

                <div className="rounded-2xl bg-[#E8FCFD]/80 border border-[#A7E3D4] p-5">
                  <h3 className="text-sm font-bold text-[#082F2F] flex items-center gap-2">
                    <Mail className="h-4 w-4 text-[#017373]" />
                    Direct Contact
                  </h3>
                  <p className="mt-1.5 text-xs text-[#416666] leading-relaxed">
                    Questions or reports related to this policy can be sent directly to:
                  </p>
                  <a
                    href={`mailto:${contactEmail.trim()}`}
                    className="mt-2 inline-block text-sm font-bold text-[#017373] hover:underline break-all"
                  >
                    {contactEmail.trim()}
                  </a>
                </div>

                <div className="hidden lg:block rounded-2xl bg-white border border-[#B8F2F6] p-5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#416666] mb-3">
                    Other Legal Policies
                  </h3>
                  <ul className="space-y-2 text-xs font-medium">
                    {OTHER_LEGAL_PAGES.map((page) => (
                      <li key={page.href}>
                        <Link
                          href={page.href}
                          className="text-[#082F2F] hover:text-[#017373] transition-colors"
                        >
                          {page.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>

            {/* Document Body */}
            <article className="lg:col-span-8 xl:col-span-9">
              <div className="print-document rounded-3xl bg-white border border-[#B8F2F6] p-6 sm:p-10 shadow-sm space-y-8 text-[#082F2F] leading-relaxed [&_h2]:font-display [&_h2]:text-2xl [&_h2]:sm:text-3xl [&_h2]:text-[#082F2F] [&_h2]:scroll-mt-28 [&_h2]:pt-2 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-[#017373] [&_p]:text-[#0E4A4A] [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_ul]:text-[#0E4A4A] [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-2 [&_ol]:text-[#0E4A4A]">
                {children}
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}
