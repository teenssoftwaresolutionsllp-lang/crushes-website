import React from "react";
import Link from "next/link";
import { ShieldCheck, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

const COMPANY_LINKS = [
  { label: "About", href: "/about" },
  { label: "Subscriptions", href: "/gold" },
  { label: "Support / Contact", href: "/support" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-of-use" },
  { label: "Safety guidelines", href: "/safety-guidelines" },
  { label: "Hiring Scam Public Notice", href: "/hiring-scam-notice" },
  { label: "Child Safety", href: "/child-safety" },
  { label: "Report Vulnerability", href: "/report-vulnerability" },
  { label: "Account Logout, Deactivation & Deletion Policy", href: "/account-deletion-policy" },
];

export function Footer() {
  return (
    <footer className="bg-[#013B3B] text-cyan-100/80 border-t border-cyan-900/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4 space-y-5">
            <Link href="/" className="inline-block" aria-label="Crushzo Home">
              <BrandLogo variant="light" size="md" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-cyan-100/75">
              India&apos;s KYC-verified 18+ dating app built for real people and authentic
              connections. Every profile is backed by government ID + live selfie verification
              and smart compatibility matching.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-[#00F5FF]">
              <ShieldCheck className="h-4 w-4" />
              18+ Verified Community • iOS &amp; Android
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="https://apps.apple.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 px-4 py-2 text-xs font-semibold text-white transition-colors"
              >
                App Store
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=com.crushzo.app&hl=en_IN"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#017373] hover:bg-[#155749] px-4 py-2 text-xs font-semibold text-white transition-colors"
              >
                Google Play
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">
              COMPANY
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {COMPANY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-cyan-100/80 hover:text-[#00E4E8] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/download"
                  className="text-cyan-100/80 hover:text-[#00E4E8] transition-colors"
                >
                  Download App
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">
              LEGAL
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {LEGAL_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-cyan-100/80 hover:text-[#00E4E8] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-sm font-bold text-white">
              Get the app!
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href="https://apps.apple.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-100/85 hover:text-[#00E4E8] transition-colors"
                >
                  App Store
                </a>
              </li>
              <li>
                <a
                  href="https://play.google.com/store/apps/details?id=com.crushzo.app&hl=en_IN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-100/85 hover:text-[#00E4E8] transition-colors"
                >
                  Google Play Store
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cyan-200/60">
          <p>© 2026 Crushzo. All rights reserved. Strictly 18+.</p>
          <p>
            Need help?{" "}
            <a
              href="mailto:support@crushzo.com"
              className="text-[#00F5FF] hover:underline font-medium"
            >
              support@crushzo.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
