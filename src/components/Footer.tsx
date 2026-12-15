import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import { SITE } from "@/data/site";
import { INDUSTRIES } from "@/data/industries";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white border-t-4 border-orange-cta">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center rounded-xl bg-white px-3.5 py-2 shadow-sm"
              aria-label="Techbird Labs Home"
            >
              <Image
                src="/images/techbird-labs-logo.png"
                alt="Techbird Labs Logo"
                width={1024}
                height={330}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm font-medium text-beige leading-relaxed">
              &ldquo;{SITE.tagline}&rdquo;
            </p>
            <p className="text-sm text-slate-300 leading-relaxed">
              Custom business software, practical websites, digital marketing, and brand design built for local businesses in Pune &amp; PCMC.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-beige">
              <MapPin className="h-3.5 w-3.5 text-orange-soft" aria-hidden="true" />
              <span>Based in Pune / PCMC, Maharashtra</span>
            </div>
          </div>

          {/* Services & Company */}
          <div>
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-beige">
              Solutions &amp; Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
              <li>
                <Link href="/software-solutions" className="hover:text-orange-soft transition-colors">
                  Custom Software &amp; ERP
                </Link>
              </li>
              <li>
                <Link href="/digital-marketing" className="hover:text-orange-soft transition-colors">
                  Digital Marketing
                </Link>
              </li>
              <li>
                <Link href="/graphic-design" className="hover:text-orange-soft transition-colors">
                  Graphic Design &amp; Branding
                </Link>
              </li>
              <li>
                <Link href="/how-we-work" className="hover:text-orange-soft transition-colors">
                  How We Work (9 Steps)
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-orange-soft transition-colors">
                  Portfolio &amp; Case Studies
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-orange-soft transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-orange-soft transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-orange-soft transition-colors">
                  Blog &amp; Guides
                </Link>
              </li>
            </ul>
          </div>

          {/* Industries SEO Links */}
          <div>
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-beige">
              Industries We Serve
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
              {INDUSTRIES.map((ind) => (
                <li key={ind.slug}>
                  <Link
                    href={`/industries/${ind.slug}`}
                    className="hover:text-orange-soft transition-colors"
                  >
                    {ind.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-beige">
              Get In Touch
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-200">
              <li>
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-orange-soft transition-colors"
                >
                  <Phone className="h-4 w-4 text-orange-soft shrink-0" aria-hidden="true" />
                  <span>{SITE.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-orange-soft transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-orange-soft shrink-0" aria-hidden="true" />
                  <span>WhatsApp Chat (Quick Reply)</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.emailHref}
                  className="inline-flex items-center gap-2.5 break-all hover:text-orange-soft transition-colors"
                >
                  <Mail className="h-4 w-4 text-orange-soft shrink-0" aria-hidden="true" />
                  <span>{SITE.email}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-orange-soft shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SITE.workingHours}</span>
              </li>
            </ul>
            <div className="mt-5">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-orange-cta px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-hover transition-colors"
              >
                Request Free Sample / Quote
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 text-xs text-slate-300 sm:flex-row">
          <p>
            © {year} {SITE.name}. All rights reserved. • {SITE.website}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/admin" className="hover:text-white transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
