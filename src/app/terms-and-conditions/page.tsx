import React from "react";
import type { Metadata } from "next";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and conditions for using ${SITE.name} (${SITE.website}) services and website.`,
};

export default function TermsPage() {
  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-navy">
          Terms &amp; Conditions
        </h1>
        <p className="text-sm text-muted">Last updated: December 2026</p>

        <div className="space-y-5 text-sm sm:text-base leading-relaxed text-ink">
          <p>
            By accessing <strong>{SITE.website}</strong> or submitting an enquiry to{" "}
            <strong>{SITE.name}</strong> ({SITE.location}), you agree to these terms.
          </p>
          <h2 className="font-heading text-xl font-bold text-navy pt-2">
            1. Enquiries &amp; Proposals
          </h2>
          <p>
            This website is an enquiry and consultation platform (no online shopping cart or automated payment checkout). Formal project pricing, timelines, and deliverables are confirmed in a mutually agreed written scope document after requirement discovery and sample review.
          </p>
          <h2 className="font-heading text-xl font-bold text-navy pt-2">
            2. Sample Prototypes &amp; Intellectual Property
          </h2>
          <p>
            Initial drafts, mockups, and sample prototypes shared during consultation remain the intellectual property of {SITE.name} until a project engagement is formally approved.
          </p>
          <h2 className="font-heading text-xl font-bold text-navy pt-2">
            3. Jurisdiction
          </h2>
          <p>
            Any disputes arising out of engagements with {SITE.name} shall be governed by the laws of India with jurisdiction in Pune, Maharashtra.
          </p>
          <p>
            Questions? Contact{" "}
            <a href={SITE.emailHref} className="font-semibold text-orange-cta underline">
              {SITE.email}
            </a>{" "}
            or {SITE.phoneDisplay}.
          </p>
        </div>
      </div>
    </section>
  );
}
