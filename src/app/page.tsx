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
      "Female members enjoy all Crushzo features 100% free with no subscription required. For Male members, Crushzo Gold unlocks unlimited daily likes, seeing who liked and viewed your profile, advanced lifestyle and education filters, and priority profile boosts.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#E8FCFD] via-[#F2FDFE] to-white pt-10 pb-16 sm:pt-16 sm:pb-24">
        <div
          className="absolute top-0 right-0 -z-10 h-96 w-96 rounded-full bg-[#D6FAFD]/80 blur-3xl"
          aria-hidden="true"
        />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 animate-fade-up">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#D6FAFD] border border-[#A7E3D4] px-4 py-1.5 text-xs font-bold text-[#017373]">
                <ShieldCheck className="h-4 w-4 text-[#017373]" />
                18+ Only • Government ID &amp; Live Selfie Verified
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight text-[#082F2F]">
                Find your <span className="text-[#017373]">Perfect match.</span>
                <br />
                <span className="text-[#082F2F]">Verified profiles,</span>{" "}
                <span className="text-[#017373]">Real people.</span>
              </h1>

              <p className="max-w-xl text-base sm:text-lg text-[#416666] leading-relaxed">
                Meet authentic, KYC-verified 18+ singles across India. No catfish, no bots—just
                meaningful connections powered by Trust Scores, shared vibes, and city-first
                matching.
              </p>

              <StoreBadges className="pt-2" />

              {/* Compact Interactive QR Preview Strip */}
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <div className="inline-flex items-center gap-3 rounded-2xl bg-white border border-[#B8F2F6] p-2.5 pr-4 shadow-sm">
                  <QrCodeSvg size={54} className="border border-[#B8F2F6]" />
                  <div>
                    <p className="text-xs font-bold text-[#082F2F]">
                      Instant Mobile Install
                    </p>
                    <p className="text-[11px] text-[#416666]">
                      Scan with iOS or Android camera
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-xs text-[#416666]">
                  <div>
                    <div className="text-sm font-bold text-[#082F2F]">100% KYC</div>
                    <div>ID + Selfie Checked</div>
                  </div>
                  <div className="h-7 w-px bg-[#B8F2F6]" />
                  <div>
                    <div className="text-sm font-bold text-[#082F2F]">24/7 Safety</div>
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
      <section id="why-crushzo" className="py-16 sm:py-24 bg-white border-t border-[#B8F2F6]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8FCFD] border border-[#A7E3D4] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#017373]">
              Why Crushzo?
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#082F2F]">
              Trust built into every swipe
            </h2>
            <p className="text-base sm:text-lg text-[#416666]">
              We replaced guesswork with verified identity and deeper compatibility signals so you
              can focus on real chemistry.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Card 1: KYC */}
            <div className="rounded-3xl bg-[#F2FDFE] border border-[#B8F2F6] p-8 sm:p-10 space-y-5 hover:border-[#00E4E8] transition-colors">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D6FAFD] text-[#017373]">
                <ScanFace className="h-7 w-7" />
              </div>
              <h3 className="font-display text-2xl sm:text-3xl text-[#082F2F]">
                Government ID + Live Selfie Verification
              </h3>
              <p className="text-sm sm:text-base text-[#416666] leading-relaxed">
                Every member confirms they are 18+ and who they claim to be using an official
                Government ID—<strong className="text-[#082F2F]">Aadhaar Card, PAN, Passport, or Driving License</strong>—matched
                against a real-time live selfie.
              </p>
              <ul className="space-y-2.5 text-sm text-[#082F2F]">
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#017373] shrink-0" />
                  Automated face-presence &amp; selfie-matching validation
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#017373] shrink-0" />
                  Encrypted cloud storage with strict privacy controls
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#017373] shrink-0" />
                  Verified badge &amp; Trust Score displayed on approved profiles
                </li>
              </ul>
            </div>

            {/* Card 2: Trust Score & Compatibility */}
            <div className="rounded-3xl bg-gradient-to-br from-[#E8FCFD] to-white border border-[#A7E3D4] p-8 sm:p-10 space-y-5 hover:border-[#017373] transition-colors">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#017373] text-white">
                <Sparkles className="h-7 w-7" />
              </div>
              <h3 className="font-display text-2xl sm:text-3xl text-[#082F2F]">
                Trust Score &amp; Smart Compatibility
              </h3>
              <p className="text-sm sm:text-base text-[#416666] leading-relaxed">
                Go beyond surface-level photos. Crushzo combines automated checks and human review
                into a transparent <strong className="text-[#082F2F]">Trust Score</strong>, while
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
                    className="flex items-center gap-2 rounded-xl bg-white border border-[#B8F2F6] px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#082F2F]"
                  >
                    <Heart className="h-3.5 w-3.5 text-[#017373] fill-[#017373] shrink-0" />
                    {pill}
                  </div>
                ))}
              </div>
              <p className="text-xs text-[#416666]">
                Backed by continuous automated + human moderation to keep community trust high.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Crushzo Gold Membership Section */}
      <section className="py-16 sm:py-24 bg-white border-t border-[#B8F2F6]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-700">
                <Crown className="h-3.5 w-3.5" />
                Crushzo Gold
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#082F2F]">
                Elevate your matching experience
              </h2>
              <p className="text-base text-[#416666]">
                Female members get all features 100% free. Male members can start free or upgrade
                to Crushzo Gold inside the mobile app.
              </p>
            </div>
            <Link
              href="/gold"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#017373] hover:underline shrink-0"
            >
              Explore all Crushzo Gold perks
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Female – Everything Free */}
            <div className="rounded-3xl bg-[#E8FCFD]/80 border border-[#A7E3D4] p-7 space-y-6">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-xl font-bold text-[#082F2F]">Female</h3>
                  <p className="mt-1 text-sm text-[#416666]">
                    Everything Free — no subscription ever required.
                  </p>
                </div>
                <span className="rounded-full bg-[#017373] px-3 py-1 text-xs font-bold text-white shrink-0">
                  100% Free
                </span>
              </div>
              <ul className="space-y-3 text-sm text-[#082F2F]">
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#017373] shrink-0" />
                  Unlimited daily likes &amp; full visibility
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#017373] shrink-0" />
                  See who liked &amp; viewed your profile
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#017373] shrink-0" />
                  All advanced lifestyle &amp; education filters
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#017373] shrink-0" />
                  Unlimited text, image &amp; audio chats
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#017373] shrink-0" />
                  No payment or upgrade prompts
                </li>
              </ul>
            </div>

            {/* Male Free */}
            <div className="rounded-3xl bg-[#F2FDFE] border border-[#B8F2F6] p-7 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-[#082F2F]">Male Free</h3>
                <p className="mt-1 text-sm text-[#416666]">
                  Limited Features — verify, match, and chat safely.
                </p>
              </div>
              <ul className="space-y-3 text-sm text-[#082F2F]">
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#017373] shrink-0" />
                  18+ Government ID + Selfie KYC &amp; Trust Score
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#017373] shrink-0" />
                  Limited daily likes &amp; basic discovery
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#017373] shrink-0" />
                  Text, image &amp; audio chat + Block/Report
                </li>
                <li className="flex items-center gap-2.5 text-[#416666]">
                  <X className="h-4 w-4 text-cyan-300 shrink-0" />
                  See who liked or viewed your profile
                </li>
                <li className="flex items-center gap-2.5 text-[#416666]">
                  <X className="h-4 w-4 text-cyan-300 shrink-0" />
                  Advanced filters &amp; priority boost
                </li>
              </ul>
            </div>

            {/* Male Gold */}
            <div className="rounded-3xl bg-gradient-to-br from-[#014E4E] via-[#013B3B] to-[#082F2F] text-white p-7 space-y-6 shadow-xl relative overflow-hidden">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    Male Gold
                    <Crown className="h-5 w-5 text-amber-400" />
                  </h3>
                  <p className="mt-1 text-sm text-cyan-200/80">
                    All Premium Features unlocked.
                  </p>
                </div>
                <span className="rounded-full bg-[#017373] px-3 py-1 text-xs font-bold text-white shrink-0">
                  Popular
                </span>
              </div>
              <ul className="space-y-3 text-sm text-cyan-50">
                <li className="flex items-center gap-2.5">
                  <Heart className="h-4 w-4 text-[#00F5FF] fill-[#00F5FF] shrink-0" />
                  <strong>Unlimited Daily Likes</strong>
                </li>
                <li className="flex items-center gap-2.5">
                  <Eye className="h-4 w-4 text-[#00F5FF] shrink-0" />
                  <strong>See Who Liked &amp; Viewed</strong> your profile
                </li>
                <li className="flex items-center gap-2.5">
                  <SlidersHorizontal className="h-4 w-4 text-[#00E4E8] shrink-0" />
                  <strong>Advanced Lifestyle &amp; Education</strong> filters
                </li>
                <li className="flex items-center gap-2.5">
                  <Zap className="h-4 w-4 text-amber-400 shrink-0" />
                  <strong>Priority Profile Boost</strong> + all Free features
                </li>
              </ul>
              <div className="pt-2">
                <Link
                  href="/gold"
                  className="cta-pink inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm"
                >
                  Compare All Plans
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Safety & Community Promise Banner */}
      <section id="safety" className="py-14 bg-[#E8FCFD] border-y border-[#A7E3D4]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#017373] border border-[#A7E3D4]">
                <ShieldCheck className="h-4 w-4 text-[#017373]" />
                Safety &amp; Community Promise
              </div>
              <h2 className="font-display text-2xl sm:text-4xl text-[#082F2F]">
                Strictly 18+. Zero tolerance for fake profiles or harassment.
              </h2>
              <p className="text-sm sm:text-base text-[#0E4A4A] leading-relaxed">
                Crushzo enforces mandatory age-gating, 24/7 automated and human moderation, and
                instant in-app Block, Report, and Unmatch tools.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/safety-guidelines"
                className="rounded-full bg-[#017373] px-5 py-3 text-sm font-bold text-white hover:bg-[#155749] transition-colors"
              >
                Safety Guidelines
              </Link>
              <Link
                href="/child-safety"
                className="rounded-full bg-white border border-[#00E4E8]/50 px-5 py-3 text-sm font-bold text-[#017373] hover:bg-[#D6FAFD]/60 transition-colors"
              >
                Child Safety Policy
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ Accordion */}
      <section className="py-16 sm:py-24 bg-[#F2FDFE]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-3">
            <span className="inline-flex items-center rounded-full bg-[#D6FAFD] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#017373]">
              Questions &amp; Answers
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-[#082F2F]">
              Frequently asked questions
            </h2>
          </div>

          <FaqAccordion items={HOME_FAQS} />

          <div className="text-center">
            <Link
              href="/support"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#017373] hover:underline"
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
