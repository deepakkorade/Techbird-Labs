import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, Globe, GraduationCap, HardHat, Settings } from "lucide-react";
import { SOFTWARE_SECTIONS, type SoftwareDomainSection } from "@/data/services";
import { SITE } from "@/data/site";
import { ServiceJsonLd } from "@/components/JsonLd";
import { CostEstimator } from "@/components/CostEstimator";
import { FinalCtaBanner } from "@/components/FinalCtaBanner";

export const metadata: Metadata = {
  title: "Custom Software Solutions & ERP in Pune & PCMC",
  description:
    "Custom software development in Pune & PCMC for Mechanical/Manufacturing (ERP, Inventory, Production, CRM, Employee Management), Schools, Tuition Classes, Construction & Business Websites.",
  keywords: [
    "ERP for small business Pune",
    "manufacturing software PCMC",
    "school management software Pune",
    "construction software Pune",
    "custom software company Pune",
  ],
};

function SectionIcon({ icon }: { icon: SoftwareDomainSection["icon"] }) {
  const cls = "h-6 w-6 text-orange-soft";
  switch (icon) {
    case "gear":
      return <Settings className={cls} aria-hidden="true" />;
    case "graduation":
      return <GraduationCap className={cls} aria-hidden="true" />;
    case "helmet":
      return <HardHat className={cls} aria-hidden="true" />;
    case "globe":
      return <Globe className={cls} aria-hidden="true" />;
    case "hotel":
      return <Building2 className={cls} aria-hidden="true" />;
  }
}

export default function SoftwareSolutionsPage() {
  return (
    <>
      <ServiceJsonLd
        name="Custom Business Software & ERP Development"
        description="Custom ERP, Manufacturing, Education, Construction, and Business Website software in Pune & PCMC."
        url={`${SITE.url}/software-solutions`}
      />

      {/* Hero */}
      <section className="bg-navy py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-wider text-orange-soft">
            Tailored Business Software
          </span>
          <h1 className="mt-3 font-heading text-3xl sm:text-5xl font-bold max-w-3xl">
            Software Solutions Built Around Your Exact Operations
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed">
            No forced templates. We map your registers, approvals, and billing rules first, show you a working sample, and engineer clean software your staff actually enjoys using.
          </p>

          {/* Anchor Jump Pills */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {SOFTWARE_SECTIONS.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-orange-cta hover:border-orange-cta transition-colors"
              >
                {sec.number}. {sec.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Anchor Sections */}
      <div className="divide-y divide-slate-200">
        {SOFTWARE_SECTIONS.map((section, idx) => (
          <section
            key={section.id}
            id={section.id}
            className={`scroll-mt-28 py-16 sm:py-20 ${
              idx % 2 === 1 ? "bg-slate-50" : "bg-white"
            }`}
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-wrap items-start justify-between gap-6">
                <div className="max-w-3xl">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-white">
                      <SectionIcon icon={section.icon} />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-orange-cta">
                        Section {section.number}
                      </span>
                      <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
                        {section.title}
                      </h2>
                    </div>
                  </div>
                  <p className="mt-3 text-sm font-semibold text-navy/80">
                    {section.subtitle}
                  </p>
                  <p className="mt-2 text-base text-muted leading-relaxed">
                    {section.description}
                  </p>
                </div>

                <Link
                  href={`/contact?businessType=${encodeURIComponent(section.title)}#enquiry-form`}
                  className="inline-flex items-center gap-2 rounded-xl bg-orange-cta px-5 py-3 text-sm font-semibold text-white hover:bg-orange-hover transition-colors shrink-0"
                >
                  <span>Request Sample for {section.title.split(":")[0]}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {section.modules.map((mod, mIdx) => (
                  <article
                    key={mod.name}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-lg bg-beige-light px-2.5 py-1 font-heading text-xs font-bold text-navy">
                        0{mIdx + 1}
                      </span>
                    </div>
                    <h3 className="mt-4 font-heading text-xl font-bold text-navy">
                      {mod.name}
                    </h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed">
                      {mod.details}
                    </p>
                    <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                      {mod.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2 text-xs sm:text-sm text-ink">
                          <CheckCircle2
                            className="h-4 w-4 text-orange-cta shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Interactive Scope & Budget Estimator */}
      <section className="bg-slate-50 py-14 sm:py-18 border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CostEstimator />
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
