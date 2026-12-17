import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, PenTool } from "lucide-react";
import { DESIGN_GALLERY, GRAPHIC_DESIGN_SERVICES } from "@/data/services";
import { SITE } from "@/data/site";
import { ServiceJsonLd } from "@/components/JsonLd";
import { DesignGalleryLightbox } from "@/components/DesignGalleryLightbox";
import { QuickCallbackBox } from "@/components/QuickCallbackBox";
import { FinalCtaBanner } from "@/components/FinalCtaBanner";

export const metadata: Metadata = {
  title: "Graphic Design & Branding in Pune & PCMC | Logos, Profiles, Catalogues",
  description:
    "Corporate graphic design & branding in Pune & PCMC: Company Profile, Logo, Brand Identity, Brochure, Visiting Card, Product Catalogue, Social Media Creatives, and Presentation Design.",
};

export default function GraphicDesignPage() {
  return (
    <>
      <ServiceJsonLd
        name="Graphic Design & Corporate Branding"
        description="Company Profile, Logo, Brand Identity, Brochure, Visiting Card, Product Catalogue, Social Media Creatives, and Presentation Design in Pune & PCMC."
        url={`${SITE.url}/graphic-design`}
      />

      <section className="bg-navy py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-wider text-orange-soft">
            Graphic Design &amp; Branding
          </span>
          <h1 className="mt-3 font-heading text-3xl sm:text-5xl font-bold max-w-3xl">
            Make Your Local Brand Look Sharp, Credible &amp; Ready for Bigger Clients
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed">
            Whether you are pitching an industrial buyer with a Company Profile PDF, printing a Product Catalogue, or launching a fresh logo, we design clean assets built for both print and WhatsApp sharing.
          </p>
          <div className="mt-7">
            <Link
              href="/contact?services=Graphic%20Design%20%26%20Branding#enquiry-form"
              className="inline-flex items-center gap-2 rounded-xl bg-orange-cta px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-orange-hover transition-colors"
            >
              <span>Request Design Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8 Design Deliverables */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-cta">
              8 Core Deliverables
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy">
              Everything Your Sales &amp; Marketing Team Needs
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {GRAPHIC_DESIGN_SERVICES.map((item) => (
              <article
                key={item.number}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-beige-light">
                    <PenTool className="h-5 w-5 text-orange-cta" aria-hidden="true" />
                  </div>
                  <span className="font-heading text-xl font-bold text-beige">
                    {item.number}
                  </span>
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  {item.description}
                </p>
                <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3">
                  {item.deliverables.map((del) => (
                    <li key={del} className="flex items-start gap-2 text-xs text-ink">
                      <CheckCircle2 className="h-3.5 w-3.5 text-orange-cta shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Gallery with Lightbox */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-cta">
              Sample Gallery
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy">
              Preview Design Layouts (Click Any Card to Expand)
            </h2>
            <p className="mt-2 text-sm text-muted">
              Sample placeholder layouts ready to be replaced with your client artwork in{" "}
              <code className="rounded bg-white px-1.5 py-0.5 text-xs border border-slate-200">
                public/images/design/
              </code>
              .
            </p>
          </div>

          <DesignGalleryLightbox items={DESIGN_GALLERY} />

          <div className="mt-12">
            <QuickCallbackBox
              title="Need a Company Profile, Logo or Product Catalogue?"
              subtitle="Drop your number and we will share sample formats & turnaround timelines."
              defaultService="Graphic Design & Branding"
              sourcePage="/graphic-design"
            />
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
