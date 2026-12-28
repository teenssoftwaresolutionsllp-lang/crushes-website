import type { Metadata } from "next";
import Link from "next/link";
import { Smartphone, ShieldCheck, CheckCircle2, QrCode } from "lucide-react";
import { StoreBadges } from "@/components/StoreBadges";
import { QrCodeSvg } from "@/components/QrCodeSvg";
import { SmartDownloadRedirect } from "@/components/SmartDownloadRedirect";

export const metadata: Metadata = {
  title: "Download Crushzo — iOS & Android App (18+ Verified Dating)",
  description:
    "Download the Crushzo mobile app on Apple App Store or Google Play, or scan the QR code to install on iOS 15+ and Android 9+.",
};

export default function DownloadPage() {
  return (
    <section className="bg-gradient-to-b from-[#E8FCFD] via-[#F2FDFE] to-white py-16 sm:py-24">
      <SmartDownloadRedirect />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#D6FAFD] border border-[#A7E3D4] px-4 py-1.5 text-xs font-bold text-[#017373]">
              <Smartphone className="h-4 w-4 text-[#017373]" />
              Official Mobile App • iOS &amp; Android
            </span>

            <h1 className="font-display text-4xl sm:text-5xl text-[#082F2F] leading-tight">
              Download <span className="text-[#017373]">Crushzo</span> on your phone
            </h1>

            <p className="text-base sm:text-lg text-[#416666] leading-relaxed max-w-xl">
              Crushzo is a mobile-first, 18+ KYC-verified dating community. Install the app to
              verify your profile with Government ID + live selfie and start matching with real
              people near you.
            </p>

            <StoreBadges showQrTrigger={false} className="pt-2" />

            <div className="rounded-3xl bg-white border border-[#B8F2F6] p-6 space-y-4 shadow-sm max-w-xl">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#017373]">
                Device &amp; Account Requirements
              </h2>
              <ul className="space-y-2.5 text-sm text-[#0E4A4A]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#017373] mt-0.5 shrink-0" />
                  <span>
                    <strong className="text-[#082F2F]">iOS:</strong> iPhone running iOS 15.0 or
                    later with front camera access for live selfie KYC.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#017373] mt-0.5 shrink-0" />
                  <span>
                    <strong className="text-[#082F2F]">Android:</strong> Android 9.0 (Pie) or
                    higher with Google Play Services.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#017373] mt-0.5 shrink-0" />
                  <span>
                    <strong className="text-[#082F2F]">Eligibility:</strong> 18+ years old with an
                    active +91 mobile number and valid Aadhaar Card, PAN, Passport, or Driving
                    License.
                  </span>
                </li>
              </ul>
            </div>

            <p className="text-xs text-[#416666]">
              By downloading Crushzo, you agree to our{" "}
              <Link href="/terms-of-use" className="text-[#017373] font-semibold hover:underline">
                Terms & Conditions
              </Link>{" "}
              and{" "}
              <Link href="/privacy-policy" className="text-[#017373] font-semibold hover:underline">
                Privacy Policy
              </Link>
              . Need help installing? Contact{" "}
              <a href="mailto:info@crushzo.com" className="text-[#017373] font-semibold hover:underline">
                info@crushzo.com
              </a>
              .
            </p>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-sm rounded-[32px] bg-white border border-[#B8F2F6] p-8 shadow-xl text-center space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#E8FCFD] px-3.5 py-1 text-xs font-bold text-[#017373]">
                <QrCode className="h-3.5 w-3.5 text-[#017373]" />
                Scan to Install
              </div>
              <div className="flex justify-center">
                <QrCodeSvg size={210} className="border border-[#B8F2F6] shadow-sm" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-bold text-[#082F2F]">
                  Open your phone camera
                </p>
                <p className="text-xs text-[#416666]">
                  Scan this QR code to open Crushzo in the Apple App Store or Google Play Store.
                </p>
              </div>
              <div className="pt-2 border-t border-[#B8F2F6] flex items-center justify-center gap-2 text-xs font-semibold text-[#017373]">
                <ShieldCheck className="h-4 w-4 text-[#017373]" />
                100% Free to Download • 18+ Only
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
