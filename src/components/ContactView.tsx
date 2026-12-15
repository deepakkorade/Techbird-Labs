"use client";

import React from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE, TRANSLATIONS } from "@/data/site";
import { trackWhatsAppClick } from "@/lib/analytics";
import { useLanguage } from "./LanguageContext";
import { LeadForm } from "./LeadForm";

interface ContactViewProps {
  defaultTab?: "quote" | "demo";
  prefillBusinessType?: string;
  prefillServices?: string[];
  prefillMessage?: string;
  wizardSummary?: string;
}

export function ContactView({
  defaultTab = "quote",
  prefillBusinessType = "",
  prefillServices = [],
  prefillMessage = "",
  wizardSummary = "",
}: ContactViewProps) {
  const { lang, setLang } = useLanguage();
  const t = TRANSLATIONS[lang];

  return (
    <>
      <section className="bg-navy py-14 sm:py-18 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-beige">
              <MapPin className="h-3.5 w-3.5 text-orange-soft" aria-hidden="true" />
              <span>{t.badgeLocation}</span>
            </span>

            <div
              role="group"
              aria-label="Contact language toggle"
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

          <h1 className="mt-4 font-heading text-3xl sm:text-5xl font-bold max-w-3xl">
            {t.contactHeading}
          </h1>
          <p className="mt-3 max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed">
            {t.contactSubheading}
          </p>
        </div>
      </section>

      <section id="enquiry-form" className="bg-slate-50 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12">
          {/* Left: Direct channels & Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
              <h2 className="font-heading text-xl font-bold text-navy">
                Direct Contact — Pune / PCMC
              </h2>

              <div className="space-y-4">
                <a
                  href={SITE.phoneHref}
                  className="flex items-center gap-3.5 rounded-xl border border-slate-200 p-4 hover:border-orange-cta transition-colors"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-white shrink-0">
                    <Phone className="h-5 w-5 text-orange-soft" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-muted">Click to Call</p>
                    <p className="font-heading text-base font-bold text-navy">
                      {SITE.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={SITE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick("contact_page_card")}
                  className="flex items-center gap-3.5 rounded-xl bg-[#0B6E5C] p-4 text-white hover:bg-[#075E54] transition-colors"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 shrink-0">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-emerald-100">
                      Fastest Response (Pre-filled message)
                    </p>
                    <p className="font-heading text-base font-bold">
                      {t.ctaWhatsapp}
                    </p>
                  </div>
                </a>

                <a
                  href={SITE.emailHref}
                  className="flex items-center gap-3.5 rounded-xl border border-slate-200 p-4 hover:border-orange-cta transition-colors"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-beige-light text-navy shrink-0">
                    <Mail className="h-5 w-5 text-orange-cta" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-muted">Email</p>
                    <p className="truncate font-heading text-sm font-bold text-navy">
                      {SITE.email}
                    </p>
                  </div>
                </a>
              </div>

              <div className="rounded-xl bg-beige-light p-4 space-y-2 text-xs text-navy">
                <div className="flex items-center gap-2 font-semibold">
                  <Clock className="h-4 w-4 text-orange-cta shrink-0" aria-hidden="true" />
                  <span>Working Hours: {SITE.workingHours}</span>
                </div>
                <p className="text-muted">
                  Serving Pune, Pimpri-Chinchwad (PCMC), Bhosari MIDC, Chakan, Wakad, Baner, Hinjewadi &amp; Kothrud.
                </p>
              </div>
            </div>

            {/* Embedded Map for Pune / PCMC */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 px-5 py-3 flex items-center justify-between">
                <span className="font-heading text-sm font-bold text-navy">
                  Service Area: Pune / PCMC, Maharashtra
                </span>
                <a
                  href={SITE.gbpUrlPlaceholder}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-orange-cta hover:underline"
                >
                  Open Map →
                </a>
              </div>
              <iframe
                title="Techbird Labs Service Area Map — Pune & PCMC, Maharashtra"
                src="https://www.google.com/maps?q=Pimpri-Chinchwad,+Pune,+Maharashtra&output=embed"
                loading="lazy"
                className="h-64 w-full border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: Quote & Free Demo Form */}
          <div className="lg:col-span-7">
            <LeadForm
              key={`${defaultTab}-${prefillBusinessType}-${prefillServices.join(",")}-${wizardSummary}`}
              defaultTab={defaultTab}
              prefillBusinessType={prefillBusinessType}
              prefillServices={prefillServices}
              prefillMessage={prefillMessage}
              wizardSummary={wizardSummary}
              sourcePage="/contact"
            />
          </div>
        </div>
      </section>
    </>
  );
}
