import React from "react";
import Link from "next/link";
import { ArrowLeft, Home, MessageCircle } from "lucide-react";
import { SITE } from "@/data/site";

export default function NotFoundPage() {
  return (
    <section className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <span className="inline-block rounded-full bg-beige px-4 py-1.5 font-heading text-sm font-bold text-navy">
          404 — Page Not Found
        </span>
        <h1 className="mt-5 font-heading text-3xl sm:text-5xl font-bold text-navy">
          Looks like this page took a wrong turn.
        </h1>
        <p className="mt-4 text-base text-muted">
          The page you are looking for may have moved. You can head back home or message our Pune / PCMC team directly.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-navy px-6 py-3 text-sm font-semibold text-white hover:bg-navy-dark transition-colors"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-orange-cta px-6 py-3 text-sm font-semibold text-white hover:bg-orange-hover transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Contact Us</span>
          </Link>
          <a
            href={SITE.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0B6E5C] px-5 py-3 text-sm font-semibold text-white hover:bg-[#075E54] transition-colors"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
