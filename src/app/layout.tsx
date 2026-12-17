import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SITE } from "@/data/site";
import { LanguageProvider } from "@/components/LanguageContext";
import { RecaptchaProvider } from "@/components/RecaptchaProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { MobileActionBar } from "@/components/MobileActionBar";
import { CookieConsent } from "@/components/CookieConsent";
import { LocalBusinessJsonLd } from "@/components/JsonLd";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Techbird Labs | Custom Business Software, Websites & Digital Marketing in Pune & PCMC",
    template: "%s | Techbird Labs",
  },
  description:
    "Techbird Labs is an IT company in Pune / PCMC, Maharashtra building custom business software, ERP, school & construction systems, digital marketing, and graphic design.",
  keywords: [
    "software company in Pune",
    "custom software development PCMC",
    "ERP for small business Pune",
    "school management software Pune",
    "digital marketing PCMC",
    "business website Pune",
    "Techbird Labs",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    siteName: SITE.name,
    title: "Techbird Labs — Software That Runs Your Business, Built Around Your Needs",
    description:
      "Custom software, business websites, local digital marketing, and brand design for small and mid-size businesses in Pune & PCMC.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Techbird Labs | Custom Business Software in Pune & PCMC",
    description: SITE.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/images/techbird-labs-logo.png",
    apple: "/images/techbird-labs-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-orange-cta focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>

        <LocalBusinessJsonLd />
        <AnalyticsScripts />

        <LanguageProvider>
          <RecaptchaProvider>
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <div className="h-14 md:hidden" aria-hidden="true" />
            <WhatsAppButton />
            <MobileActionBar />
            <CookieConsent />
          </RecaptchaProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
