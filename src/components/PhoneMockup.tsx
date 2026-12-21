import React from "react";
import {
  ShieldCheck,
  Heart,
  Sparkles,
  MapPin,
  CheckCircle2,
  Briefcase,
  GraduationCap,
} from "lucide-react";

export function PhoneMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[360px] sm:max-w-[390px] py-6">
      {/* Background soft pink glow */}
      <div
        className="absolute -inset-6 rounded-full bg-gradient-to-tr from-[#FFE4EC] via-[#FFF0F5] to-[#FE3562]/20 blur-2xl opacity-90"
        aria-hidden="true"
      />

      {/* Floating top-left Trust Badge */}
      <div className="animate-float-slow absolute -left-3 sm:-left-10 top-12 z-20 rounded-2xl bg-white/95 backdrop-blur-md border border-[#FCE7F3] px-3.5 py-2.5 shadow-xl">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF0F5] text-[#FE3562]">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[11px] font-medium text-[#6B5E6B]">KYC Status</div>
            <div className="text-xs font-bold text-[#1E1522] flex items-center gap-1">
              ID + Selfie Verified
              <CheckCircle2 className="h-3.5 w-3.5 text-[#FE3562]" />
            </div>
          </div>
        </div>
      </div>

      {/* Floating bottom-right Compatibility Card */}
      <div className="animate-float-reverse absolute -right-2 sm:-right-8 bottom-16 z-20 rounded-2xl bg-white/95 backdrop-blur-md border border-[#FCE7F3] px-4 py-3 shadow-xl">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FE3562]/10 text-[#FE3562]">
            <Heart className="h-5 w-5 fill-[#FE3562]" />
          </div>
          <div>
            <div className="text-[11px] font-medium text-[#6B5E6B]">Compatibility</div>
            <div className="text-sm font-bold text-[#1E1522]">94% Match</div>
          </div>
        </div>
      </div>

      {/* Main iPhone Frame */}
      <div className="relative z-10 mx-auto w-[290px] sm:w-[310px] rounded-[42px] bg-[#1E1522] p-3 shadow-2xl border border-rose-200/20">
        {/* Dynamic Island */}
        <div className="mx-auto mb-2.5 h-5 w-24 rounded-full bg-black" />

        {/* Screen */}
        <div className="rounded-[32px] bg-[#FFF9FB] overflow-hidden border border-rose-100/40">
          {/* App Top Bar */}
          <div className="flex items-center justify-between px-4 pt-3 pb-2 bg-white border-b border-[#FCE7F3]">
            <span className="font-display text-base text-[#1E1522]">
              Crush<span className="text-[#FE3562]">zo</span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF0F5] px-2.5 py-0.5 text-[10px] font-bold text-[#DB2777]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FE3562]" />
              Active Now
            </span>
          </div>

          {/* Profile Card */}
          <div className="p-3 space-y-3">
            <div className="relative h-64 rounded-2xl overflow-hidden bg-gradient-to-br from-[#FE3562] via-[#EC4899] to-[#F472B6] p-4 flex flex-col justify-between text-white">
              {/* Top badges */}
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1 rounded-full bg-black/25 backdrop-blur-md px-2.5 py-1 text-[10px] font-semibold">
                  <ShieldCheck className="h-3 w-3 text-[#FFE4EC]" />
                  Trust Score 98
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white text-[#DB2777] px-2.5 py-1 text-[10px] font-bold shadow-sm">
                  <Sparkles className="h-3 w-3" />
                  Verified 18+
                </span>
              </div>

              {/* Stylized avatar illustration */}
              <div className="my-auto flex items-center justify-center">
                <div className="relative h-24 w-24 rounded-full bg-white/20 backdrop-blur-sm border-2 border-white/60 flex items-center justify-center">
                  <span className="font-display text-3xl text-white">A</span>
                  <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#FE3562] shadow">
                    <CheckCircle2 className="h-4 w-4" />
                  </span>
                </div>
              </div>

              {/* Name & City */}
              <div>
                <div className="flex items-baseline gap-1.5">
                  <h3 className="text-lg font-bold">Ananya, 25</h3>
                  <CheckCircle2 className="h-4 w-4 text-white shrink-0" />
                </div>
                <p className="text-xs text-white/95 flex items-center gap-1 mt-0.5">
                  <MapPin className="h-3 w-3" />
                  Bengaluru • 3 km away
                </p>
              </div>
            </div>

            {/* Profile Details */}
            <div className="rounded-2xl bg-white p-3 border border-[#FCE7F3] space-y-2.5">
              <div className="flex flex-wrap gap-2 text-[11px] text-[#6B5E6B]">
                <span className="inline-flex items-center gap-1">
                  <Briefcase className="h-3 w-3 text-[#FE3562]" />
                  Product Designer
                </span>
                <span className="inline-flex items-center gap-1">
                  <GraduationCap className="h-3 w-3 text-[#FE3562]" />
                  NID Graduate
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {["Filter Coffee", "Indie Music", "Weekend Treks"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#FFF0F5] px-2.5 py-0.5 text-[10px] font-semibold text-[#DB2777]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Pills (Visual preview only) */}
            <div className="flex items-center justify-center gap-4 pt-1 pb-2">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white border border-[#FCE7F3] text-[#6B5E6B] shadow-sm text-sm font-bold">
                ✕
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FE3562] text-white shadow-md shadow-rose-300/60">
                <Heart className="h-5 w-5 fill-white" />
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFF0F5] border border-[#A7E3D4] text-[#DB2777] shadow-sm">
                <Sparkles className="h-5 w-5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
