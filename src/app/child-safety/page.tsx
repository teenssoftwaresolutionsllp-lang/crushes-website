import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Child Safety",
  description:
    "Crushzo Child Safety policy: strict 18+ age requirement, zero tolerance for CSAE/CSAM, automated + human moderation, NCMEC reporting, and urgent reporting.",
};

const TOC = [
  { id: "sec-5-1", title: "5.1 Strict 18+ Age Requirement" },
  { id: "sec-5-2", title: "5.2 Zero Tolerance for CSAE & CSAM" },
  { id: "sec-5-3", title: "5.3 Detection, Enforcement & Reporting" },
  { id: "sec-5-4", title: "5.4 Report a Child Safety Concern" },
];

export default function ChildSafetyPage() {
  return (
    <LegalPageLayout
      title="Child Safety"
      subtitle="Crushzo is strictly an adults-only (18+) platform. We maintain a zero-tolerance policy toward Child Sexual Abuse and Exploitation (CSAE) and Child Sexual Abuse Material (CSAM)."
      lastUpdated="December 3, 2026"
      badgeText="Child Safety Standards"
      contactEmail="security@crushzo.com"
      toc={TOC}
    >
      <section id="sec-5-1" className="space-y-3">
        <h2>5.1 Strict 18+ Age Requirement</h2>
        <ul>
          <li>No person under the age of 18 is permitted to register, access, or use Crushzo.</li>
          <li>
          <strong>We collect date-of-birth information during onboarding and enforce age restrictions
            alongside identity verification (Government ID and live selfie checks). Any account
            suspected of belonging to a minor is immediately suspended and terminated.</strong> 
          </li>
        </ul>
      </section>

      <section id="sec-5-2" className="space-y-3">
        <h2>5.2 Zero Tolerance for CSAE &amp; CSAM</h2>
        <p>We strictly prohibit:</p>
        <ul>
          <li>
            Any content depicting, promoting, soliciting, or facilitating Child Sexual Abuse
            Material (CSAM) or Child Sexual Abuse and Exploitation (CSAE) in profile photos, bios,
            text, images, or audio messages.
          </li>
          <li>Grooming, sextortion, trafficking, or any attempt to contact or exploit minors.</li>
        </ul>
      </section>

      <section id="sec-5-3" className="space-y-3">
        <h2>5.3 Detection, Enforcement &amp; Reporting</h2>
        <ul>
          <li>
            We use a combination of automated media validation, user reporting tools, and human
            moderation to detect and remove prohibited content and accounts.
          </li>
          <li>
            Confirmed violations result in immediate permanent account termination and preservation
            of relevant records for law enforcement.
          </li>
          <li>
            We report all apparent CSAM/CSAE incidents to the appropriate national and
            international authorities (such as the National Center for Missing &amp; Exploited
            Children (NCMEC) and local law enforcement agencies) as required by law.
          </li>
        </ul>
      </section>

      <section id="sec-5-4" className="space-y-3">
        <h2>5.4 How to Report a Child Safety Concern</h2>
        <p>
          If you encounter any profile, message, or behavior involving a minor or suspected
          CSAE/CSAM:
        </p>
        <ul>
          <li>Use the in-app Report button immediately, and/or</li>
          <li>
            Email our Child Safety Team directly at{" "}
            <a
              href="mailto:security@crushzo.com?subject=URGENT%3A%20Child%20Safety%20Report"
              className="font-bold text-[#017373] hover:underline"
            >
              security@crushzo.com
            </a>{" "}
            with the subject line <strong>&ldquo;URGENT: Child Safety Report&rdquo;</strong>.
          </li>
        </ul>
      </section>
    </LegalPageLayout>
  );
}
