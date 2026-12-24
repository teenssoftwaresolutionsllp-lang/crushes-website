import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Crushzo Privacy Policy explaining how we collect, use, store, share, and delete your data across our iOS, Android, and web services.",
};

const TOC = [
  { id: "sec-1-1", title: "1.1 Introduction" },
  { id: "sec-1-2", title: "1.2 Information We Collect" },
  { id: "sec-1-3", title: "1.3 How We Use Your Information" },
  { id: "sec-1-4", title: "1.4 How We Share Your Information" },
  { id: "sec-1-5", title: "1.5 Data Security & Storage" },
  { id: "sec-1-6", title: "1.6 Data Retention & Account Deletion" },
  { id: "sec-1-7", title: "1.7 Your Rights & Contact" },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      subtitle="How Crushzo collects, uses, stores, shares, and deletes your personal data transparently."
      lastUpdated="December 3, 2026"
      contactEmail="privacy-policy@crushzo.com"
      toc={TOC}
    >
      <section id="sec-1-1" className="space-y-3">
        <h2>1.1 Introduction</h2>
        <p>
          Welcome to Crushzo (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;). We are
          committed to protecting your privacy and handling your personal data transparently. This
          Privacy Policy explains how we collect, use, store, share, and delete your information
          when you use our mobile applications (iOS and Android) and web application (collectively,
          the &ldquo;Service&rdquo;).
        </p>
      </section>

      <section id="sec-1-2" className="space-y-4">
        <h2>1.2 Information We Collect</h2>
        <p>Based on the features of our Service, we collect the following categories of data:</p>

        <h3>1. Account &amp; Authentication Data</h3>
        <ul>
          <li>
            Mobile phone number (including country code, e.g., <code>+91</code>) used for SMS
            One-Time Password (OTP) login and account deletion verification.
          </li>
          <li>
            Authentication tokens (access and refresh tokens) stored securely on your device to
            keep you signed in.
          </li>
        </ul>

        <h3>2. Profile &amp; Onboarding Information</h3>
        <ul>
          <li>
            <strong>Basic Identity:</strong> Name, date of birth (to verify 18+ eligibility and
            display age), gender, and height.
          </li>
          <li>
            <strong>Location Data:</strong> City, state, country, and geographic coordinates
            (latitude, longitude) selected via popular city lists or location search (powered by
            Google Places autocomplete).
          </li>
          <li>
            <strong>Education &amp; Career:</strong> Education level, qualification,
            profession/occupation, company name, and income range.
          </li>
          <li>
            <strong>Personal &amp; Lifestyle Preferences:</strong> Bio/about text, religion, food
            preferences, drinking and smoking habits, relationship status, relationship intentions
            (&ldquo;looking for&rdquo;), languages spoken, interests, vibes, and nature traits.
          </li>
          <li>
            <strong>Discovery Preferences:</strong> Preferred age range, maximum distance (
            <code>maxDistanceKm</code>), preferred genders, preferred interests,
            religion/community preferences, and verified-only filter settings.
          </li>
        </ul>

        <h3>3. Photos, Media &amp; Identity Verification (KYC)</h3>
        <ul>
          <li>
            <strong>Profile Photos:</strong> Up to four (4) profile photos uploaded from your
            device gallery or camera. Your primary profile photo undergoes automated face-presence
            and selfie-matching validation.
          </li>
          <li>
            <strong>Government ID &amp; Selfie Verification:</strong> If you complete identity
            verification, we collect your selected government ID type (e.g., Aadhaar Card, PAN,
            Passport, or Driving License), an image of the document, and a live selfie. These are
            processed solely to verify authenticity, detect faces, prevent fake accounts, and
            compute your verified/KYC status and Trust Score.
          </li>
        </ul>

        <h3>4. Interactions, Matching &amp; Communications</h3>
        <ul>
          <li>
            <strong>Activity Data:</strong> Swipes (like, dislike, superlike), mutual matches,
            likes sent and received, profile views, unmatches, blocks, and user reports (including
            report reason and details).
          </li>
          <li>
            <strong>Messages:</strong> Text messages, images, and audio messages exchanged with
            other users, along with read receipts and timestamps.
          </li>
        </ul>

        <h3>5. Subscription &amp; Notification Preferences</h3>
        <ul>
          <li>
            Membership tier status (e.g., Free Member or Gold/Premium subscription status).
          </li>
          <li>
            Notification preferences (push notifications, new matches, messages, likes, profile
            views, reminders, and promotions).
          </li>
        </ul>

        <h3>6. Device &amp; Technical Information</h3>
        <ul>
          <li>
            Device platform (iOS, Android, or web), app version, and network/diagnostic metadata
            required to deliver API requests securely.
          </li>
        </ul>
      </section>

      <section id="sec-1-3" className="space-y-3">
        <h2>1.3 How We Use Your Information</h2>
        <p>We use your information to:</p>
        <ul>
          <li>Create, authenticate, and maintain your account via SMS OTP.</li>
          <li>
            Build your dating profile and calculate compatibility and Trust Scores using your
            interests, values, lifestyle preferences, and verification status.
          </li>
          <li>
            Provide discovery feeds, categorized recommendations (e.g., active users, near you,
            similar interests, same religion, recently active), and location-based matching.
          </li>
          <li>Enable real-time messaging (text, image, and audio) and pre-match message controls.</li>
          <li>
            Enforce community safety through automated photo/document validation, human
            moderation, blocking, and reporting.
          </li>
          <li>
            Manage Free and Premium/Gold subscriptions and deliver requested push notifications.
          </li>
          <li>Comply with applicable laws, prevent fraud, and respond to lawful requests.</li>
        </ul>
        <p className="font-semibold text-[#082F2F]">
          We never sell your personal data to third parties.
        </p>
      </section>

      <section id="sec-1-4" className="space-y-3">
        <h2>1.4 How We Share Your Information</h2>
        <ul>
          <li>
            <strong>With Other Users:</strong> Your public profile details (name, age, height,
            city/distance, bio, photos, education/profession, interests, lifestyle tags, online
            status, and verification/Trust Score badge) are visible to other users in discovery,
            categories, likes, matches, and profile viewers. Your phone number and Government ID
            documents are never shown to other users.
          </li>
          <li>
            <strong>Service Providers:</strong> We share limited data with trusted infrastructure
            providers (such as cloud hosting/storage, SMS OTP delivery gateways, and Google Places
            API for location autocomplete) under strict confidentiality and data-processing
            obligations.
          </li>
          <li>
            <strong>Legal &amp; Safety Disclosures:</strong> We may disclose information if
            required by law, court order, or government authority, or when necessary to protect
            the safety, rights, or property of our users and the public (including reporting child
            safety violations).
          </li>
        </ul>

        <h3>Third-Party Service Providers</h3>
        <p>
          To operate Crushzo safely and reliably, we share only the necessary data with the
          following trusted third-party service providers:
        </p>
        <ol className="space-y-3">
          <li>
            <strong>AWS Rekognition (Amazon Web Services)</strong>
            <ul className="!list-[circle] pl-5 mt-1.5 space-y-1">
              <li>
                <strong>Purpose:</strong> Live selfie verification, Government ID face/document
                verification (18+ KYC), and content moderation.
              </li>
              <li>
                <strong>Data processed:</strong> Uploaded selfie, Government ID image, and profile
                photos.
              </li>
            </ul>
          </li>
          <li>
            <strong>Cloudinary</strong>
            <ul className="!list-[circle] pl-5 mt-1.5 space-y-1">
              <li>
                <strong>Purpose:</strong> Secure cloud storage and delivery of profile photos and
                verification images.
              </li>
              <li>
                <strong>Data processed:</strong> Uploaded images and media files.
              </li>
            </ul>
          </li>
          <li>
            <strong>Sightengine</strong>
            <ul className="!list-[circle] pl-5 mt-1.5 space-y-1">
              <li>
                <strong>Purpose:</strong> Automated detection of AI-generated, deepfake, or heavily
                altered profile photos to protect community authenticity.
              </li>
              <li>
                <strong>Data processed:</strong> Uploaded profile photos.
              </li>
            </ul>
          </li>
          <li>
            <strong>Agora</strong>
            <ul className="!list-[circle] pl-5 mt-1.5 space-y-1">
              <li>
                <strong>Purpose:</strong> Real-time in-app voice and video calling.
              </li>
              <li>
                <strong>Data processed:</strong> Audio/video streams during active calls and call
                session metadata (Crushzo does not record calls).
              </li>
            </ul>
          </li>
          <li>
            <strong>Firebase Cloud Messaging (Google) &amp; Expo Push Service</strong>
            <ul className="!list-[circle] pl-5 mt-1.5 space-y-1">
              <li>
                <strong>Purpose:</strong> Delivering push notifications for new messages, likes,
                matches, and incoming calls.
              </li>
              <li>
                <strong>Data processed:</strong> Device push notification token and notification
                metadata.
              </li>
            </ul>
          </li>
          <li>
            <strong>MSG91</strong>
            <ul className="!list-[circle] pl-5 mt-1.5 space-y-1">
              <li>
                <strong>Purpose:</strong> Sending one-time password (OTP) SMS messages for mobile
                number login and account verification.
              </li>
              <li>
                <strong>Data processed:</strong> Phone number and OTP message.
              </li>
            </ul>
          </li>
          <li>
            <strong>Google Maps Platform (Google)</strong>
            <ul className="!list-[circle] pl-5 mt-1.5 space-y-1">
              <li>
                <strong>Purpose:</strong> Location search and autocomplete so users can select
                their city/location.
              </li>
              <li>
                <strong>Data processed:</strong> Location search text and selected location
                coordinates/city.
              </li>
            </ul>
          </li>
        </ol>
        <p>
          Each provider processes data strictly to provide its service to Crushzo and is subject to
          its own security and privacy standards.
        </p>
      </section>

      <section id="sec-1-5" className="space-y-3">
        <h2>1.5 Data Security &amp; Storage</h2>
        <ul>
          <li>
            All data transmitted between your device and our servers is encrypted using
            industry-standard <strong>TLS/SSL</strong> protocols.
          </li>
          <li>
            Photos, chat media, and sensitive verification records are stored in encrypted cloud
            storage with multi-layered access controls.
          </li>
          <li>Authentication sessions use short-lived access tokens and refresh tokens.</li>
        </ul>
      </section>

      <section id="sec-1-6" className="space-y-3">
        <h2>1.6 Data Retention &amp; Account Deletion</h2>
        <ul>
          <li>
            <strong>Active Accounts:</strong> We retain your data while your account remains
            active.
          </li>
          <li>
            <strong>Account Deactivation:</strong> If you deactivate your account, your profile is
            hidden from discovery. You may reactivate your account by logging in within{" "}
            <strong>30 days</strong>; otherwise, your account is scheduled for permanent deletion.
          </li>
          <li>
            <strong>Permanent Account Deletion:</strong> You can permanently delete your account at
            any time via <strong>Settings → Deactivate &amp; Delete Account</strong> after
            confirming via SMS OTP. Upon confirmation, your account, profile data, and associated
            media are permanently deleted or queued for immediate media cleanup, except where
            retention is required by law or for fraud/safety enforcement.
          </li>
        </ul>
      </section>

      <section id="sec-1-7" className="space-y-3">
        <h2>1.7 Your Rights &amp; Contact</h2>
        <p>
          Depending on your jurisdiction, you may have the right to access, correct, export, or
          delete your personal data, and to withdraw consent for optional notifications.
        </p>
        <p>
          For privacy inquiries or data requests, contact our Privacy Team / Grievance Officer at{" "}
          <a href="mailto:privacy-policy@crushzo.com" className="font-bold text-[#017373] hover:underline">
            privacy-policy@crushzo.com
          </a>
          .
        </p>
      </section>
    </LegalPageLayout>
  );
}
