import React from "react";
import type { Metadata } from "next";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${SITE.name} (${SITE.website}) in Pune / PCMC, Maharashtra.`,
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-navy">
          Privacy Policy
        </h1>
        <p className="text-sm text-muted">Last updated: December 2026</p>

        <div className="space-y-5 text-sm sm:text-base leading-relaxed text-ink">
          <p>
            <strong>{SITE.name}</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) respects the privacy of business owners and visitors using{" "}
            <strong>{SITE.website}</strong>.
          </p>
          <h2 className="font-heading text-xl font-bold text-navy pt-2">
            1. Information We Collect
          </h2>
          <p>
            When you submit a quote request, book a free demo, or unlock our Company Profile PDF, we collect only the contact and business details you provide—such as your name, phone/WhatsApp number, email address, business category, and project notes.
          </p>
          <h2 className="font-heading text-xl font-bold text-navy pt-2">
            2. How We Use Your Information
          </h2>
          <p>
            Your information is used strictly to respond to your enquiry, prepare sample software prototypes or quotations, schedule demos, and send requested company brochures. We never sell or rent your contact details to third parties.
          </p>
          <h2 className="font-heading text-xl font-bold text-navy pt-2">
            3. Cookies &amp; Analytics
          </h2>
          <p>
            We use essential browser storage for your language selection (English/Marathi) and cookie consent choice. Optional Google Analytics 4 or Meta Pixel tracking may measure form submissions and page performance when configured.
          </p>
          <h2 className="font-heading text-xl font-bold text-navy pt-2">
            4. Contact for Data Requests
          </h2>
          <p>
            To update or delete your enquiry details from our records, email{" "}
            <a href={SITE.emailHref} className="font-semibold text-orange-cta underline">
              {SITE.email}
            </a>{" "}
            or call/WhatsApp{" "}
            <a href={SITE.phoneHref} className="font-semibold text-navy underline">
              {SITE.phoneDisplay}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
