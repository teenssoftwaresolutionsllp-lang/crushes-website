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
  title: "Crushzo Subscriptions & Gold — Free for Women, Free & Gold for Men",
  description:
    "Female users enjoy all Crushzo features 100% free. Male users can start free or upgrade to Crushzo Gold for unlimited likes, profile likes & viewers, advanced filters, and priority boost.",
};

const GOLD_PERKS = [
  {
    icon: Heart,
    title: "Unlimited Daily Likes",
    description:
      "Never hit a daily limit. Express interest freely across Active Now, Near You, and Similar Interests feeds.",
    accent: "bg-[#017373]/10 text-[#017373]",
  },
  {
    icon: Eye,
    title: "See Who Liked & Viewed You",
    description:
      "Know exactly which verified members liked or checked out your profile and return the interest right away.",
    accent: "bg-[#E8FCFD] text-[#017373]",
  },
  {
    icon: SlidersHorizontal,
    title: "Advanced Lifestyle & Education Filters",
    description:
      "Filter matches with precision by education, profession, food & lifestyle habits, languages, and intentions.",
    accent: "bg-[#D6FAFD] text-[#017373]",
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
  {
    feature: "18+ Government ID & Selfie KYC",
    female: true,
    maleFree: true,
    maleGold: true,
  },
  {
    feature: "Trust Score & Compatibility Matching",
    female: true,
    maleFree: true,
    maleGold: true,
  },
  {
    feature: "Basic Profile Discovery",
    female: true,
    maleFree: true,
    maleGold: true,
  },
  {
    feature: "Text, Image & Audio Chat with Matches",
    female: true,
    maleFree: true,
    maleGold: true,
  },
  {
    feature: "One-Tap Block, Report & Unmatch",
    female: true,
    maleFree: true,
    maleGold: true,
  },
  {
    feature: "Unlimited Daily Likes",
    female: true,
    maleFree: false,
    maleGold: true,
  },
  {
    feature: "See Who Liked Your Profile",
    female: true,
    maleFree: false,
    maleGold: true,
  },
  {
    feature: "See Who Viewed Your Profile",
    female: true,
    maleFree: false,
    maleGold: true,
  },
  {
    feature: "Advanced Lifestyle & Education Filters",
    female: true,
    maleFree: false,
    maleGold: true,
  },
  {
    feature: "Priority Profile Boost",
    female: true,
    maleFree: false,
    maleGold: true,
  },
];

export default function GoldPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#014E4E] via-[#013B3B] to-[#082F2F] text-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-amber-400/15 border border-amber-400/30 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
            <Crown className="h-4 w-4" />
            Crushzo Subscriptions &amp; Gold
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl max-w-3xl mx-auto leading-tight">
            100% Free for Women.{" "}
            <span className="text-[#00E4E8]">Crushzo Gold</span> for Men.
          </h1>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-cyan-100/80 leading-relaxed">
            Female members enjoy every Crushzo feature completely free with no subscription
            required. Male members can use core matching features for free or upgrade to Crushzo
            Gold in the app.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <DownloadTriggerButton>
              <Crown className="h-4 w-4" />
              Get Crushzo App
            </DownloadTriggerButton>
            <span className="inline-flex items-center gap-1.5 text-xs text-cyan-200/80">
              <ShieldCheck className="h-4 w-4 text-[#00E4E8]" />
              Gold managed via App Store &amp; Google Play
            </span>
          </div>
        </div>
      </section>

      {/* Perks Grid */}
      <section className="py-16 sm:py-24 bg-[#F2FDFE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <h2 className="font-display text-3xl sm:text-4xl text-[#082F2F]">
              All-access perks included
            </h2>
            <p className="text-base text-[#416666]">
              Unlocked automatically for all verified Female members and available to Male members
              with Crushzo Gold.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {GOLD_PERKS.map((perk) => {
              const Icon = perk.icon;
              return (
                <div
                  key={perk.title}
                  className="rounded-3xl bg-white border border-[#B8F2F6] p-8 shadow-sm space-y-4"
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${perk.accent}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-[#082F2F]">{perk.title}</h3>
                  <p className="text-sm sm:text-base text-[#416666] leading-relaxed">
                    {perk.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 sm:py-24 bg-white border-t border-[#B8F2F6]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8FCFD] px-3.5 py-1 text-xs font-bold text-[#017373]">
              <Sparkles className="h-3.5 w-3.5" />
              Plan Comparison
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-[#082F2F]">
              Compare Crushzo Plans
            </h2>
            <p className="text-sm sm:text-base text-[#416666] max-w-2xl mx-auto">
              Female – Everything Free • Male Free – Limited Features • Male Gold – All Premium
              Features
            </p>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-[#B8F2F6] bg-white shadow-sm">
            <div className="min-w-[560px]">
              <div className="grid grid-cols-12 bg-[#F2FDFE] border-b border-[#B8F2F6] px-6 py-4 text-xs sm:text-sm font-bold text-[#082F2F] items-center">
                <div className="col-span-6">Feature</div>
                <div className="col-span-2 text-center">
                  <div className="text-[#017373]">Female</div>
                  <div className="text-[11px] font-medium text-[#416666]">Everything Free</div>
                </div>
                <div className="col-span-2 text-center">
                  <div>Male Free</div>
                  <div className="text-[11px] font-medium text-[#416666]">Limited</div>
                </div>
                <div className="col-span-2 text-center">
                  <div className="text-[#017373]">Male Gold</div>
                  <div className="text-[11px] font-medium text-[#416666]">All Premium</div>
                </div>
              </div>
              <div className="divide-y divide-[#B8F2F6]">
                {COMPARISON_ROWS.map((row) => (
                  <div
                    key={row.feature}
                    className="grid grid-cols-12 items-center px-6 py-4 text-sm"
                  >
                    <div className="col-span-6 font-medium text-[#082F2F] pr-2">
                      {row.feature}
                    </div>
                    <div className="col-span-2 flex justify-center">
                      {row.female ? (
                        <Check className="h-5 w-5 text-[#017373]" aria-label="Included" />
                      ) : (
                        <X className="h-5 w-5 text-cyan-200" aria-label="Not included" />
                      )}
                    </div>
                    <div className="col-span-2 flex justify-center">
                      {row.maleFree ? (
                        <Check className="h-5 w-5 text-[#017373]" aria-label="Included" />
                      ) : (
                        <X className="h-5 w-5 text-cyan-200" aria-label="Not included" />
                      )}
                    </div>
                    <div className="col-span-2 flex justify-center">
                      {row.maleGold ? (
                        <Check className="h-5 w-5 text-[#017373]" aria-label="Included" />
                      ) : (
                        <X className="h-5 w-5 text-cyan-200" aria-label="Not included" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 text-center space-y-4">
            <DownloadTriggerButton>
              <Crown className="h-4 w-4" />
              Get Gold in the App
            </DownloadTriggerButton>
            <p className="text-sm text-[#416666]">
              Questions about Crushzo Gold or subscriptions? Email us at{" "}
              <a href="mailto:info@crushzo.com" className="font-bold text-[#017373] hover:underline">
                info@crushzo.com
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <FinalDownloadCta
        title="Join Crushzo on your phone"
        subtitle="Download Crushzo on iOS or Android and complete your 18+ KYC verification. Female accounts unlock everything free; Male accounts can upgrade to Gold anytime."
      />
    </>
  );
}
