"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { SITE, TRANSLATIONS } from "@/data/site";
import { trackWhatsAppClick } from "@/lib/analytics";
import { useLanguage } from "./LanguageContext";

export function FinalCtaBanner() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  return (
    <section className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-orange-soft">
              {SITE.tagline}
            </p>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold leading-tight text-white">
              {t.finalCtaTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {t.finalCtaSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-orange-cta px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-md hover:bg-orange-hover transition-colors"
            >
              <span>{t.ctaTalk}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={SITE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("final_cta_banner")}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B6E5C] px-5 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-[#075E54] transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t.ctaWhatsapp}</span>
            </a>
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{SITE.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
