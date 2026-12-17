import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Settings,
} from "lucide-react";
import { INDUSTRIES, getIndustryBySlug } from "@/data/industries";
import { SITE } from "@/data/site";
import { ServiceJsonLd } from "@/components/JsonLd";
import { QuickCallbackBox } from "@/components/QuickCallbackBox";
import { FinalCtaBanner } from "@/components/FinalCtaBanner";

export async function generateStaticParams() {
  return INDUSTRIES.map((ind) => ({ slug: ind.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) {
    return { title: "Industry Not Found" };
  }
  return {
    title: industry.seoTitle,
    description: industry.seoDescription,
    keywords: industry.keywords,
    openGraph: {
      title: industry.seoTitle,
      description: industry.seoDescription,
      url: `${SITE.url}/industries/${industry.slug}`,
    },
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  const waMessage = encodeURIComponent(
    `Hello Techbird Labs, I am interested in software / digital solutions for ${industry.name}.`
  );

  return (
    <>
      <ServiceJsonLd
        name={`${industry.name} Management Software`}
        description={industry.seoDescription}
        url={`${SITE.url}/industries/${industry.slug}`}
      />

      {/* Hero */}
      <section className="bg-navy py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/industries"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-beige hover:text-orange-soft transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Industries</span>
          </Link>

          <h1 className="mt-4 font-heading text-3xl sm:text-5xl font-bold max-w-3xl">
            Custom Software for {industry.name} in Pune &amp; PCMC
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed">
            {industry.heroSubtitle}
          </p>

          <div className="mt-7 flex flex-wrap gap-3.5">
            <Link
              href={`/contact?businessType=${encodeURIComponent(industry.name)}#enquiry-form`}
              className="inline-flex items-center gap-2 rounded-xl bg-orange-cta px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-orange-hover transition-colors"
            >
              <span>Request a Free Sample</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={`https://wa.me/${SITE.phoneRaw}?text=${waMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B6E5C] px-5 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-[#075E54] transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp About {industry.shortLabel}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Pain Points vs Features */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12">
          {/* Pain Points */}
          <div className="lg:col-span-5 rounded-3xl border border-red-100 bg-red-50/40 p-6 sm:p-8">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-cta">
              Common Bottlenecks We Solve
            </span>
            <h2 className="mt-2 font-heading text-2xl font-bold text-navy">
              Challenges {industry.name} Face Daily
            </h2>
            <ul className="mt-5 space-y-4">
              {industry.painPoints.map((pain) => (
                <li key={pain} className="flex items-start gap-3 text-sm text-ink leading-relaxed">
                  <AlertCircle className="h-5 w-5 text-orange-cta shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{pain}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Features */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-orange-cta">
                Tailored Feature Modules
              </span>
              <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-bold text-navy">
                What We Build for Your {industry.shortLabel} Workflow
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {industry.features.map((feat, idx) => (
                <div
                  key={feat.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <CheckCircle2 className="h-5 w-5 text-orange-cta" aria-hidden="true" />
                    <span className="font-heading text-base font-bold text-beige">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-3 font-heading text-lg font-bold text-navy">
                    {feat.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it works summary */}
      <section className="bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-navy p-8 sm:p-10 text-white">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-soft">
              Sample-First Rollout
            </span>
            <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-bold">
              How We Launch Software for {industry.name}
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {industry.howItWorksSummary.map((step, idx) => (
                <div
                  key={step}
                  className="rounded-2xl border border-white/15 bg-white/5 p-5"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-orange-cta text-xs font-bold text-white">
                    0{idx + 1}
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-slate-100">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Industry FAQ + Custom Software Card */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-5">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
              Frequently Asked Questions — {industry.name}
            </h2>
            <div className="space-y-4">
              {industry.faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                >
                  <h3 className="font-heading text-base font-bold text-navy">{faq.q}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA inside industry page */}
          <div className="rounded-3xl bg-orange-cta p-8 text-white flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-heading text-2xl font-bold">{industry.ctaHeading}</h2>
              <p className="mt-1 text-sm text-white/90">
                Book a 20-minute walkthrough with our Pune / PCMC team.
              </p>
            </div>
            <Link
              href={`/contact?tab=demo&businessType=${encodeURIComponent(industry.name)}#enquiry-form`}
              className="inline-flex items-center gap-2 rounded-xl bg-navy px-6 py-3 text-sm font-semibold text-white hover:bg-navy-dark transition-colors shrink-0"
            >
              <span>Book Free Demo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Quick Inline Callback Box for direct SEO visitors */}
          <QuickCallbackBox
            title={`Get a Free ${industry.shortLabel} Sample & Call`}
            subtitle="Enter your name and number—we will show you a sample screen tailored to your workflow."
            defaultBusinessType={industry.name}
            defaultService={`${industry.name} Software`}
            sourcePage={`/industries/${industry.slug}`}
          />

          {/* "Your business not listed? We build custom software" card */}
          <div className="rounded-2xl border border-beige bg-beige-light p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-white shrink-0">
                <Settings className="h-5 w-5 text-orange-soft" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-navy">
                  Your business not listed? We build custom software.
                </h3>
                <p className="text-xs sm:text-sm text-muted">
                  Explore all 9 local industries or tell us about your unique operational requirements.
                </p>
              </div>
            </div>
            <Link
              href="/industries"
              className="text-sm font-semibold text-navy underline hover:text-orange-cta shrink-0"
            >
              View All Industries →
            </Link>
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
