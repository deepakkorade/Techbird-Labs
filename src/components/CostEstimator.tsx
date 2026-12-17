"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Calculator, Check, Clock } from "lucide-react";

const BASE_SYSTEMS = [
  {
    id: "website",
    label: "Business Website + Lead System",
    businessType: "Other Local Business",
    service: "Business Website",
    minCost: 15000,
    maxCost: 30000,
    weeksMin: 1,
    weeksMax: 2,
  },
  {
    id: "erp",
    label: "Custom Manufacturing / Trading ERP",
    businessType: "Mechanical / Manufacturing",
    service: "Custom Software / ERP",
    minCost: 45000,
    maxCost: 120000,
    weeksMin: 4,
    weeksMax: 8,
  },
  {
    id: "hotel",
    label: "Hotel / Lodging + Online Booking Website",
    businessType: "Hotel / Resort / Lodging & Restaurant",
    service: "Hotel, Lodging & Online Booking System",
    minCost: 35000,
    maxCost: 85000,
    weeksMin: 3,
    weeksMax: 6,
  },
  {
    id: "school",
    label: "School / Coaching Management Portal",
    businessType: "School / Educational Institute",
    service: "School / Tuition Management System",
    minCost: 30000,
    maxCost: 75000,
    weeksMin: 3,
    weeksMax: 5,
  },
  {
    id: "construction",
    label: "Construction Site, Material & Labour Tracker",
    businessType: "Construction / Real Estate",
    service: "Construction / Billing & Site Tracking",
    minCost: 35000,
    maxCost: 80000,
    weeksMin: 3,
    weeksMax: 6,
  },
] as const;

const ADDONS = [
  { id: "wa", label: "Automated WhatsApp Alerts & Receipts", cost: 8000, weeks: 1 },
  { id: "gst", label: "GST Billing & Tally/Excel Exports", cost: 7000, weeks: 1 },
  { id: "roles", label: "Multi-Branch / Role-Based Staff Logins", cost: 10000, weeks: 1 },
  { id: "seo", label: "Local Pune/PCMC SEO + Google Business Setup", cost: 9000, weeks: 1 },
  { id: "brand", label: "Logo + Company Profile PDF Design", cost: 8000, weeks: 1 },
] as const;

export function CostEstimator() {
  const router = useRouter();
  const [selectedBaseId, setSelectedBaseId] = useState<string>("erp");
  const [selectedAddons, setSelectedAddons] = useState<string[]>(["wa"]);

  const base = BASE_SYSTEMS.find((b) => b.id === selectedBaseId) || BASE_SYSTEMS[0];
  const addonItems = ADDONS.filter((a) => selectedAddons.includes(a.id));

  const extraCost = addonItems.reduce((sum, item) => sum + item.cost, 0);
  const extraWeeks = Math.min(3, Math.ceil(addonItems.length / 2));

  const totalMin = base.minCost + extraCost;
  const totalMax = base.maxCost + extraCost;
  const weeksMin = base.weeksMin + (addonItems.length > 0 ? 1 : 0);
  const weeksMax = base.weeksMax + extraWeeks;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const formatInr = (val: number) => `₹${val.toLocaleString("en-IN")}`;

  const proceedToQuote = () => {
    const addonNames = addonItems.map((a) => a.label).join(", ") || "None";
    const msg = `Estimated via Calculator: ${base.label}\nAdd-ons: ${addonNames}\nIndicative range: ${formatInr(totalMin)} – ${formatInr(totalMax)} (${weeksMin}–${weeksMax} weeks).`;
    const params = new URLSearchParams({
      businessType: base.businessType,
      services: base.service,
      message: msg,
      wizard: `${base.label} | Add-ons: ${addonNames}`,
    });
    router.push(`/contact?${params.toString()}#enquiry-form`);
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-beige-light px-3 py-1 text-xs font-bold text-navy">
            <Calculator className="h-3.5 w-3.5 text-orange-cta" aria-hidden="true" />
            Interactive Scope &amp; Budget Estimator
          </span>
          <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-bold text-navy">
            Estimate Timeline &amp; Indicative Budget
          </h2>
          <p className="mt-1 text-sm text-muted">
            Select your core system and optional modules to see an indicative Pune/PCMC project range before requesting a free sample.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-6">
          <div>
            <p className="text-sm font-bold text-navy">1. Choose Your Core System</p>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {BASE_SYSTEMS.map((item) => {
                const active = item.id === selectedBaseId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedBaseId(item.id)}
                    className={`rounded-xl border px-4 py-3 text-left text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      active
                        ? "border-orange-cta bg-orange-50 text-navy"
                        : "border-slate-200 bg-white text-ink hover:border-navy"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-sm font-bold text-navy">2. Select Useful Add-Ons (Optional)</p>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {ADDONS.map((addon) => {
                const checked = selectedAddons.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon.id)}
                    className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-all cursor-pointer ${
                      checked
                        ? "border-navy bg-beige-light text-navy font-semibold"
                        : "border-slate-200 bg-white text-ink hover:bg-slate-50"
                    }`}
                  >
                    <span>{addon.label}</span>
                    {checked ? (
                      <Check className="h-4 w-4 text-orange-cta shrink-0" aria-hidden="true" />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl bg-navy p-6 sm:p-7 text-white h-full flex flex-col justify-between">
            <div className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-orange-soft">
                Indicative Estimate
              </p>
              <div>
                <p className="font-heading text-2xl sm:text-3xl font-bold text-white">
                  {formatInr(totalMin)} – {formatInr(totalMax)}
                </p>
                <p className="mt-1 text-xs text-beige">
                  One-time milestone build • Zero hidden SaaS lock-in
                </p>
              </div>

              <div className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-sm">
                <Clock className="h-4 w-4 text-orange-soft shrink-0" aria-hidden="true" />
                <span>
                  Estimated Rollout:{" "}
                  <strong>
                    {weeksMin}–{weeksMax} weeks
                  </strong>{" "}
                  (Sample in 3–5 days)
                </span>
              </div>

              <p className="text-xs leading-relaxed text-slate-300">
                Final fixed quote is confirmed after our free requirement call and sample screen preview.
              </p>
            </div>

            <button
              type="button"
              onClick={proceedToQuote}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-orange-cta px-5 py-3.5 text-sm font-semibold text-white hover:bg-orange-hover transition-colors cursor-pointer"
            >
              <span>Lock Estimate &amp; Request Free Sample</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
