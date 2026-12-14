"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, MapPin, MessageCircle, Settings } from "lucide-react";
import { SITE, TRANSLATIONS } from "@/data/site";
import { trackWhatsAppClick } from "@/lib/analytics";
import { GearBackdrop } from "./GearBackdrop";
import { useLanguage } from "./LanguageContext";

export function HeroSection() {
  const { lang, setLang } = useLanguage();
  const t = TRANSLATIONS[lang];

  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <GearBackdrop />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Copy */}
          <div className="lg:col-span-7 space-y-6 animate-fade-up">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-soft/40 bg-white/10 px-3.5 py-1 text-xs font-semibold text-beige">
                <MapPin className="h-3.5 w-3.5 text-orange-soft" aria-hidden="true" />
                <span>{t.badgeLocation}</span>
              </span>

              {/* Quick Language Toggle directly in Hero */}
              <div
                role="group"
                aria-label="Language toggle"
                className="inline-flex rounded-full border border-white/20 bg-white/5 p-0.5 text-xs font-semibold"
              >
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
                    lang === "en" ? "bg-orange-cta text-white" : "text-slate-200 hover:text-white"
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLang("mr")}
                  className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
                    lang === "mr" ? "bg-orange-cta text-white" : "text-slate-200 hover:text-white"
                  }`}
                >
                  मराठी
                </button>
              </div>
            </div>

            <h1 className="font-heading text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-tight leading-[1.12] text-white">
              {t.heroHeadline}
            </h1>

            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-200">
              {t.heroSubhead}
            </p>

            <p className="text-sm font-medium text-beige">
              &ldquo;{SITE.tagline}&rdquo;
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-orange-cta px-6 py-3.5 text-base font-semibold text-white shadow-md hover:bg-orange-hover transition-colors"
              >
                <span>{t.ctaTalk}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/software-solutions"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-base font-semibold text-white hover:bg-white/20 transition-colors"
              >
                <span>{t.ctaSeeWork}</span>
              </Link>

              <a
                href={SITE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("hero")}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B6E5C] px-5 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-[#075E54] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-200">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-orange-soft" aria-hidden="true" />
                <span>{t.responsePromise}</span>
              </span>
            </div>
          </div>

          {/* Right Gear-themed Architecture Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/15 bg-white/[0.07] p-6 sm:p-7 backdrop-blur-sm shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-cta text-white">
                    <Settings className="h-6 w-6 animate-gear-slow" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-heading text-base font-bold text-white">
                      Built Around Your Workflow
                    </p>
                    <p className="text-xs text-beige">Sample-First Promise</p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-500/20 px-2.5 py-1 text-[11px] font-semibold text-emerald-200">
                  Pune / PCMC
                </span>
              </div>

              <ul className="mt-5 space-y-3.5 text-sm text-slate-100">
                {[
                  "We listen to your process before writing code",
                  "See a clickable sample before full development",
                  "Dedicated WhatsApp group for fast updates",
                  "Custom ERP, websites, digital marketing & design",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 text-orange-soft shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-2xl bg-beige p-4 text-navy">
                <p className="text-xs font-bold uppercase tracking-wider text-orange-cta">
                  Direct Founder Line
                </p>
                <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={SITE.phoneHref}
                    className="font-heading text-lg font-bold text-navy hover:text-orange-cta"
                  >
                    {SITE.phoneDisplay}
                  </a>
                  <Link
                    href="/contact?tab=demo#enquiry-form"
                    className="text-xs font-bold text-navy underline hover:text-orange-cta"
                  >
                    Book Free Demo →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
