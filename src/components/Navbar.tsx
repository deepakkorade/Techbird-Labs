"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Languages, ArrowRight } from "lucide-react";
import { NAV_LINKS, SITE, TRANSLATIONS } from "@/data/site";
import { useLanguage } from "./LanguageContext";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, toggleLang } = useLanguage();
  const t = TRANSLATIONS[lang];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      {/* Top utility strip */}
      <div className="bg-navy text-white text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-medium text-beige">
              <span className="h-2 w-2 rounded-full bg-orange-soft" aria-hidden="true" />
              {SITE.location}
            </span>
            <span className="hidden text-slate-300 sm:inline">•</span>
            <span className="hidden text-slate-200 sm:inline">{SITE.responsePromise}</span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-1 font-medium text-white hover:text-orange-soft transition-colors"
            >
              <Phone className="h-3 w-3" aria-hidden="true" />
              <span>{SITE.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={toggleLang}
              aria-label="Toggle language between English and Marathi"
              className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              <Languages className="h-3 w-3" aria-hidden="true" />
              <span>{lang === "en" ? "मराठी" : "English"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main sticky nav */}
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          className="flex items-center gap-2.5 group"
          onClick={() => setMobileOpen(false)}
        >
          {/* Brand monogram mark (replace with real SVG/PNG logo in public/images/logo) */}
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-white font-heading font-bold text-lg shadow-sm group-hover:bg-orange-cta transition-colors">
            TB
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-heading text-lg font-bold tracking-tight text-navy">
              {SITE.name}
            </span>
            <span className="text-[11px] font-medium text-muted hidden sm:block">
              Pune &amp; PCMC • IT &amp; Growth Partner
            </span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-beige-light text-navy font-semibold"
                    : "text-ink hover:bg-slate-100 hover:text-navy"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-orange-cta px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-orange-hover transition-colors"
          >
            <span>{t.ctaTalk}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/contact"
            className="rounded-lg bg-orange-cta px-3.5 py-2 text-xs font-semibold text-white hover:bg-orange-hover transition-colors"
          >
            {t.ctaTalk}
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-navy hover:bg-slate-100"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen ? (
        <div id="mobile-menu" className="border-t border-slate-200 bg-white lg:hidden">
          <div className="space-y-1 px-4 py-4">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block rounded-xl px-4 py-2.5 text-base font-medium ${
                    active
                      ? "bg-beige-light text-navy font-semibold"
                      : "text-ink hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-3 flex flex-col gap-2 border-t border-slate-100">
              <Link
                href="/faq"
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-4 py-2 text-sm font-medium text-muted hover:bg-slate-50"
              >
                FAQ &amp; Blog
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 rounded-xl bg-orange-cta px-4 py-3 text-sm font-semibold text-white"
              >
                <span>{t.ctaTalk}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
