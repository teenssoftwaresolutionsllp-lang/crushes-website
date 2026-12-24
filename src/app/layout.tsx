import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import "./globals.css";
import { DownloadModalProvider } from "@/components/DownloadModalContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-dm-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://crushzo.com"),
  title: {
    default: "CrushZo — Verified 18+ Dating App | Real People, Real Connections",
    template: "%s | CrushZo",
  },
  icons: {
    icon: "/crushzo-icon-v2.png",
    apple: "/crushzo-icon-v2.png",
  },
  description:
    "Find your perfect match on Crushzo, India's KYC-verified 18+ dating app. Government ID + live selfie verification, Trust Scores, and meaningful city-first connections on iOS and Android.",
  keywords: [
    "Crushzo",
    "verified dating app",
    "18+ dating app India",
    "KYC verified dating",
    "safe dating app",
    "Crushzo Gold",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://crushzo.com",
    siteName: "CrushZo",
    title: "CrushZo — Verified 18+ Dating App | Real People, Real Connections",
    description:
      "Verified profiles, real people. Meet 18+ KYC-verified singles across India with Trust Scores and smart compatibility matching.",
  },
  twitter: {
    card: "summary_large_image",
    title: "CrushZo — Verified 18+ Dating App",
    description:
      "Verified profiles, real people. Download Crushzo on iOS and Android.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${dmSerif.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#082F2F] antialiased selection:bg-[#D6FAFD] selection:text-[#115E59]">
        <DownloadModalProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </DownloadModalProvider>
      </body>
    </html>
  );
}
