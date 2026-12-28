import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Account Logout, Deactivation & Deletion Policy",
  description:
    "Learn how logging out, 30-day temporary account deactivation, and OTP-verified permanent account deletion work on Crushzo.",
};

const TOC = [
  { id: "logout", title: "7.1 Logout" },
  { id: "account-deactivation", title: "7.2 Account Deactivation" },
  { id: "permanent-deletion", title: "7.3 Permanent Account Deletion" },
  { id: "delete-without-app", title: "7.4 Delete Account Without the App" },
];

export default function AccountDeletionPolicyPage() {
  return (
    <LegalPageLayout
      title="Account Logout, Deactivation & Deletion Policy"
      subtitle="Clear guidelines explaining what happens to your session, profile visibility, and personal data when you log out, deactivate, or permanently delete your Crushzo account."
      lastUpdated="December 3, 2026"
      badgeText="Account & Data Policy"
      contactEmail="helpdesk@crushzo.com"
      toc={TOC}
    >
      <section id="logout" className="space-y-3">
        <h2>7.1 Logout</h2>
        <p>
          Users can log out of Crushzo at any time. Logging out only ends their current session.
          All account information and personal data remain stored in the database.
        </p>
      </section>

      <section id="account-deactivation" className="space-y-3">
        <h2>7.2 Account Deactivation</h2>
        <p>
          Users can temporarily deactivate their Crushzo account. Their profile will no longer be
          visible to other users. Account data will remain stored securely for{" "}
          <strong>30 days</strong>. If the user does not reactivate their account within 30 days,
          their account and associated personal data will be permanently deleted.
        </p>
      </section>

      <section id="permanent-deletion" className="space-y-3">
        <h2>7.3 Permanent Account Deletion</h2>
        <p>
          Users can request permanent account deletion by verifying an OTP sent to their
          registered mobile number. After successful OTP verification, their account and
          associated personal data will be permanently deleted, subject to legally required data
          retention. <strong>This action cannot be undone.</strong>
        </p>
      </section>

      <section id="delete-without-app" className="space-y-4">
        <h2>7.4 How to Delete Your Account Without the App</h2>
        <p>
          If you no longer have the Crushzo app installed, you can request permanent deletion of
          your account and associated data directly via email:
        </p>
        <ul>
          <li>
            <strong>Send an email to:</strong>{" "}
            <a
              href="mailto:support@crushzo.com?subject=Account%20Deletion%20Request"
              className="font-bold text-[#017373] hover:underline"
            >
              support@crushzo.com
            </a>
          </li>
          <li>
            <strong>Subject line:</strong> Account Deletion Request
          </li>
          <li>
            <strong>Include:</strong> Your registered mobile number (with country code, e.g.,{" "}
            <code>+91XXXXXXXXXX</code>) and full name on your profile.
          </li>
        </ul>

        <h3>What Happens Next:</h3>
        <ul>
          <li>We verify your request to protect your account from unauthorized deletion.</li>
          <li>
            Your account is deactivated immediately and permanently deleted along with your profile
            information, photos, matches, messages, and KYC verification data after the
            retention/grace period (unless legally required to retain specific records).
          </li>
          <li>You will receive a confirmation email once deletion is complete.</li>
        </ul>
      </section>
    </LegalPageLayout>
  );
}
