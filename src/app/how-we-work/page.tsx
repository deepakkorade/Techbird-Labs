import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROCESS_STEPS } from "@/data/process";
import { ProcessStep } from "@/components/ProcessStep";
import { FinalCtaBanner } from "@/components/FinalCtaBanner";

export const metadata: Metadata = {
  title: "How We Work | 9-Step Sample-First Software Process",
  description:
    "See Techbird Labs' 9-step process: Understand Your Business, Dedicated WhatsApp Group, Initial Draft & Sample, Presentation, Refinement, Scope, SDLC Development, Deployment & Support.",
};

export default function HowWeWorkPage() {
  return (
    <>
      <section className="bg-navy py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-wider text-orange-soft">
            Our 9-Step Process
          </span>
          <h1 className="mt-3 font-heading text-3xl sm:text-5xl font-bold max-w-3xl">
            How We Work: Predictable, Collaborative &amp; Sample-First
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed">
            We never disappear for months and deliver a surprise. You see an interactive draft early, talk to us directly on WhatsApp, and launch with complete team training.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative space-y-8">
            {/* Vertical dotted path connector */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute left-1/2 top-8 bottom-8 -translate-x-1/2 border-l-2 border-dashed border-orange-soft/70"
            />

            {PROCESS_STEPS.map((step, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={step.stepNumber}
                  className={`relative md:flex md:items-center ${
                    isLeft ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  {/* Timeline center node */}
                  <div
                    aria-hidden="true"
                    className={`hidden md:flex absolute left-1/2 -translate-x-1/2 h-9 w-9 items-center justify-center rounded-full text-xs font-bold shadow-sm z-10 ${
                      step.isSdlc
                        ? "bg-orange-cta text-white ring-4 ring-orange-soft/40"
                        : "bg-navy text-white ring-4 ring-white"
                    }`}
                  >
                    {step.stepNumber}
                  </div>

                  <div className={`w-full ${step.isSdlc ? "md:w-[54%]" : "md:w-[46%]"}`}>
                    <ProcessStep step={step} variant="detailed" />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-orange-cta px-7 py-4 text-base font-semibold text-white shadow-md hover:bg-orange-hover transition-colors"
            >
              <span>Start Step 01 — Tell Us About Your Business</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
