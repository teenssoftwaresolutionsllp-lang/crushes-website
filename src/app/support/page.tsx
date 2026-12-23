import type { Metadata } from "next";
import Link from "next/link";
import {
  LifeBuoy,
  Smartphone,
  ShieldCheck,
  Flag,
  UserX,
  Mail,
  ArrowRight,
} from "lucide-react";
import { FaqAccordion, type FaqItem } from "@/components/FaqAccordion";
import { FinalDownloadCta } from "@/components/FinalDownloadCta";

export const metadata: Metadata = {
  title: "Support & Help Center — Crushzo",
  description:
    "Get help with Crushzo +91 SMS OTP login, Government ID + selfie KYC verification, reporting users, and 30-day account deactivation or permanent deletion.",
};

const SUPPORT_TOPICS = [
  {
    icon: Smartphone,
    title: "SMS OTP Login (+91)",
    description:
      "Crushzo uses your +91 mobile number for fast, passwordless SMS OTP sign-in. Ensure DND/SMS filters aren't blocking verification messages.",
  },
  {
    icon: ShieldCheck,
    title: "KYC Verification Tips",
    description:
      "Use clear lighting, remove glare from your Aadhaar Card, PAN, Passport, or Driving License, and align your face inside the live selfie frame.",
  },
  {
    icon: Flag,
    title: "Reporting & Blocking Users",
    description:
      "Tap the three-dot menu on any profile or chat to Block, Unmatch, or Report immediately. Our moderation team reviews reports 24/7.",
  },
  {
    icon: UserX,
    title: "Deactivation & Deletion",
    description:
      "Go to Settings → Deactivate & Delete Account for a 30-day reactivation window, or confirm permanent deletion via SMS OTP.",
  },
];

const SUPPORT_FAQS: FaqItem[] = [
  {
    question: "I didn't receive my +91 SMS OTP. What should I do?",
    answer:
      "Wait 60 seconds before requesting a new OTP, check that your mobile network signal is stable, and verify that SMS spam blockers aren't filtering transactional messages. If the issue persists, email support@crushzo.com   with your device model.",
  },
  {
    question: "Why was my KYC verification rejected or pending?",
    answer:
      "Most rejections happen due to blurry ID photos, glare on laminated cards, cropped document edges, or mismatched lighting during the live selfie. Re-submit in bright, even lighting using a valid Aadhaar Card, PAN, Passport, or Driving License. You must be 18 or older.",
  },
  {
    question: "How do I report a suspicious profile or inappropriate message?",
    answer:
      "Open the user's profile or chat screen, tap the safety/menu icon, and select Report or Block. Blocking immediately prevents them from viewing your profile, sending messages, or appearing in your discovery feed or matches. For urgent safety concerns, email safety@crushzo.com.",
  },
  {
    question: "What is the difference between 30-day deactivation and permanent deletion?",
    answer:
      "Deactivating hides your profile from discovery while keeping your account recoverable for 30 days—simply log back in within 30 days to reactivate it. Permanent deletion (Settings → Deactivate & Delete Account) requires SMS OTP confirmation and permanently deletes your account, profile data, and associated media.",
  },
  {
    question: "How do I manage or cancel my Crushzo Gold subscription?",
    answer:
      "Crushzo Gold subscriptions are billed and managed directly through your Apple App Store (iOS) or Google Play Store (Android) subscription settings. You can cancel anytime before the next billing period.",
  },
];

export default function SupportPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-b from-[#E8FCFD] to-white border-b border-[#B8F2F6] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#D6FAFD] border border-[#A7E3D4] px-4 py-1.5 text-xs font-bold text-[#017373]">
            <LifeBuoy className="h-4 w-4 text-[#017373]" />
            Crushzo Help Center
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-[#082F2F]">
            How can we help you?
          </h1>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#416666]">
            Find answers on SMS OTP login, KYC verification, safety tools, and managing your
            Crushzo account.
          </p>
        </div>
      </section>

      {/* Topic Cards */}
      <section className="py-16 bg-[#F2FDFE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SUPPORT_TOPICS.map((topic) => {
              const Icon = topic.icon;
              return (
                <div
                  key={topic.title}
                  className="rounded-3xl bg-white border border-[#B8F2F6] p-6 shadow-sm space-y-3"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8FCFD] text-[#017373]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="text-lg font-bold text-[#082F2F]">{topic.title}</h2>
                  <p className="text-sm text-[#416666] leading-relaxed">
                    {topic.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white border-t border-[#B8F2F6]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl text-[#082F2F]">
              Common Support Questions
            </h2>
            <p className="text-sm sm:text-base text-[#416666]">
              Quick solutions for account access, KYC, and safety.
            </p>
          </div>
          <FaqAccordion items={SUPPORT_FAQS} />
        </div>
      </section>

      {/* Contact Channels */}
      <section className="py-16 bg-[#F2FDFE] border-t border-[#B8F2F6]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-[#B8F2F6] p-8 sm:p-10 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#017373]">
                <Mail className="h-4 w-4 text-[#017373]" />
                Contact Our Team
              </div>
              <h2 className="font-display text-2xl sm:text-3xl text-[#082F2F]">
                Still need a hand?
              </h2>
              <p className="text-sm text-[#416666] leading-relaxed">
                Reach out to the right Crushzo team directly so we can resolve your request fast.
              </p>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between rounded-2xl bg-[#F2FDFE] border border-[#B8F2F6] px-4 py-3">
                <span className="font-medium text-[#082F2F]">General &amp; Account Support</span>
                <a
                  href="mailto:support@crushzo.com"
                  className="font-bold text-[#017373] hover:underline"
                >
                  support@crushzo.com
                </a>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-[#F2FDFE] border border-[#B8F2F6] px-4 py-3">
                <span className="font-medium text-[#082F2F]">Safety &amp; Abuse Reports</span>
                <a
                  href="mailto:security@crushzo.com"
                  className="font-bold text-[#017373] hover:underline"
                >
                  security@crushzo.com
                </a>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-[#F2FDFE] border border-[#B8F2F6] px-4 py-3">
                <span className="font-medium text-[#082F2F]">Privacy &amp; Data Requests</span>
                <a
                  href="mailto:security@crushzo.com"
                  className="font-bold text-[#017373] hover:underline"
                >
                  security@crushzo.com
                </a>
              </div>
              <Link
                href="/safety-guidelines"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#017373] hover:underline pt-1"
              >
                Read our Safety Guidelines
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FinalDownloadCta />
    </>
  );
}
