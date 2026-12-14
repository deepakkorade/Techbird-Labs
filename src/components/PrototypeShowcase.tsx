"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye } from "lucide-react";

const PROTOTYPES = [
  {
    id: "mfg",
    label: "Manufacturing ERP",
    title: "Inventory, Production Job Cards & Staff Attendance",
    description:
      "Before coding your ERP, we build a working screen layout showing your exact SKU codes, BOM stages, and shift attendance logs.",
    image: "/images/prototypes/manufacturing-erp.svg",
  },
  {
    id: "edu",
    label: "Schools & Tuition",
    title: "Admissions, Fee Receipts & Report Cards",
    description:
      "Review how your fee counter, WhatsApp due reminders, and custom letterhead report cards look before development starts.",
    image: "/images/prototypes/education-portal.svg",
  },
  {
    id: "const",
    label: "Construction Sites",
    title: "Site Material Stock, Labour Muster & RA Billing",
    description:
      "Your supervisors and accounts team test the sample screen on mobile and desktop before we lock the final build.",
    image: "/images/prototypes/construction-tracker.svg",
  },
  {
    id: "web",
    label: "Business Websites",
    title: "Local SEO Website & WhatsApp Lead Funnel",
    description:
      "Preview your mobile-first layout, quote form, and Pune/PCMC service pages so every detail matches your brand.",
    image: "/images/prototypes/business-website.svg",
  },
  {
    id: "hotel",
    label: "Hotel & Online Booking",
    title: "Lodging, Restaurant KOT & Direct Online Booking Website",
    description:
      "Manage room check-in/out, guest KYC, dining KOT bills, and let guests book rooms or tables online directly from your website.",
    image: "/images/prototypes/hospitality-booking.svg",
  },
] as const;

export function PrototypeShowcase() {
  const [activeId, setActiveId] = useState<(typeof PROTOTYPES)[number]["id"]>("mfg");
  const active = PROTOTYPES.find((p) => p.id === activeId) || PROTOTYPES[0];

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-beige-light px-3 py-1 text-xs font-bold text-navy">
            <Eye className="h-3.5 w-3.5 text-orange-cta" aria-hidden="true" />
            Sample-First Promise
          </span>
          <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-bold text-navy">
            See your idea before we build it
          </h2>
        </div>

        <div role="tablist" aria-label="Prototype previews" className="flex flex-wrap gap-2">
          {PROTOTYPES.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active.id === item.id}
              onClick={() => setActiveId(item.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                active.id === item.id
                  ? "bg-navy text-white shadow-sm"
                  : "bg-slate-100 text-ink hover:bg-beige-light"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-inner">
            <Image
              src={active.image}
              alt={`Prototype preview for ${active.title}`}
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-contain p-1"
            />
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-orange-cta">
            Interactive Sample Draft
          </span>
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-navy">
            {active.title}
          </h3>
          <p className="text-sm sm:text-base leading-relaxed text-muted">
            {active.description}
          </p>
          <ul className="space-y-2 text-sm text-ink">
            <li className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-orange-cta" aria-hidden="true" />
              <span>Zero guesswork before full engineering</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-orange-cta" aria-hidden="true" />
              <span>Your daily staff reviews and approves the screens</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-orange-cta" aria-hidden="true" />
              <span>Adjusted to your exact GST, register &amp; report formats</span>
            </li>
          </ul>
          <div className="pt-2">
            <Link
              href="/contact?tab=demo#enquiry-form"
              className="inline-flex items-center gap-2 rounded-xl bg-orange-cta px-5 py-3 text-sm font-semibold text-white hover:bg-orange-hover transition-colors"
            >
              <span>Request Your Custom Sample</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
