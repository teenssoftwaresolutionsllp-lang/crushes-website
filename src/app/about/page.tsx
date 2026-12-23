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
    gradient: "from-[#017373] via-[#00E4E8] to-[#00E4E8]",
    badge: "Hitech city, Hyderabad",
  },
  {
    title: "Trust, KYC & AI Safety Lab",
    caption: "Dedicated engineers building real-time Government ID + live selfie verification systems.",
    tag: "Safety Engineering",
    gradient: "from-[#017373] via-[#115E59] to-[#0D524E]",
    badge: "24/7 Verification",
  },
  {
    title: "Community & Moderation Hub",
    caption: "Human moderators working around the clock to keep every profile authentic and respectful.",
    tag: "Community Care",
    gradient: "from-[#00E4E8] via-[#017373] to-[#017373]",
    badge: "Hyderabad",
  },
];

const TEAM_MEMBERS = [
  {
    name: "Darapureddy Sriramulu",
    role: "Founder & CEO",
    city: "Hyderabad",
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
    city: "Hyderabad  ",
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
      <section className="bg-gradient-to-b from-[#E8FCFD] via-[#F2FDFE] to-white border-b border-[#B8F2F6] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#D6FAFD] border border-[#A7E3D4] px-4 py-1.5 text-xs font-bold text-[#017373]">
            <Building2 className="h-4 w-4 text-[#017373]" />
            About Crushzo
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#082F2F] max-w-3xl mx-auto leading-tight">
            Real people building <span className="text-[#017373]">real connections</span>
          </h1>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#416666] leading-relaxed">
            Crushzo was founded with a simple belief: online dating in India deserves real
            profiles, genuine safety, and meaningful compatibility—without the noise.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-left">
            <div className="rounded-2xl bg-white border border-[#B8F2F6] px-6 py-4 shadow-sm">
              <div className="text-2xl font-bold text-[#017373]">100%</div>
              <div className="text-xs font-medium text-[#416666]">KYC Verified Profiles</div>
            </div>
            <div className="rounded-2xl bg-white border border-[#B8F2F6] px-6 py-4 shadow-sm">
              <div className="text-2xl font-bold text-[#017373]">6+</div>
              <div className="text-xs font-medium text-[#416666]">Major Indian Cities</div>
            </div>
            <div className="rounded-2xl bg-white border border-[#B8F2F6] px-6 py-4 shadow-sm">
              <div className="text-2xl font-bold text-[#017373]">24/7</div>
              <div className="text-xs font-medium text-[#416666]">Human + AI Moderation</div>
            </div>
          </div>
        </div>
      </section>

      {/* Company & Culture Visual Gallery (3 Cards) */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-12">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8FCFD] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#017373]">
              <Sparkles className="h-3.5 w-3.5 text-[#017373]" />
              Inside Crushzo
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-[#082F2F]">
              Our company &amp; culture
            </h2>
            <p className="text-sm sm:text-base text-[#416666]">
              A closer look at the spaces and teams powering Crushzo across India.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {COMPANY_GALLERY.map((item) => (
              <div
                key={item.title}
                className="group rounded-3xl bg-[#F2FDFE] border border-[#B8F2F6] overflow-hidden shadow-sm hover:shadow-xl transition-all"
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
                  <div className="relative z-10 flex items-center gap-2 text-xs font-semibold text-cyan-100">
                    <MapPin className="h-4 w-4" />
                    {item.badge}
                  </div>
                </div>

                <div className="p-6 space-y-2">
                  <h3 className="text-lg font-bold text-[#082F2F]">{item.title}</h3>
                  <p className="text-sm text-[#416666] leading-relaxed">{item.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="py-16 sm:py-24 bg-[#F2FDFE] border-t border-[#B8F2F6]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-12">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D6FAFD] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#017373]">
              <Users className="h-3.5 w-3.5 text-[#017373]" />
              Leadership &amp; Team
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-[#082F2F]">
              Meet the people behind Crushzo
            </h2>
            <p className="text-sm sm:text-base text-[#416666]">
              Product builders, safety specialists, and engineers dedicated to authentic
              connections.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="rounded-3xl bg-white border border-[#B8F2F6] p-6 shadow-sm text-center space-y-4 hover:border-[#00E4E8] transition-colors"
              >
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#017373] to-[#00E4E8] text-white font-display text-2xl shadow-md">
                  {member.initials}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#082F2F]">{member.name}</h3>
                  <p className="text-xs font-bold text-[#017373] mt-0.5">{member.role}</p>
                  <p className="text-[11px] text-[#416666] mt-1 inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {member.city}
                  </p>
                </div>
                <p className="text-xs sm:text-sm text-[#416666] leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Strip */}
      <section className="py-14 bg-white border-t border-[#B8F2F6]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-start gap-4 rounded-2xl bg-[#E8FCFD] border border-[#A7E3D4] p-6">
            <ShieldCheck className="h-7 w-7 text-[#017373] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-base font-bold text-[#082F2F]">Safety First, Always</h3>
              <p className="mt-1 text-sm text-[#416666]">
                Every decision we make starts with member safety—from mandatory 18+ KYC to
                instant in-app reporting.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4 rounded-2xl bg-[#E8FCFD] border border-[#A7E3D4] p-6">
            <Award className="h-7 w-7 text-[#017373] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-base font-bold text-[#082F2F]">Built for Real Chemistry</h3>
              <p className="mt-1 text-sm text-[#416666]">
                We optimize for meaningful conversations and compatible matches, not endless
                swiping.
              </p>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 mt-6 text-center text-sm text-[#416666]">
          Have general inquiries or partnership questions? Reach us at{" "}
          <a href="mailto:info@crushzo.com" className="font-bold text-[#017373] hover:underline">
            info@crushzo.com
          </a>
          .
        </div>
      </section>

      <FinalDownloadCta />
    </>
  );
}
