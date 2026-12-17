import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Camera, CheckCircle2, Globe, MapPin, Megaphone, PlayCircle, Search, Share2 } from "lucide-react";
import { DIGITAL_MARKETING_CHANNELS } from "@/data/services";
import { SITE } from "@/data/site";
import { ServiceJsonLd } from "@/components/JsonLd";
import { QuickCallbackBox } from "@/components/QuickCallbackBox";
import { FinalCtaBanner } from "@/components/FinalCtaBanner";

export const metadata: Metadata = {
  title: "Digital Marketing Agency in PCMC & Pune | GBP, Meta Ads & Google Ads",
  description:
    "Result-focused digital marketing in Pune & PCMC: Google Business Profile optimization, Instagram, Facebook Page, YouTube Channel, Meta Ads, and Google Ads for local businesses.",
  keywords: [
    "digital marketing PCMC",
    "Google Business Profile Pune",
    "Meta ads agency Pune",
    "Google ads management PCMC",
  ],
};

function ChannelIcon({ number }: { number: string }) {
  const cls = "h-6 w-6 text-orange-cta";
  switch (number) {
    case "01":
      return <MapPin className={cls} aria-hidden="true" />;
    case "02":
      return <Camera className={cls} aria-hidden="true" />;
    case "03":
      return <Share2 className={cls} aria-hidden="true" />;
    case "04":
      return <PlayCircle className={cls} aria-hidden="true" />;
    case "05":
      return <Megaphone className={cls} aria-hidden="true" />;
    case "06":
      return <Search className={cls} aria-hidden="true" />;
    default:
      return <Globe className={cls} aria-hidden="true" />;
  }
}

export default function DigitalMarketingPage() {
  return (
    <>
      <ServiceJsonLd
        name="Local Digital Marketing & Lead Generation"
        description="Google Business Profile, Instagram, Facebook, YouTube, Meta Ads, and Google Ads management in Pune & PCMC."
        url={`${SITE.url}/digital-marketing`}
      />

      <section className="bg-navy py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-wider text-orange-soft">
            Local Visibility &amp; Lead Generation
          </span>
          <h1 className="mt-3 font-heading text-3xl sm:text-5xl font-bold max-w-3xl">
            Digital Marketing Focused on Calls, WhatsApp Enquiries &amp; Walk-Ins
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed">
            We don&apos;t chase empty vanity likes. Every Google Business update, Meta ad, and Search campaign is structured to bring real local customers from Pune and PCMC to your phone.
          </p>
          <div className="mt-7">
            <Link
              href="/contact?services=Digital%20Marketing%20(GBP%20%2F%20Meta%20%2F%20Google%20Ads)#enquiry-form"
              className="inline-flex items-center gap-2 rounded-xl bg-orange-cta px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-orange-hover transition-colors"
            >
              <span>Get a Free Marketing Audit</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {DIGITAL_MARKETING_CHANNELS.map((channel) => (
              <article
                key={channel.number}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-beige-light">
                      <ChannelIcon number={channel.number} />
                    </div>
                    <span className="rounded-full bg-navy px-3 py-1 text-[11px] font-semibold text-beige">
                      {channel.badge}
                    </span>
                  </div>

                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="font-heading text-lg font-bold text-orange-cta">
                      {channel.number}
                    </span>
                    <h2 className="font-heading text-xl font-bold text-navy">
                      {channel.title}
                    </h2>
                  </div>

                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    {channel.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
                    {channel.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-xs sm:text-sm text-ink">
                        <CheckCircle2
                          className="h-4 w-4 text-orange-cta shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12">
            <QuickCallbackBox
              title="Want More Local Calls from Pune & PCMC?"
              subtitle="Share your number for a free Google Business Profile & Ads audit."
              defaultService="Digital Marketing (GBP / Meta / Google Ads)"
              sourcePage="/digital-marketing"
            />
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
