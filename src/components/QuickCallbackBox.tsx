"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, PhoneCall } from "lucide-react";
import { getSourceWithUtm, trackFormSubmit } from "@/lib/analytics";
import { useRecaptcha } from "./RecaptchaProvider";

interface QuickCallbackBoxProps {
  title?: string;
  subtitle?: string;
  defaultBusinessType?: string;
  defaultService?: string;
  sourcePage: string;
  compact?: boolean;
  onSuccess?: () => void;
}

export function QuickCallbackBox({
  title = "Request a Free 15-Minute Callback",
  subtitle = "Leave your name and number. Our Pune / PCMC team will call you within 2 business hours.",
  defaultBusinessType = "",
  defaultService = "15-Min Callback Request",
  sourcePage,
  compact = false,
  onSuccess,
}: QuickCallbackBoxProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [areaNote, setAreaNote] = useState("");
  const [companyFax, setCompanyFax] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const {
    enabled: recaptchaEnabled,
    execute: executeRecaptcha,
    reset: resetRecaptcha,
  } = useRecaptcha();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (phone.replace(/[^0-9]/g, "").length < 10) {
      setError("Please enter a valid 10-digit phone or WhatsApp number.");
      return;
    }

    setLoading(true);
    try {
      const token = recaptchaEnabled ? await executeRecaptcha() : "";
      if (recaptchaEnabled && !token) {
        setError("reCAPTCHA verification did not complete. Please try again.");
        setLoading(false);
        return;
      }

      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          businessType: defaultBusinessType || "Local Business",
          services: [defaultService],
          message: areaNote
            ? `Quick Callback Request (${areaNote})`
            : "Quick Callback Request",
          sourcePage: getSourceWithUtm(sourcePage),
          companyFax,
          recaptchaToken: token,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to send request. Please call +91-9763626413.");
        resetRecaptcha();
      } else {
        trackFormSubmit("callback", sourcePage);
        setDone(true);
        resetRecaptcha();
        onSuccess?.();
      }
    } catch {
      setError("Network error. Please call or WhatsApp +91-9763626413.");
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-700" aria-hidden="true" />
        <p className="mt-3 font-heading text-lg font-bold text-navy">
          Callback Scheduled!
        </p>
        <p className="mt-1 text-xs sm:text-sm text-ink">
          Thank you, {name}. We will call you on <strong>{phone}</strong> within 2 business hours.
        </p>
      </div>
    );
  }

  return (
    <div
      className={`rounded-2xl border border-orange-soft/40 bg-beige-light/70 ${
        compact ? "p-4 sm:p-5" : "p-6 sm:p-8"
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-cta text-white">
          <PhoneCall className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h3 className="font-heading text-lg sm:text-xl font-bold text-navy">{title}</h3>
          <p className="mt-1 text-xs sm:text-sm text-muted">{subtitle}</p>
        </div>
      </div>

      {error ? (
        <p role="alert" className="mt-3 text-xs font-semibold text-red-700">
          {error}
        </p>
      ) : null}

      <form onSubmit={handleSubmit} className="mt-4 space-y-3" noValidate>
        <div className="hidden" aria-hidden="true">
          <input
            type="text"
            tabIndex={-1}
            value={companyFax}
            onChange={(e) => setCompanyFax(e.target.value)}
          />
        </div>

        <div className={`grid gap-3 ${compact ? "grid-cols-1" : "sm:grid-cols-3"}`}>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name *"
            aria-label="Your Name"
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
          />
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone / WhatsApp *"
            aria-label="Phone or WhatsApp Number"
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
          />
          <input
            type="text"
            value={areaNote}
            onChange={(e) => setAreaNote(e.target.value)}
            placeholder="Area in Pune / PCMC (Optional)"
            aria-label="Area in Pune or PCMC"
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-dark disabled:opacity-60 transition-colors cursor-pointer"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <PhoneCall className="h-4 w-4 text-orange-soft" aria-hidden="true" />
          )}
          <span>Call Me Back</span>
        </button>
      </form>
    </div>
  );
}
