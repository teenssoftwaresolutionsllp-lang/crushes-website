import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  ScanFace,
  Sparkles,
  Heart,
  Crown,
  Check,
  X,
  ArrowRight,
  SlidersHorizontal,
  Eye,
  Zap,
} from "lucide-react";
import { StoreBadges } from "@/components/StoreBadges";
import { PhoneMockup } from "@/components/PhoneMockup";
import { FaqAccordion, type FaqItem } from "@/components/FaqAccordion";
import { FinalDownloadCta } from "@/components/FinalDownloadCta";
import { QrCodeSvg } from "@/components/QrCodeSvg";

export const metadata: Metadata = {
  title: "Crushzo — Find Your Perfect Match | Verified Profiles, Real People",
  description:
    "Crushzo is India's 18+ KYC-verified dating mobile app. Every profile is verified with Government ID + live selfie and scored for Trust & Compatibility.",
};

const HOME_FAQS: FaqItem[] = [
  {
    question: "How does Crushzo verify that every profile is real?",
    answer:
      "Every member must complete an 18+ KYC check using a valid Government ID (Aadhaar Card, PAN, Passport, or Driving License) paired with a live selfie. Your primary profile photo also undergoes automated face-presence and selfie-matching validation before earning a verified Trust Score.",
  },
  {
    question: "Can I use Crushzo on a web browser?",
    answer:
      "Crushzo is built primarily as a mobile app for iOS and Android to ensure secure +91 SMS OTP login, live camera selfie verification, and real-time safety protections. Download the app from the Apple App Store or Google Play.",
  },
  {
    question: "What is the Crushzo Trust Score and Compatibility system?",
    answer:
      "Your Trust Score reflects completed KYC verification, profile completeness, and positive community standing. Our Compatibility engine pairs you based on shared interests, vibes, nature traits, lifestyle habits, and distance preferences (maxDistanceKm).",
  },
  {
    question: "How do I deactivate or permanently delete my account?",
    answer:
      "Inside the Crushzo app, go to Settings → Deactivate & Delete Account. You can deactivate with a 30-day reactivation window, or confirm permanent account deletion via SMS OTP to permanently remove your profile data and media.",
  },
  {
    question: "What does Crushzo Gold include?",
    answer:
      "Crushzo Gold unlocks unlimited likes, the ability to see who viewed your profile, advanced compatibility filters, and priority profile boosts.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FFF0F5] via-[#FFF9FB] to-white pt-10 pb-16 sm:pt-16 sm:pb-24">
        <div
          className="absolute top-0 right-0 -z-10 h-96 w-96 rounded-full bg-[#FFE4EC]/80 blur-3xl"
          aria-hidden="true"
        />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 animate-fade-up">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FFE4EC] border border-[#A7E3D4] px-4 py-1.5 text-xs font-bold text-[#DB2777]">
                <ShieldCheck className="h-4 w-4 text-[#FE3562]" />
                18+ Only • Government ID &amp; Live Selfie Verified
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight text-[#1E1522]">
                Find your <span className="text-[#FE3562]">Perfect match.</span>
                <br />
                <span className="text-[#1E1522]">Verified profiles,</span>{" "}
                <span className="text-[#DB2777]">Real people.</span>
              </h1>

              <p className="max-w-xl text-base sm:text-lg text-[#6B5E6B] leading-relaxed">
                Meet authentic, KYC-verified 18+ singles across India. No catfish, no bots—just
                meaningful connections powered by Trust Scores, shared vibes, and city-first
                matching.
              </p>

              <StoreBadges className="pt-2" />

              {/* Compact Interactive QR Preview Strip */}
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <div className="inline-flex items-center gap-3 rounded-2xl bg-white border border-[#FCE7F3] p-2.5 pr-4 shadow-sm">
                  <QrCodeSvg size={54} className="border border-[#FCE7F3]" />
                  <div>
                    <p className="text-xs font-bold text-[#1E1522]">
                      Instant Mobile Install
                    </p>
                    <p className="text-[11px] text-[#6B5E6B]">
                      Scan with iOS or Android camera
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-xs text-[#6B5E6B]">
                  <div>
                    <div className="text-sm font-bold text-[#1E1522]">100% KYC</div>
                    <div>ID + Selfie Checked</div>
                  </div>
                  <div className="h-7 w-px bg-[#FCE7F3]" />
                  <div>
                    <div className="text-sm font-bold text-[#1E1522]">24/7 Safety</div>
                    <div>Human + AI Moderation</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <PhoneMockup />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust & KYC Verification Showcase ("Why Crushzo?") */}
      <section id="why-crushzo" className="py-16 sm:py-24 bg-white border-t border-[#FCE7F3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF0F5] border border-[#A7E3D4] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#DB2777]">
              Why Crushzo?
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#1E1522]">
              Trust built into every swipe
            </h2>
            <p className="text-base sm:text-lg text-[#6B5E6B]">
              We replaced guesswork with verified identity and deeper compatibility signals so you
              can focus on real chemistry.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Card 1: KYC */}
            <div className="rounded-3xl bg-[#FFF9FB] border border-[#FCE7F3] p-8 sm:p-10 space-y-5 hover:border-[#F472B6] transition-colors">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFE4EC] text-[#FE3562]">
                <ScanFace className="h-7 w-7" />
              </div>
              <h3 className="font-display text-2xl sm:text-3xl text-[#1E1522]">
                Government ID + Live Selfie Verification
              </h3>
              <p className="text-sm sm:text-base text-[#6B5E6B] leading-relaxed">
                Every member confirms they are 18+ and who they claim to be using an official
                Government ID—<strong className="text-[#1E1522]">Aadhaar Card, PAN, Passport, or Driving License</strong>—matched
                against a real-time live selfie.
              </p>
              <ul className="space-y-2.5 text-sm text-[#1E1522]">
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#FE3562] shrink-0" />
                  Automated face-presence &amp; selfie-matching validation
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#FE3562] shrink-0" />
                  Encrypted cloud storage with strict privacy controls
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#FE3562] shrink-0" />
                  Verified badge &amp; Trust Score displayed on approved profiles
                </li>
              </ul>
            </div>

            {/* Card 2: Trust Score & Compatibility */}
            <div className="rounded-3xl bg-gradient-to-br from-[#FFF0F5] to-white border border-[#A7E3D4] p-8 sm:p-10 space-y-5 hover:border-[#FE3562] transition-colors">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FE3562] text-white">
                <Sparkles className="h-7 w-7" />
              </div>
              <h3 className="font-display text-2xl sm:text-3xl text-[#1E1522]">
                Trust Score &amp; Smart Compatibility
              </h3>
              <p className="text-sm sm:text-base text-[#6B5E6B] leading-relaxed">
                Go beyond surface-level photos. Crushzo combines automated checks and human review
                into a transparent <strong className="text-[#1E1522]">Trust Score</strong>, while
                matching you on what actually matters.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-1">
                {[
                  "Shared Interests",
                  "Vibes & Energy",
                  "Nature Traits",
                  "Lifestyle Habits",
                ].map((pill) => (
                  <div
                    key={pill}
                    className="flex items-center gap-2 rounded-xl bg-white border border-[#FCE7F3] px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#1E1522]"
                  >
                    <Heart className="h-3.5 w-3.5 text-[#FE3562] fill-[#FE3562] shrink-0" />
                    {pill}
                  </div>
                ))}
              </div>
              <p className="text-xs text-[#6B5E6B]">
                Backed by continuous automated + human moderation to keep community trust high.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Crushzo Gold Membership Section */}
      <section className="py-16 sm:py-24 bg-white border-t border-[#FCE7F3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-700">
                <Crown className="h-3.5 w-3.5" />
                Crushzo Gold
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#1E1522]">
                Elevate your matching experience
              </h2>
              <p className="text-base text-[#6B5E6B]">
                Start free with full KYC safety, or upgrade to Crushzo Gold inside the mobile app
                for unlimited likes and deeper insights.
              </p>
            </div>
            <Link
              href="/gold"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#FE3562] hover:underline shrink-0"
            >
              Explore all Crushzo Gold perks
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Free Member */}
            <div className="rounded-3xl bg-[#FFF9FB] border border-[#FCE7F3] p-8 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-[#1E1522]">Free Member</h3>
                <p className="mt-1 text-sm text-[#6B5E6B]">
                  Everything you need to verify, match, and chat safely.
                </p>
              </div>
              <ul className="space-y-3 text-sm text-[#1E1522]">
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#FE3562]" />
                  18+ Government ID + Live Selfie Verification
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#FE3562]" />
                  Daily curated likes &amp; smart discovery feeds
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#FE3562]" />
                  Text, image &amp; audio messaging with matches
                </li>
                <li className="flex items-center gap-2.5 text-[#6B5E6B]">
                  <X className="h-4 w-4 text-rose-300" />
                  See who viewed your profile
                </li>
                <li className="flex items-center gap-2.5 text-[#6B5E6B]">
                  <X className="h-4 w-4 text-rose-300" />
                  Advanced compatibility filters &amp; profile boost
                </li>
              </ul>
            </div>

            {/* Crushzo Gold */}
            <div className="rounded-3xl bg-gradient-to-br from-[#701A45] via-[#250D1A] to-[#1E1522] text-white p-8 space-y-6 shadow-xl relative overflow-hidden">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    Crushzo Gold
                    <Crown className="h-5 w-5 text-amber-400" />
                  </h3>
                  <p className="mt-1 text-sm text-rose-200/80">
                    For members who want maximum visibility and control.
                  </p>
                </div>
                <span className="rounded-full bg-[#FE3562] px-3 py-1 text-xs font-bold text-white">
                  Popular
                </span>
              </div>
              <ul className="space-y-3 text-sm text-rose-50">
                <li className="flex items-center gap-2.5">
                  <Heart className="h-4 w-4 text-[#FE3562] fill-[#FE3562]" />
                  <strong>Unlimited Likes</strong> across all discovery categories
                </li>
                <li className="flex items-center gap-2.5">
                  <Eye className="h-4 w-4 text-[#F9A8D4]" />
                  <strong>See Profile Viewers</strong> in real time
                </li>
                <li className="flex items-center gap-2.5">
                  <SlidersHorizontal className="h-4 w-4 text-[#F472B6]" />
                  <strong>Advanced Compatibility Filters</strong> (lifestyle, education &amp; more)
                </li>
                <li className="flex items-center gap-2.5">
                  <Zap className="h-4 w-4 text-amber-400" />
                  <strong>Priority Profile Boost</strong> in your city
                </li>
              </ul>
              <div className="pt-2">
                <Link
                  href="/gold"
                  className="cta-pink inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm"
                >
                  Compare Gold Benefits
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Safety & Community Promise Banner */}
      <section id="safety" className="py-14 bg-[#FFF0F5] border-y border-[#A7E3D4]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#DB2777] border border-[#A7E3D4]">
                <ShieldCheck className="h-4 w-4 text-[#FE3562]" />
                Safety &amp; Community Promise
              </div>
              <h2 className="font-display text-2xl sm:text-4xl text-[#1E1522]">
                Strictly 18+. Zero tolerance for fake profiles or harassment.
              </h2>
              <p className="text-sm sm:text-base text-[#332238] leading-relaxed">
                Crushzo enforces mandatory age-gating, 24/7 automated and human moderation, and
                instant in-app Block, Report, and Unmatch tools.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/safety-guidelines"
                className="rounded-full bg-[#FE3562] px-5 py-3 text-sm font-bold text-white hover:bg-[#155749] transition-colors"
              >
                Safety Guidelines
              </Link>
              <Link
                href="/child-safety"
                className="rounded-full bg-white border border-[#F472B6]/50 px-5 py-3 text-sm font-bold text-[#DB2777] hover:bg-[#FFE4EC]/60 transition-colors"
              >
                Child Safety Policy
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ Accordion */}
      <section className="py-16 sm:py-24 bg-[#FFF9FB]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-3">
            <span className="inline-flex items-center rounded-full bg-[#FFE4EC] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#DB2777]">
              Questions &amp; Answers
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-[#1E1522]">
              Frequently asked questions
            </h2>
          </div>

          <FaqAccordion items={HOME_FAQS} />

          <div className="text-center">
            <Link
              href="/support"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#FE3562] hover:underline"
            >
              Visit the full Crushzo Support Center
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Final Download CTA */}
      <FinalDownloadCta />
    </>
  );
}
