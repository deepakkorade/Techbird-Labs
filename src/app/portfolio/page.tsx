import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { PORTFOLIO_CASE_STUDIES } from "@/data/portfolio";
import { FinalCtaBanner } from "@/components/FinalCtaBanner";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies | Techbird Labs Pune & PCMC",
  description:
    "Sample project architectures and case study templates across Manufacturing ERP, Schools & Tuition, Construction, and Local Business Websites.",
};

export default function PortfolioPage() {
  return (
    <>
      <section className="bg-navy py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-wider text-orange-soft">
            Case Studies &amp; Solution Blueprints
          </span>
          <h1 className="mt-3 font-heading text-3xl sm:text-5xl font-bold max-w-3xl">
            Portfolio &amp; Sample Project Architectures
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed">
            See how we structure real business problems into practical software and lead systems.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Transparent placeholder notice */}
          <div className="flex items-start gap-3 rounded-2xl border border-beige bg-beige-light p-4 text-sm text-navy">
            <Info className="h-5 w-5 text-orange-cta shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong>Template Notice:</strong> These cards use verified solution blueprints and clearly marked placeholders for client names and post-launch results. Replace them with approved client case studies in{" "}
              <code className="rounded bg-white px-1.5 py-0.5 text-xs">src/data/portfolio.ts</code>.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {PORTFOLIO_CASE_STUDIES.map((cs) => (
              <article
                key={cs.id}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full bg-slate-100 border-b border-slate-200">
                  <Image
                    src={cs.previewImage}
                    alt={`${cs.title} preview`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain p-2"
                  />
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-beige-light px-3 py-1 text-xs font-bold text-navy">
                        {cs.category}
                      </span>
                      <span className="font-heading text-lg font-bold text-orange-cta">
                        {cs.number}
                      </span>
                    </div>

                    <div>
                      <h2 className="font-heading text-2xl font-bold text-navy">
                        {cs.title}
                      </h2>
                      <p className="mt-1 text-xs font-semibold text-muted">
                        {cs.clientPlaceholder}
                      </p>
                    </div>

                    <div className="space-y-3 text-sm leading-relaxed">
                      <div className="rounded-xl bg-slate-50 p-3.5">
                        <span className="font-bold text-navy">Problem: </span>
                        <span className="text-ink">{cs.problem}</span>
                      </div>
                      <div className="rounded-xl bg-slate-50 p-3.5">
                        <span className="font-bold text-navy">Solution: </span>
                        <span className="text-ink">{cs.solution}</span>
                      </div>
                      <div className="rounded-xl bg-beige-light/70 p-3.5">
                        <span className="font-bold text-orange-cta">Result: </span>
                        <span className="text-navy">{cs.resultPlaceholder}</span>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-slate-100 pt-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {cs.techUsed.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-navy"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={`/contact?businessType=${encodeURIComponent(cs.category)}#enquiry-form`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-orange-cta hover:underline"
                    >
                      <span>Build Similar</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
