import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  GraduationCap,
  HardHat,
  Settings,
  Shirt,
  ShoppingBag,
  Stethoscope,
  Truck,
} from "lucide-react";
import { INDUSTRIES, type IndustryData } from "@/data/industries";
import { FinalCtaBanner } from "@/components/FinalCtaBanner";

export const metadata: Metadata = {
  title: "Industries We Serve in Pune & PCMC | Custom Software",
  description:
    "Industry-specific custom software for Clinics & Dental, Laundry, Retail Shops, Service Businesses, Traders & Distributors, Schools, Tuition Classes, and Construction in Pune & PCMC.",
};

function IndustryIcon({ icon }: { icon: IndustryData["icon"] }) {
  const cls = "h-6 w-6 text-orange-cta";
  switch (icon) {
    case "stethoscope":
      return <Stethoscope className={cls} aria-hidden="true" />;
    case "shirt":
      return <Shirt className={cls} aria-hidden="true" />;
    case "shop":
      return <ShoppingBag className={cls} aria-hidden="true" />;
    case "briefcase":
      return <Briefcase className={cls} aria-hidden="true" />;
    case "truck":
      return <Truck className={cls} aria-hidden="true" />;
    case "graduation":
      return <GraduationCap className={cls} aria-hidden="true" />;
    case "book":
      return <BookOpen className={cls} aria-hidden="true" />;
    case "helmet":
      return <HardHat className={cls} aria-hidden="true" />;
    case "hotel":
      return <Building2 className={cls} aria-hidden="true" />;
  }
}

export default function IndustriesIndexPage() {
  return (
    <>
      <section className="bg-navy py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-wider text-orange-soft">
            Local Industry Solutions
          </span>
          <h1 className="mt-3 font-heading text-3xl sm:text-5xl font-bold max-w-3xl">
            Software &amp; Digital Growth Built for Your Specific Industry
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed">
            Explore dedicated solutions designed around the day-to-day realities of local businesses across Pune and PCMC.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind, idx) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-orange-cta hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-beige-light">
                      <IndustryIcon icon={ind.icon} />
                    </div>
                    <span className="font-heading text-xl font-bold text-beige">
                      0{idx + 1}
                    </span>
                  </div>
                  <h2 className="mt-5 font-heading text-xl font-bold text-navy group-hover:text-orange-cta transition-colors">
                    {ind.name}
                  </h2>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    {ind.heroSubtitle}
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy group-hover:text-orange-cta">
                  <span>Explore {ind.shortLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>

          {/* Required "Your business not listed? We build custom software" card */}
          <div className="rounded-3xl bg-beige p-8 sm:p-10 text-navy shadow-sm">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-4 max-w-2xl">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy text-white">
                  <Settings className="h-6 w-6 text-orange-soft" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-heading text-2xl font-bold text-navy">
                    Your business not listed? We build custom software.
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-ink/90 leading-relaxed">
                    Whether you run a diagnostic lab, logistics fleet, gym, hostel, printing press, or specialty workshop in Pune &amp; PCMC, we study your workflow and show you a sample screen first.
                  </p>
                </div>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-orange-cta px-6 py-3.5 text-sm font-semibold text-white hover:bg-orange-hover transition-colors shrink-0"
              >
                <span>Tell Us Your Workflow</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
