import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Terms & Conditions — Crushzo 18+ Verified Dating App",
  description:
    "Crushzo Terms & Conditions covering 18+ eligibility, SMS OTP registration, acceptable conduct, user content license, Gold subscriptions, and liability.",
};

const TOC = [
  { id: "sec-2-1", title: "2.1 Acceptance of Terms" },
  { id: "sec-2-2", title: "2.2 Eligibility" },
  { id: "sec-2-3", title: "2.3 Account Registration & Security" },
  { id: "sec-2-4", title: "2.4 Acceptable Use & Conduct" },
  { id: "sec-2-5", title: "2.5 User Content & License" },
  { id: "sec-2-6", title: "2.6 Subscriptions & Paid Features" },
  { id: "sec-2-7", title: "2.7 Deactivation & Termination" },
  { id: "sec-2-8", title: "2.8 Disclaimers & Liability" },
  { id: "sec-2-9", title: "2.9 User Responsibility for Off-Platform Relationships" },
  { id: "sec-2-10", title: "2.10 Governing Law & Contact" },
];

export default function TermsOfUsePage() {
  return (
    <LegalPageLayout
      title="Terms & Conditions"
      subtitle="The rules and commitments governing your use of the Crushzo mobile applications and services."
      lastUpdated="December 3, 2026"
      contactEmail="privacy-policy@crushzo.com"
      toc={TOC}
    >
      <section id="sec-2-1" className="space-y-3">
        <h2>2.1 Acceptance of Terms</h2>
        <p>
          By downloading, accessing, or using Crushzo (the &ldquo;Service&rdquo;), you agree to
          be bound by these Terms & Conditions (&ldquo;Terms&rdquo;) and our Privacy Policy. If you do
          not agree to these Terms, do not use the Service.
        </p>
      </section>

      <section id="sec-2-2" className="space-y-3">
        <h2>2.2 Eligibility</h2>
        <p>
          You must be at least <strong>18+ years old</strong> to create an account or use the
          Service. By using the Service, you represent and warrant that:
        </p>
        <ul>
          <li>You are 18+ years of age or older.</li>
          <li>You are legally permitted to use the Service under the laws of your jurisdiction.</li>
          <li>
            You have not been previously banned or removed from the Service for violating these
            Terms or applicable law.
          </li>
        </ul>
      </section>

      <section id="sec-2-3" className="space-y-3">
        <h2>2.3 Account Registration &amp; Security</h2>
        <ul>
          <li>Accounts are registered using a valid mobile phone number verified via SMS OTP.</li>
          <li>
            You are responsible for maintaining the confidentiality of your device and OTP codes.
            Never share your OTP codes with anyone.
          </li>
          <li>
            You agree to provide accurate, truthful information (including your date of birth,
            photos, and identity verification details) and to keep your profile up to date.
          </li>
        </ul>
      </section>

      <section id="sec-2-4" className="space-y-3">
        <h2>2.4 Acceptable Use &amp; Community Conduct</h2>
        <p>You agree to use the Service lawfully and respectfully. You must not:</p>
        <ul>
          <li>Harass, bully, intimidate, stalk, threaten, or engage in hate speech against any user.</li>
          <li>
            Upload or send sexually explicit, non-consensual, violent, defamatory, or illegal
            content (in profiles, photos, or text/image/audio messages).
          </li>
          <li>
            Impersonate another person, use fake photos, or submit falsified Government ID
            documents during KYC verification.
          </li>
          <li>
            Solicit money, financial details, investments, or commercial promotions, or use the
            Service for spam, scams, or unauthorized commercial activity.
          </li>
          <li>
            Scrape, reverse-engineer, probe, or interfere with the Service&apos;s APIs, servers,
            or security mechanisms.
          </li>
        </ul>
      </section>

      <section id="sec-2-5" className="space-y-3">
        <h2>2.5 User Content &amp; License</h2>
        <p>
          You retain ownership of the photos, bio text, and messages you post (&ldquo;User
          Content&rdquo;). By posting User Content, you grant Crushzo a non-exclusive, worldwide,
          royalty-free license to host, display, resize, moderate, and transmit that content solely
          to operate, improve, and secure the Service.
        </p>
      </section>

      <section id="sec-2-6" className="space-y-3">
        <h2>2.6 Subscriptions &amp; Paid Features</h2>
        <ul>
          <li>
            The Service offers a Free Member tier and optional paid tiers (such as Gold / Premium),
            which may include unlimited likes, viewing profile viewers, advanced compatibility
            filters, and profile boosts.
          </li>
          <li>
            Pricing, billing cycles, auto-renewal terms, and cancellation instructions are
            disclosed at the point of purchase through the applicable app store (Apple App Store /
            Google Play) or payment processor.
          </li>
          <li>
            Except where required by law, subscription fees are non-refundable once a billing
            period has begun.
          </li>
        </ul>
      </section>

      <section id="sec-2-7" className="space-y-3">
        <h2>2.7 Account Deactivation, Suspension &amp; Termination</h2>
        <ul>
          <li>
            <strong>Voluntary Deactivation / Deletion:</strong> You may deactivate your account
            (with a 30-day reactivation window) or permanently delete it via SMS OTP confirmation
            in Settings.
          </li>
          <li>
            <strong>Termination by Us:</strong> We reserve the right to suspend or permanently
            terminate your account, without prior notice or refund, if you violate these Terms,
            fail verification checks, or engage in behavior that poses a risk to other users or
            the Service.
          </li>
        </ul>
      </section>

      <section id="sec-2-8" className="space-y-3">
        <h2>2.8 Disclaimers &amp; Limitation of Liability</h2>
        <ul>
          <li>
            <strong>No Background Checks Beyond Stated Verification:</strong> While we offer
            Government ID and selfie verification and Trust Scores, we do not conduct criminal
            background checks on users. You are solely responsible for your interactions on and off
            the Service.
          </li>
          <li>
            The Service is provided on an &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo; basis
            without warranties of any kind. To the maximum extent permitted by law, Crushzo shall
            not be liable for any indirect, incidental, special, or consequential damages arising
            from your use of the Service.
          </li>
        </ul>
      </section>

      <section id="sec-2-9" className="space-y-3">
        <h2>2.9 User Responsibility for Off-Platform Relationships</h2>
        <p>
          CRUSHZO only provides a platform for people to connect. Whether users are married,
          unmarried, or in different relationship circumstances, their decisions to enter
          relationships, meet, leave their household, or live together are their own. CRUSHZO does
          not control or take responsibility for users&rsquo; independent personal decisions or
          lawful activities outside the app, to the extent permitted by law.
        </p>
      </section>

      <section id="sec-2-10" className="space-y-3">
        <h2>2.10 Governing Law &amp; Contact</h2>
        <p>
          These Terms are governed by the laws of India. For legal notices or questions, contact{" "}
          <a href="mailto:privacy-policy@crushzo.com" className="font-bold text-[#017373] hover:underline">
            privacy-policy@crushzo.com  
          </a>
          .
        </p>
      </section>
    </LegalPageLayout>
  );
}
