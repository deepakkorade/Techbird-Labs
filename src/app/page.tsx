import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  Ear,
  Eye,
  GraduationCap,
  HardHat,
  Headphones,
  MapPin,
  MessageSquare,
  Shirt,
  ShoppingBag,
  Stethoscope,
  Truck,
} from "lucide-react";
import { CORE_SERVICES } from "@/data/services";
import { INDUSTRIES, type IndustryData } from "@/data/industries";
import { PROCESS_STEPS } from "@/data/process";
import { SITE, TECH_STACK_BADGES } from "@/data/site";
import { HeroSection } from "@/components/HeroSection";
import { ServiceCard } from "@/components/ServiceCard";
import { ProcessStep } from "@/components/ProcessStep";
import { PrototypeShowcase } from "@/components/PrototypeShowcase";
import { SmartWizard } from "@/components/SmartWizard";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { BrochureGate } from "@/components/BrochureGate";
import { FinalCtaBanner } from "@/components/FinalCtaBanner";

export const metadata: Metadata = {
  title: "Techbird Labs | Custom Business Software, Websites & Digital Marketing in Pune & PCMC",
  description:
    "IT company in Pune / PCMC, Maharashtra providing custom business software, ERP, school & construction software, digital marketing, and graphic design.",
};

function IndustryMiniIcon({ icon }: { icon: IndustryData["icon"] }) {
  const cls = "h-5 w-5 text-navy group-hover:text-orange-cta transition-colors";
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

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <HeroSection />

      {/* 2. Core 4 Service Cards */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-cta">
              What We Build &amp; Manage
            </span>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-navy">
              Four Practical Ways We Help Local Businesses Run Better
            </h2>
            <p className="mt-3 text-base text-muted">
              From custom internal software to bringing in new local enquiries across Pune &amp; PCMC.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_SERVICES.map((service) => (
              <ServiceCard key={service.number} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Industries Strip */}
      <section className="border-y border-slate-200 bg-beige-light/60 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-orange-cta">
                Local Industry Solutions
              </span>
              <h2 className="mt-1 font-heading text-2xl sm:text-3xl font-bold text-navy">
                Built for Real Pune &amp; PCMC Businesses
              </h2>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-orange-cta"
            >
              <span>View all industries</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-9">
            {INDUSTRIES.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="group flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm transition-all hover:-translate-y-0.5 hover:border-orange-cta"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-beige-light">
                  <IndustryMiniIcon icon={ind.icon} />
                </div>
                <span className="mt-2.5 text-xs font-semibold text-navy group-hover:text-orange-cta">
                  {ind.shortLabel}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Sample-First Promise Section */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PrototypeShowcase />
        </div>
      </section>

      {/* 5. How We Work Preview (9 steps, condensed + dotted-line graphic) */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-orange-cta">
                Transparent 9-Step Process
              </span>
              <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-navy">
                How We Work With You
              </h2>
              <p className="mt-2 text-base text-muted">
                From understanding your workflow on day one to live launch and ongoing local support.
              </p>
            </div>
            <Link
              href="/how-we-work"
              className="inline-flex items-center gap-1.5 rounded-xl bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-dark transition-colors"
            >
              <span>Full 9-Step Timeline</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Dotted-line path motif */}
          <div className="relative mt-10">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute left-8 right-8 top-9 border-t-2 border-dashed border-orange-soft/60 pointer-events-none"
            />
            <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PROCESS_STEPS.map((step) => (
                <ProcessStep key={step.stepNumber} step={step} variant="condensed" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Why Techbird Labs */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-cta">
              Why Local Owners Choose Us
            </span>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-navy">
              Why Techbird Labs
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                num: "01",
                icon: Ear,
                title: "We Listen Before We Build",
                desc: "We study your actual registers, Excel sheets, and staff habits before proposing any software screen.",
              },
              {
                num: "02",
                icon: Eye,
                title: "See a Sample Before Development",
                desc: "Approve an interactive prototype early so you know exactly what your team will receive.",
              },
              {
                num: "03",
                icon: MessageSquare,
                title: "Dedicated WhatsApp Group",
                desc: "Direct access to our project team—quick previews, fast answers, and zero ticket bottlenecks.",
              },
              {
                num: "04",
                icon: Headphones,
                title: "Ongoing Local Support",
                desc: "Hands-on staff training, first-cycle follow-ups, and reliable support as your business expands.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.num}
                  className="rounded-2xl border border-slate-200 bg-beige-light/40 p-6"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-white">
                      <Icon className="h-5 w-5 text-orange-soft" aria-hidden="true" />
                    </div>
                    <span className="font-heading text-xl font-bold text-navy/30">
                      {item.num}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Orange Card + Smart Solution Finder Wizard */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Required Orange Card */}
          <div className="rounded-3xl bg-orange-cta p-8 sm:p-10 text-white shadow-lg">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-wider text-white/90">
                  Zero Technical Jargon
                </p>
                <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-bold leading-snug text-white">
                  Not sure what you need? Tell us how your business runs and we will suggest the right system.
                </h2>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-navy px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-navy-dark transition-colors"
                >
                  <span>Discuss Your Business</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Interactive 4-Question Wizard */}
          <SmartWizard />
        </div>
      </section>

      {/* 8. Trust Elements: Testimonials, Tech Badges, Pune Badge, Response Time */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-navy px-3.5 py-1.5 text-xs font-semibold text-white">
                <MapPin className="h-3.5 w-3.5 text-orange-soft" aria-hidden="true" />
                <span>Based in Pune / PCMC</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-beige px-3.5 py-1.5 text-xs font-semibold text-navy">
                <Clock className="h-3.5 w-3.5 text-orange-cta" aria-hidden="true" />
                <span>{SITE.responsePromise}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-ink">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                <span>Sample Before Development</span>
              </span>
            </div>
          </div>

          <TestimonialSlider />

          {/* Tech Stack Badges */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-muted text-center">
              Modern, Reliable Technology Stack We Build On
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              {TECH_STACK_BADGES.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-navy shadow-2xs"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Gated Company Profile PDF */}
          <BrochureGate sourcePage="/" />
        </div>
      </section>

      {/* 9. Final CTA Banner */}
      <FinalCtaBanner />
    </>
  );
}
