import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Safety Guidelines",
  description:
    "Crushzo Safety Guidelines: staying authentic, protecting Aadhaar/PAN/bank/OTP info, in-app Report/Block/Unmatch tools, and safe first meetings.",
};

const TOC = [
  { id: "sec-3-1", title: "3.1 Be Authentic & Respectful" },
  { id: "sec-3-2", title: "3.2 Protect Personal & Financial Info" },
  { id: "sec-3-3", title: "3.3 Use In-App Safety Tools" },
  { id: "sec-3-4", title: "3.4 Meeting in Person Safely" },
  { id: "sec-3-5", title: "3.5 Need Help?" },
];

export default function SafetyGuidelinesPage() {
  return (
    <LegalPageLayout
      title="Safety Guidelines"
      subtitle="Your safety is our top priority. Follow these guidelines to maintain a safe, authentic, and respectful experience on Crushzo."
      lastUpdated="December 3, 2026"
      badgeText="Trust & Safety"
      contactEmail="security@crushzo.com"
      toc={TOC}
    >
      <section id="sec-3-1" className="space-y-3">
        <h2>3.1 Be Authentic &amp; Respectful</h2>
        <ul>
          <li>Use genuine, recent photos of yourself and provide honest profile information.</li>
          <li>
            Complete Profile Verification (Government ID + live selfie) to help build a trusted
            community and earn a verified Trust Score badge.
          </li>
          <li>
            Treat every member with respect. Harassment, hate speech, unwanted sexual advances, and
            abusive language are strictly prohibited.
          </li>
        </ul>
      </section>

      <section id="sec-3-2" className="space-y-3">
        <h2>3.2 Protect Your Personal &amp; Financial Information</h2>
        <ul>
          <li>Keep conversations in the app until you feel comfortable and have established trust.</li>
          <li>
            Never share sensitive personal details—such as your home or work address,
            Aadhaar/PAN/bank details, or OTP verification codes—with matches.
          </li>
          <li>
            Never send money or financial assistance to anyone you meet on the app, regardless of
            the story or urgency. Report any financial solicitation immediately.
          </li>
        </ul>
      </section>

      <section id="sec-3-3" className="space-y-3">
        <h2>3.3 Use In-App Safety Tools</h2>
        <ul>
          <li>
            <strong>Report:</strong> If you encounter a fake profile, scammer, harassment, or
            inappropriate text/image/audio content, use the in-app Report feature to alert our
            moderation team with details.
          </li>
          <li>
            <strong>Block &amp; Unmatch:</strong> You can Block or Unmatch any user at any time.
            Blocking immediately prevents them from viewing your profile, sending messages, or
            appearing in your discovery feed or matches.
          </li>
        </ul>
      </section>

      <section id="sec-3-4" className="space-y-3">
        <h2>3.4 Meeting in Person Safely</h2>
        <ul>
          <li>
            <strong>Meet in a public place:</strong> Always choose a well-lit, populated public
            venue (such as a café or restaurant) for your first few meetings.
          </li>
          <li>
            <strong>Tell someone you trust:</strong> Share your plans, meeting location, and the
            name/profile of the person you are meeting with a friend or family member.
          </li>
          <li>
            <strong>Arrange your own transportation:</strong> Travel to and from the meeting
            independently so you can leave whenever you choose.
          </li>
          <li>
            <strong>Stay sober and alert:</strong> Keep your drink and personal belongings with you
            at all times.
          </li>
        </ul>
      </section>

      <section id="sec-3-5" className="space-y-3">
        <h2>3.5 Need Help?</h2>
        <p>
          If you experience an emergency or immediate physical danger, contact your local law
          enforcement or emergency services immediately. To report platform safety concerns,
          contact{" "}
          <a href="mailto:security@crushzo.com" className="font-bold text-[#017373] hover:underline">
            security@crushzo.com
          </a>
          .
        </p>
      </section>
    </LegalPageLayout>
  );
}
