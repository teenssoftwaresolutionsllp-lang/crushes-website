"use client";

import React from "react";
import Link from "next/link";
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
  { label: "Terms & Conditions", href: "/terms-&-Conditions" },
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
    <div className="bg-[#FFF9FB] min-h-screen">
      {/* Header Banner */}
      <section className="bg-white border-b border-[#FCE7F3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <nav
            className="flex items-center gap-1.5 text-xs font-medium text-[#6B5E6B] mb-4 no-print"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-[#FE3562] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span>Legal</span>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-[#1E1522] font-semibold">{title}</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <span className="inline-flex items-center rounded-full bg-[#FFF0F5] border border-[#A7E3D4] px-3 py-1 text-xs font-bold text-[#DB2777] mb-3">
                {badgeText}
              </span>
              <h1 className="font-display text-3xl sm:text-5xl text-[#1E1522] tracking-tight">
                {title}
              </h1>
              <p className="mt-3 text-base sm:text-lg text-[#6B5E6B] leading-relaxed">
                {subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF9FB] border border-[#FCE7F3] px-3.5 py-2 text-xs font-medium text-[#6B5E6B]">
                <Calendar className="h-3.5 w-3.5 text-[#FE3562]" />
                Last Updated: {lastUpdated}
              </span>
              <button
                type="button"
                onClick={() => window.print()}
                className="no-print inline-flex items-center gap-1.5 rounded-full bg-white border border-[#FCE7F3] px-3.5 py-2 text-xs font-semibold text-[#1E1522] hover:border-[#FE3562] hover:text-[#FE3562] transition-colors cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" />
                Print
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky TOC */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Sidebar */}
          <aside className="lg:col-span-4 xl:col-span-3 no-print">
            <div className="lg:sticky lg:top-24 space-y-6">
              <div className="rounded-2xl bg-white border border-[#FCE7F3] p-5 shadow-sm">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#DB2777] mb-3">
                  On This Page
                </h2>
                <nav aria-label="Table of contents">
                  <ul className="space-y-2 text-sm">
                    {toc.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="block rounded-lg px-2.5 py-1.5 text-[#6B5E6B] hover:bg-[#FFF0F5] hover:text-[#DB2777] transition-colors"
                        >
                          {item.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>

              <div className="rounded-2xl bg-[#FFF0F5]/80 border border-[#A7E3D4] p-5">
                <h3 className="text-sm font-bold text-[#1E1522] flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[#FE3562]" />
                  Direct Contact
                </h3>
                <p className="mt-1.5 text-xs text-[#6B5E6B] leading-relaxed">
                  Questions or reports related to this policy can be sent directly to:
                </p>
                <a
                  href={`mailto:${contactEmail}`}
                  className="mt-2 inline-block text-sm font-bold text-[#DB2777] hover:underline break-all"
                >
                  {contactEmail}
                </a>
              </div>

              <div className="hidden lg:block rounded-2xl bg-white border border-[#FCE7F3] p-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B5E6B] mb-3">
                  Other Legal Policies
                </h3>
                <ul className="space-y-2 text-xs font-medium">
                  {OTHER_LEGAL_PAGES.map((page) => (
                    <li key={page.href}>
                      <Link
                        href={page.href}
                        className="text-[#1E1522] hover:text-[#FE3562] transition-colors"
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
            <div className="rounded-3xl bg-white border border-[#FCE7F3] p-6 sm:p-10 shadow-sm space-y-8 text-[#1E1522] leading-relaxed [&_h2]:font-display [&_h2]:text-2xl [&_h2]:sm:text-3xl [&_h2]:text-[#1E1522] [&_h2]:scroll-mt-28 [&_h2]:pt-2 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-[#DB2777] [&_p]:text-[#332238] [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_ul]:text-[#332238] [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-2 [&_ol]:text-[#332238]">
              {children}
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
