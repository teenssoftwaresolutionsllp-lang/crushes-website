import type { Metadata } from "next";
import {
  Heart,
  ShieldCheck,
  Users,
  MapPin,
  Sparkles,
  Award,
  Building2,
} from "lucide-react";
import { FinalDownloadCta } from "@/components/FinalDownloadCta";

export const metadata: Metadata = {
  title: "About Us — Crushzo",
  description:
    "Meet the team behind Crushzo and learn how we are building India's most trusted 18+ KYC-verified dating community.",
};

const COMPANY_GALLERY = [
  {
    title: "Hyderabad Product & Design Studio",
    caption: "Where our product, mobile, and design teams craft warm, intentional dating experiences.",
    tag: "Our Workspace",
    gradient: "from-[#FE3562] via-[#EC4899] to-[#F472B6]",
    badge: "Hitech city, Hyderabad",
  },
  {
    title: "Trust, KYC & AI Safety Lab",
    caption: "Dedicated engineers building real-time Government ID + live selfie verification systems.",
    tag: "Safety Engineering",
    gradient: "from-[#DB2777] via-[#115E59] to-[#0D524E]",
    badge: "24/7 Verification",
  },
  {
    title: "Community & Moderation Hub",
    caption: "Human moderators working around the clock to keep every profile authentic and respectful.",
    tag: "Community Care",
    gradient: "from-[#F472B6] via-[#FE3562] to-[#DB2777]",
    badge: "Hyderabad & Delhi",
  },
];

const TEAM_MEMBERS = [
  {
    name: "Rohan Verma",
    role: "Co-Founder & CEO",
    city: "Bengaluru",
    bio: "Focused on building safe, high-trust digital communities for young adults across India.",
    initials: "RV",
  },
  {
    name: "Meera Nair",
    role: "Head of Trust & Safety",
    city: "Hyderabad",
    bio: "Leads KYC verification workflows, automated moderation, and 24/7 community safety operations.",
    initials: "MN",
  },
  {
    name: "Kabir Malhotra",
    role: "VP of Product & Design",
    city: "Delhi",
    bio: "Designs compatibility matching, city-first discovery, and thoughtful messaging experiences.",
    initials: "KM",
  },
  {
    name: "Anjali Deshmukh",
    role: "Lead Mobile Engineer",
    city: "Bengaluru",
    bio: "Architects Crushzo's iOS and Android apps with end-to-end encrypted media and OTP security.",
    initials: "AD",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#FFF0F5] via-[#FFF9FB] to-white border-b border-[#FCE7F3] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#FFE4EC] border border-[#A7E3D4] px-4 py-1.5 text-xs font-bold text-[#DB2777]">
            <Building2 className="h-4 w-4 text-[#FE3562]" />
            About Crushzo
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#1E1522] max-w-3xl mx-auto leading-tight">
            Real people building <span className="text-[#FE3562]">real connections</span>
          </h1>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#6B5E6B] leading-relaxed">
            Crushzo was founded with a simple belief: online dating in India deserves real
            profiles, genuine safety, and meaningful compatibility—without the noise.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-left">
            <div className="rounded-2xl bg-white border border-[#FCE7F3] px-6 py-4 shadow-sm">
              <div className="text-2xl font-bold text-[#FE3562]">100%</div>
              <div className="text-xs font-medium text-[#6B5E6B]">KYC Verified Profiles</div>
            </div>
            <div className="rounded-2xl bg-white border border-[#FCE7F3] px-6 py-4 shadow-sm">
              <div className="text-2xl font-bold text-[#FE3562]">6+</div>
              <div className="text-xs font-medium text-[#6B5E6B]">Major Indian Cities</div>
            </div>
            <div className="rounded-2xl bg-white border border-[#FCE7F3] px-6 py-4 shadow-sm">
              <div className="text-2xl font-bold text-[#FE3562]">24/7</div>
              <div className="text-xs font-medium text-[#6B5E6B]">Human + AI Moderation</div>
            </div>
          </div>
        </div>
      </section>

      {/* Company & Culture Visual Gallery (3 Cards) */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-12">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF0F5] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#DB2777]">
              <Sparkles className="h-3.5 w-3.5 text-[#FE3562]" />
              Inside Crushzo
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-[#1E1522]">
              Our company &amp; culture
            </h2>
            <p className="text-sm sm:text-base text-[#6B5E6B]">
              A closer look at the spaces and teams powering Crushzo across India.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {COMPANY_GALLERY.map((item) => (
              <div
                key={item.title}
                className="group rounded-3xl bg-[#FFF9FB] border border-[#FCE7F3] overflow-hidden shadow-sm hover:shadow-xl transition-all"
              >
                {/* Illustrated Visual Card */}
                <div
                  className={`relative h-56 bg-gradient-to-br ${item.gradient} p-6 flex flex-col justify-between text-white overflow-hidden`}
                >
                  <div
                    className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-white/15 blur-xl group-hover:scale-110 transition-transform"
                    aria-hidden="true"
                  />
                  <div className="flex items-center justify-between relative z-10">
                    <span className="rounded-full bg-white/20 backdrop-blur-md px-3 py-1 text-[11px] font-bold">
                      {item.tag}
                    </span>
                    <Heart className="h-5 w-5 text-white/80 fill-white/30" />
                  </div>
                  <div className="relative z-10 flex items-center gap-2 text-xs font-semibold text-rose-100">
                    <MapPin className="h-4 w-4" />
                    {item.badge}
                  </div>
                </div>

                <div className="p-6 space-y-2">
                  <h3 className="text-lg font-bold text-[#1E1522]">{item.title}</h3>
                  <p className="text-sm text-[#6B5E6B] leading-relaxed">{item.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="py-16 sm:py-24 bg-[#FFF9FB] border-t border-[#FCE7F3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-12">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE4EC] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#DB2777]">
              <Users className="h-3.5 w-3.5 text-[#FE3562]" />
              Leadership &amp; Team
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-[#1E1522]">
              Meet the people behind Crushzo
            </h2>
            <p className="text-sm sm:text-base text-[#6B5E6B]">
              Product builders, safety specialists, and engineers dedicated to authentic
              connections.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="rounded-3xl bg-white border border-[#FCE7F3] p-6 shadow-sm text-center space-y-4 hover:border-[#F472B6] transition-colors"
              >
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#FE3562] to-[#EC4899] text-white font-display text-2xl shadow-md">
                  {member.initials}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1E1522]">{member.name}</h3>
                  <p className="text-xs font-bold text-[#FE3562] mt-0.5">{member.role}</p>
                  <p className="text-[11px] text-[#6B5E6B] mt-1 inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {member.city}
                  </p>
                </div>
                <p className="text-xs sm:text-sm text-[#6B5E6B] leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Strip */}
      <section className="py-14 bg-white border-t border-[#FCE7F3]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-start gap-4 rounded-2xl bg-[#FFF0F5] border border-[#A7E3D4] p-6">
            <ShieldCheck className="h-7 w-7 text-[#FE3562] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-base font-bold text-[#1E1522]">Safety First, Always</h3>
              <p className="mt-1 text-sm text-[#6B5E6B]">
                Every decision we make starts with member safety—from mandatory 18+ KYC to
                instant in-app reporting.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4 rounded-2xl bg-[#FFF0F5] border border-[#A7E3D4] p-6">
            <Award className="h-7 w-7 text-[#FE3562] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-base font-bold text-[#1E1522]">Built for Real Chemistry</h3>
              <p className="mt-1 text-sm text-[#6B5E6B]">
                We optimize for meaningful conversations and compatible matches, not endless
                swiping.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FinalDownloadCta />
    </>
  );
}
