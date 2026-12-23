import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Hiring Scam Public Notice",
  description:
    "Crushzo Hiring Scam Public Notice: we never charge employment fees and only communicate from @crushzo.com email addresses.",
};

const TOC = [
  { id: "sec-4-1", title: "4.1 No Fees for Employment" },
  { id: "sec-4-2", title: "4.2 Official Communication Channels" },
  { id: "sec-4-3", title: "4.3 Verify & Report a Hiring Scam" },
];

export default function HiringScamNoticePage() {
  return (
    <LegalPageLayout
      title="Hiring Scam Public Notice"
      subtitle="Crushzo issues this public notice to warn job seekers and the general public against fraudulent recruitment and hiring scams conducted in our name."
      lastUpdated="December 3, 2026"
      badgeText="Public Notice"
      contactEmail="helpdesk@crushzo.com  "
      toc={TOC}
    >
      <section id="sec-4-1" className="space-y-3">
        <h2>4.1 No Fees for Employment</h2>
        <div className="rounded-2xl bg-[#E8FCFD] border border-[#A7E3D4] p-5 text-sm text-[#082F2F]">
          <strong>Important:</strong> Crushzo never charges any application fee, registration fee,
          security deposit, training fee, background-check fee, or equipment fee at any stage of
          our hiring process.
        </div>
        <ul>
          <li>
            Crushzo never charges any application fee, registration fee, security deposit,
            training fee, background-check fee, or equipment fee at any stage of our hiring
            process.
          </li>
          <li>
            We do not ask candidates to purchase software, gift cards, cryptocurrency, or hardware,
            nor do we request bank account PINs, UPI approvals, or OTPs.
          </li>
        </ul>
      </section>

      <section id="sec-4-2" className="space-y-3">
        <h2>4.2 Official Communication Channels</h2>
        <ul>
          <li>
            Legitimate recruitment communications from us come only from official company email
            addresses ending in <code>@crushzo.com</code> (never from free webmail accounts such
            as <code>@gmail.com</code>, <code>@yahoo.com</code>, or <code>@outlook.com</code>, or
            unsolicited WhatsApp/Telegram messages).
          </li>
          <li>
            Official job openings are listed solely on our authorized careers page and verified
            recruiting partners.
          </li>
        </ul>
      </section>

      <section id="sec-4-3" className="space-y-3">
        <h2>4.3 How to Verify &amp; Report a Hiring Scam</h2>
        <p>
          If you receive a suspicious job offer, interview invitation, or payment request claiming
          to represent Crushzo:
        </p>
        <ol>
          <li>Do not pay money, share financial details, or click suspicious links.</li>
          <li>Preserve screenshots, email headers, phone numbers, and chat logs.</li>
          <li>
            Forward the details to{" "}
            <a href="mailto:helpdesk@crushzo.com  " className="font-bold text-[#017373] hover:underline">
              helpdesk@crushzo.com
            </a>{" "}
            or{" "}
            <a href="mailto:legal@crushzo.com" className="font-bold text-[#017373] hover:underline">
              info@crushzo.com  
            </a>{" "}
            so we can investigate and take action, and report the incident to your local
            cybercrime authority.
          </li>
        </ol>
      </section>
    </LegalPageLayout>
  );
}
