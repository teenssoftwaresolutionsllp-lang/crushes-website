import type { Metadata } from "next";
import {
  Crown,
  Heart,
  Eye,
  SlidersHorizontal,
  Zap,
  Check,
  X,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { DownloadTriggerButton } from "@/components/DownloadTriggerButton";
import { FinalDownloadCta } from "@/components/FinalDownloadCta";

export const metadata: Metadata = {
  title: "Crushzo Gold — Unlimited Likes, Profile Viewers & Priority Boost",
  description:
    "Upgrade to Crushzo Gold inside the Crushzo mobile app for unlimited likes, real-time profile viewers, advanced compatibility filters, and priority profile boosts.",
};

const GOLD_PERKS = [
  {
    icon: Heart,
    title: "Unlimited Likes",
    description:
      "Never hit a daily limit. Express interest freely across Active Now, Near You, and Similar Interests feeds.",
    accent: "bg-[#FE3562]/10 text-[#FE3562]",
  },
  {
    icon: Eye,
    title: "See Who Viewed Your Profile",
    description:
      "Know exactly which verified members checked out your profile and return the interest right away.",
    accent: "bg-[#FFF0F5] text-[#DB2777]",
  },
  {
    icon: SlidersHorizontal,
    title: "Advanced Compatibility Filters",
    description:
      "Filter matches with precision by education, profession, food & lifestyle habits, languages, and intentions.",
    accent: "bg-[#FFE4EC] text-[#FE3562]",
  },
  {
    icon: Zap,
    title: "Priority Profile Boost",
    description:
      "Appear higher in local discovery feeds across Hyderabad, Bengaluru, Delhi, Chennai, and beyond.",
    accent: "bg-amber-50 text-amber-600",
  },
];

const COMPARISON_ROWS = [
  { feature: "18+ Government ID + Selfie KYC", free: true, gold: true },
  { feature: "Trust Score & Compatibility Matching", free: true, gold: true },
  { feature: "Text, Image & Audio Chat with Matches", free: true, gold: true },
  { feature: "One-Tap Block, Report & Unmatch", free: true, gold: true },
  { feature: "Unlimited Daily Likes", free: false, gold: true },
  { feature: "See Who Viewed Your Profile", free: false, gold: true },
  { feature: "Advanced Lifestyle & Education Filters", free: false, gold: true },
  { feature: "Priority Profile Boost", free: false, gold: true },
];

export default function GoldPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#701A45] via-[#250D1A] to-[#1E1522] text-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-amber-400/15 border border-amber-400/30 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
            <Crown className="h-4 w-4" />
            Crushzo Gold Membership
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl max-w-3xl mx-auto leading-tight">
            Match faster with <span className="text-[#F472B6]">Crushzo Gold</span>
          </h1>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-rose-100/80 leading-relaxed">
            Keep the same strict 18+ KYC-verified community, and unlock unlimited likes, profile
            viewer insights, and priority visibility directly inside the Crushzo mobile app.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <DownloadTriggerButton>
              <Crown className="h-4 w-4" />
              Get Gold in the App
            </DownloadTriggerButton>
            <span className="inline-flex items-center gap-1.5 text-xs text-rose-200/80">
              <ShieldCheck className="h-4 w-4 text-[#F472B6]" />
              Managed via App Store &amp; Google Play
            </span>
          </div>
        </div>
      </section>

      {/* Perks Grid */}
      <section className="py-16 sm:py-24 bg-[#FFF9FB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <h2 className="font-display text-3xl sm:text-4xl text-[#1E1522]">
              Everything included with Gold
            </h2>
            <p className="text-base text-[#6B5E6B]">
              Designed to help you spend less time waiting and more time having real conversations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {GOLD_PERKS.map((perk) => {
              const Icon = perk.icon;
              return (
                <div
                  key={perk.title}
                  className="rounded-3xl bg-white border border-[#FCE7F3] p-8 shadow-sm space-y-4"
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${perk.accent}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1E1522]">{perk.title}</h3>
                  <p className="text-sm sm:text-base text-[#6B5E6B] leading-relaxed">
                    {perk.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 sm:py-24 bg-white border-t border-[#FCE7F3]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF0F5] px-3.5 py-1 text-xs font-bold text-[#DB2777]">
              <Sparkles className="h-3.5 w-3.5" />
              Plan Comparison
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-[#1E1522]">
              Free Member vs. Crushzo Gold
            </h2>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#FCE7F3] bg-white shadow-sm">
            <div className="grid grid-cols-12 bg-[#FFF9FB] border-b border-[#FCE7F3] px-6 py-4 text-xs sm:text-sm font-bold text-[#1E1522]">
              <div className="col-span-6">Feature</div>
              <div className="col-span-3 text-center">Free</div>
              <div className="col-span-3 text-center text-[#FE3562]">Gold</div>
            </div>
            <div className="divide-y divide-[#FCE7F3]">
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.feature}
                  className="grid grid-cols-12 items-center px-6 py-4 text-sm"
                >
                  <div className="col-span-6 font-medium text-[#1E1522] pr-2">
                    {row.feature}
                  </div>
                  <div className="col-span-3 flex justify-center">
                    {row.free ? (
                      <Check className="h-5 w-5 text-[#FE3562]" aria-label="Included" />
                    ) : (
                      <X className="h-5 w-5 text-rose-200" aria-label="Not included" />
                    )}
                  </div>
                  <div className="col-span-3 flex justify-center">
                    <Check className="h-5 w-5 text-[#FE3562]" aria-label="Included" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 text-center">
            <DownloadTriggerButton>
              <Crown className="h-4 w-4" />
              Get Gold in the App
            </DownloadTriggerButton>
          </div>
        </div>
      </section>

      <FinalDownloadCta
        title="Unlock Crushzo Gold on your phone"
        subtitle="Download Crushzo on iOS or Android, complete your 18+ KYC verification, and upgrade to Gold in Settings."
      />
    </>
  );
}
