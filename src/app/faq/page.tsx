import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, HelpCircle } from "lucide-react";
import { FAQS } from "@/data/portfolio";
import { FinalCtaBanner } from "@/components/FinalCtaBanner";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Techbird Labs",
  description:
    "Answers to common questions about Techbird Labs' sample-first software process, pricing, Pune/PCMC meetings, WhatsApp support, and digital marketing.",
};

export default function FaqPage() {
  return (
    <>
      <section className="bg-navy py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-soft">
            <HelpCircle className="h-4 w-4" aria-hidden="true" />
            <span>Answers &amp; Clarity</span>
          </span>
          <h1 className="mt-3 font-heading text-3xl sm:text-5xl font-bold max-w-3xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed">
            Everything local business owners ask us before starting a custom software, website, or marketing project.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          {FAQS.map((faq) => (
            <details
              key={faq.q}
              className="group rounded-2xl border border-slate-200 bg-slate-50/70 p-5 open:bg-white open:shadow-sm transition-all"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base sm:text-lg font-bold text-navy">
                <span>{faq.q}</span>
                <span className="rounded-full bg-beige-light px-2.5 py-0.5 text-xs font-semibold text-navy shrink-0">
                  {faq.category}
                </span>
              </summary>
              <p className="mt-3 border-t border-slate-100 pt-3 text-sm sm:text-base leading-relaxed text-muted">
                {faq.a}
              </p>
            </details>
          ))}

          <div className="pt-8 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-orange-cta px-6 py-3.5 text-sm font-semibold text-white hover:bg-orange-hover transition-colors"
            >
              <span>Still Have a Question? Ask Us Directly</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
