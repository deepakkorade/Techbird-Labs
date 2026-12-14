import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, HeartHandshake, Layers, MapPin, ShieldCheck } from "lucide-react";
import { SITE } from "@/data/site";
import { TEAM_MEMBERS } from "@/data/portfolio";
import { FinalCtaBanner } from "@/components/FinalCtaBanner";

export const metadata: Metadata = {
  title: "About Us | IT Company in Pune & PCMC",
  description:
    "Learn about Techbird Labs in Pune / PCMC, Maharashtra. Our story, promise, values, and sample-first approach to custom business software and local digital growth.",
};

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-navy py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-beige">
            <MapPin className="h-3.5 w-3.5 text-orange-soft" aria-hidden="true" />
            <span>{SITE.location}</span>
          </span>
          <h1 className="mt-4 font-heading text-3xl sm:text-5xl font-bold text-white max-w-3xl">
            About Techbird Labs
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed">
            {SITE.tagline}
          </p>
        </div>
      </section>

      {/* The Promise */}
      <section className="bg-beige-light py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white p-8 sm:p-10 shadow-sm border border-beige">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-cta">
              Our Promise
            </span>
            <blockquote className="mt-3 font-heading text-2xl sm:text-3xl font-bold leading-snug text-navy">
              &ldquo;We don&apos;t just develop software. We understand your business, build solutions around your needs and grow with you.&rdquo;
            </blockquote>
          </div>
        </div>
      </section>

      {/* Story & Approach */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div className="space-y-5">
              <span className="text-xs font-bold uppercase tracking-wider text-orange-cta">
                Our Story
              </span>
              <h2 className="font-heading text-3xl font-bold text-navy">
                Built for Local Pune &amp; PCMC Businesses Tired of Generic Software
              </h2>
              <p className="text-base leading-relaxed text-muted">
                Across Pune, Pimpri-Chinchwad, Bhosari, Chakan, and surrounding business hubs, thousands of capable factories, schools, clinics, contractors, and traders still wrestle with scattered Excel sheets or rigid software built for someone else.
              </p>
              <p className="text-base leading-relaxed text-muted">
                Techbird Labs started with a simple conviction: local business owners shouldn&apos;t have to bend their workflow to fit a bloated software template—nor hire three separate agencies for software, website, marketing, and branding.
              </p>
              <p className="text-base leading-relaxed text-muted">
                We sit with you, understand how your work actually flows on the ground, show you a working sample early, and stay connected on a dedicated WhatsApp group as your technology partner.
              </p>
            </div>

            {/* Values */}
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: Compass,
                  title: "Clarity First",
                  desc: "Plain business language, clear deliverables, and a working sample before full development.",
                },
                {
                  icon: HeartHandshake,
                  title: "Built Around People",
                  desc: "Designed for the clerks, teachers, supervisors, and owners who actually click the buttons daily.",
                },
                {
                  icon: ShieldCheck,
                  title: "Honest Engineering",
                  desc: "Clean databases, reliable backups, transparent timelines, and full ownership of your data.",
                },
                {
                  icon: Layers,
                  title: "Grow Step-by-Step",
                  desc: "Start with what solves today's bottleneck, then add modules, websites, or marketing as you scale.",
                },
              ].map((val) => {
                const Icon = val.icon;
                return (
                  <div
                    key={val.title}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-white">
                      <Icon className="h-5 w-5 text-orange-soft" aria-hidden="true" />
                    </div>
                    <h3 className="mt-3 font-heading text-lg font-bold text-navy">
                      {val.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-muted leading-relaxed">{val.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Approach checklist */}
      <section className="bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-navy p-8 sm:p-10 text-white">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="font-heading text-2xl sm:text-3xl font-bold">
                  Our Sample-First Working Approach
                </h2>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 text-sm text-slate-200">
                  {[
                    "In-person or video requirement discovery",
                    "Dedicated WhatsApp group from Day 1",
                    "Interactive prototype before full coding",
                    "Training & follow-ups after go-live",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-orange-soft shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/how-we-work"
                className="inline-flex items-center gap-2 rounded-xl bg-orange-cta px-6 py-3 text-sm font-semibold text-white hover:bg-orange-hover transition-colors shrink-0"
              >
                <span>See All 9 Steps</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section (Placeholders) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-cta">
              Team Placeholders
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold text-navy">
              Meet the People Behind Techbird Labs
            </h2>
            <p className="mt-2 text-sm text-muted">
              Replace these placeholder profiles with real team photos, names, and bios in{" "}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">src/data/portfolio.ts</code>.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-beige text-navy font-heading text-lg font-bold">
                    {member.initials}
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-navy">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-orange-cta">
                      {member.role}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
