"use client";

import React, { useRef, useState } from "react";
import { Download, FileText, Loader2, CheckCircle2 } from "lucide-react";
import { trackFormSubmit } from "@/lib/analytics";
import {
  RECAPTCHA_SITE_KEY,
  RecaptchaBox,
  type RecaptchaBoxHandle,
} from "./RecaptchaBox";

export function BrochureGate({ sourcePage = "/" }: { sourcePage?: string }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [companyFax, setCompanyFax] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [recaptchaEnabled, setRecaptchaEnabled] = useState(Boolean(RECAPTCHA_SITE_KEY));
  const recaptchaRef = useRef<RecaptchaBoxHandle | null>(null);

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
      const token = recaptchaEnabled
        ? await (recaptchaRef.current?.execute() ?? Promise.resolve(""))
        : "";
      if (recaptchaEnabled && !token) {
        setError("reCAPTCHA verification did not complete. Please try again.");
        setLoading(false);
        return;
      }

      const res = await fetch("/api/brochure", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          companyFax,
          sourcePage,
          recaptchaToken: token,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to unlock brochure.");
        recaptchaRef.current?.reset();
      } else {
        trackFormSubmit("brochure", sourcePage);
        setDownloadUrl(data.downloadUrl || "/api/brochure/pdf");
        recaptchaRef.current?.reset();
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-3xl bg-beige p-6 sm:p-10 text-ink shadow-sm">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6 space-y-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-navy px-3 py-1 text-xs font-semibold text-white">
            <FileText className="h-3.5 w-3.5 text-orange-soft" aria-hidden="true" />
            Company Profile PDF
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
            Download the Techbird Labs Company Profile
          </h2>
          <p className="text-sm sm:text-base text-ink/90 leading-relaxed">
            Want to share our services, 9-step sample-first process, and contact details with your partners or management team? Enter your name and phone number to download the PDF immediately.
          </p>
        </div>

        <div className="lg:col-span-6">
          {downloadUrl ? (
            <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-700" aria-hidden="true" />
              <p className="mt-3 font-heading text-lg font-bold text-navy">
                Profile Unlocked!
              </p>
              <p className="mt-1 text-xs text-muted">
                Click below to download the PDF brochure.
              </p>
              <a
                href={downloadUrl}
                download="Techbird-Labs-Company-Profile.pdf"
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-orange-cta px-6 py-3 text-sm font-semibold text-white hover:bg-orange-hover transition-colors"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Company Profile (PDF)</span>
              </a>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-white p-5 sm:p-6 shadow-sm space-y-4"
            >
              <div className="hidden" aria-hidden="true">
                <input
                  type="text"
                  tabIndex={-1}
                  value={companyFax}
                  onChange={(e) => setCompanyFax(e.target.value)}
                />
              </div>

              {error ? (
                <p role="alert" className="text-xs font-semibold text-red-700">
                  {error}
                </p>
              ) : null}

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="brochure-name" className="block text-xs font-semibold text-navy">
                    Your Name *
                  </label>
                  <input
                    id="brochure-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="brochure-phone" className="block text-xs font-semibold text-navy">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="brochure-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
                  />
                </div>
              </div>

              <RecaptchaBox
                ref={recaptchaRef}
                onReadyChange={setRecaptchaEnabled}
              />

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-dark disabled:opacity-60 transition-colors cursor-pointer"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Download className="h-4 w-4" aria-hidden="true" />
                )}
                <span>Unlock &amp; Download PDF</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
