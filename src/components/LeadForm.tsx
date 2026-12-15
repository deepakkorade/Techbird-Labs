"use client";

import React, { useRef, useState } from "react";
import { Calendar, CheckCircle2, FileUp, Loader2, MessageCircle, Send } from "lucide-react";
import {
  BUDGET_RANGES,
  BUSINESS_TYPES,
  DEMO_SLOTS,
  SERVICE_OPTIONS,
  SITE,
  TRANSLATIONS,
} from "@/data/site";
import { trackFormSubmit, trackWhatsAppClick } from "@/lib/analytics";
import { useLanguage } from "./LanguageContext";
import {
  RECAPTCHA_SITE_KEY,
  RecaptchaBox,
  type RecaptchaBoxHandle,
} from "./RecaptchaBox";

interface LeadFormProps {
  defaultTab?: "quote" | "demo";
  prefillBusinessType?: string;
  prefillServices?: string[];
  prefillMessage?: string;
  wizardSummary?: string;
  sourcePage?: string;
}

export function LeadForm({
  defaultTab = "quote",
  prefillBusinessType = "",
  prefillServices = [],
  prefillMessage = "",
  wizardSummary = "",
  sourcePage = "/contact",
}: LeadFormProps) {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  const [tab, setTab] = useState<"quote" | "demo">(defaultTab);

  // Quote state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [businessType, setBusinessType] = useState(prefillBusinessType);
  const [services, setServices] = useState<string[]>(prefillServices);
  const [budgetRange, setBudgetRange] = useState("");
  const [message, setMessage] = useState(prefillMessage);
  const [file, setFile] = useState<File | null>(null);
  const [companyFax, setCompanyFax] = useState(""); // Honeypot

  // Demo state
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredSlot, setPreferredSlot] = useState<string>(DEMO_SLOTS[0]);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedType, setSubmittedType] = useState<"quote" | "demo" | null>(null);
  const [recaptchaEnabled, setRecaptchaEnabled] = useState(Boolean(RECAPTCHA_SITE_KEY));
  const recaptchaRef = useRef<RecaptchaBoxHandle | null>(null);

  const toggleService = (option: string) => {
    setServices((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    );
  };

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (phone.replace(/[^0-9]/g, "").length < 10) {
      setError("Please enter a valid 10-digit phone or WhatsApp number.");
      return;
    }

    setSubmitting(true);
    try {
      const token = recaptchaEnabled
        ? await (recaptchaRef.current?.execute() ?? Promise.resolve(""))
        : "";
      if (recaptchaEnabled && !token) {
        setError("reCAPTCHA verification did not complete. Please try again.");
        setSubmitting(false);
        return;
      }

      const formData = new FormData();
      formData.append("name", name);
      formData.append("phone", phone);
      formData.append("email", email);
      formData.append("businessType", businessType);
      formData.append("services", JSON.stringify(services));
      formData.append("budgetRange", budgetRange);
      formData.append("message", message);
      formData.append("wizardSummary", wizardSummary);
      formData.append("sourcePage", sourcePage);
      formData.append("companyFax", companyFax);
      formData.append("recaptchaToken", token);
      if (file) {
        formData.append("attachment", file);
      }

      const res = await fetch("/api/leads", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not submit form. Please try WhatsApp.");
        recaptchaRef.current?.reset();
      } else {
        trackFormSubmit("quote", sourcePage);
        setSubmittedType("quote");
        recaptchaRef.current?.reset();
      }
    } catch {
      setError("Network error. Please call or WhatsApp +91-9763626413.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDemoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (phone.replace(/[^0-9]/g, "").length < 10) {
      setError("Please enter a valid 10-digit phone or WhatsApp number.");
      return;
    }
    if (!preferredDate) {
      setError("Please select a preferred date for your free demo.");
      return;
    }

    setSubmitting(true);
    try {
      const token = recaptchaEnabled
        ? await (recaptchaRef.current?.execute() ?? Promise.resolve(""))
        : "";
      if (recaptchaEnabled && !token) {
        setError("reCAPTCHA verification did not complete. Please try again.");
        setSubmitting(false);
        return;
      }

      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          businessType,
          preferredDate,
          preferredSlot,
          message,
          sourcePage,
          companyFax,
          recaptchaToken: token,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not schedule demo right now.");
        recaptchaRef.current?.reset();
      } else {
        trackFormSubmit("demo", sourcePage);
        setSubmittedType("demo");
        recaptchaRef.current?.reset();
      }
    } catch {
      setError("Network error. Please call or WhatsApp +91-9763626413.");
    } finally {
      setSubmitting(false);
    }
  };

  const minDate = new Date().toISOString().split("T")[0];

  if (submittedType) {
    const waText = encodeURIComponent(
      `Hello Techbird Labs, I just submitted a ${submittedType} request (${name}, ${phone}).`
    );
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-700" aria-hidden="true" />
        <h3 className="mt-4 font-heading text-2xl font-bold text-navy">
          {submittedType === "demo"
            ? "Free Demo Slot Requested!"
            : "Enquiry Received — Thank You!"}
        </h3>
        <p className="mt-2 text-sm text-ink max-w-md mx-auto">
          We have received your details and notified our Pune / PCMC team. {SITE.responsePromise}.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`https://wa.me/${SITE.phoneRaw}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("post_form_submit")}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0B6E5C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#075E54] transition-colors"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Continue on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedType(null);
              setMessage("");
              setFile(null);
            }}
            className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy hover:bg-slate-50 cursor-pointer"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
      {/* Tabs: Quote vs Free Demo */}
      <div
        role="tablist"
        aria-label="Enquiry type"
        className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === "quote"}
          onClick={() => {
            setTab("quote");
            setError("");
          }}
          className={`flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
            tab === "quote"
              ? "bg-navy text-white shadow-sm"
              : "text-ink hover:text-navy"
          }`}
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{t.quoteTab}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "demo"}
          onClick={() => {
            setTab("demo");
            setError("");
          }}
          className={`flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
            tab === "demo"
              ? "bg-navy text-white shadow-sm"
              : "text-ink hover:text-navy"
          }`}
        >
          <Calendar className="h-4 w-4" aria-hidden="true" />
          <span>{t.demoTab}</span>
        </button>
      </div>

      {wizardSummary ? (
        <div className="mt-4 rounded-xl border border-orange-soft/50 bg-beige-light px-4 py-3 text-xs text-navy">
          <strong className="font-semibold">Pre-filled from Recommendation Wizard:</strong>{" "}
          {wizardSummary}
        </div>
      ) : null}

      {error ? (
        <div
          role="alert"
          className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
        >
          {error}
        </div>
      ) : null}

      <form
        onSubmit={tab === "quote" ? handleQuoteSubmit : handleDemoSubmit}
        className="mt-6 space-y-5"
        noValidate
      >
        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="companyFax">Company Fax (Leave blank)</label>
          <input
            id="companyFax"
            name="companyFax"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={companyFax}
            onChange={(e) => setCompanyFax(e.target.value)}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="lead-name" className="block text-sm font-semibold text-navy">
              Your Name <span className="text-orange-cta">*</span>
            </label>
            <input
              id="lead-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Rajesh Kulkarni"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="lead-phone" className="block text-sm font-semibold text-navy">
              Phone / WhatsApp Number <span className="text-orange-cta">*</span>
            </label>
            <input
              id="lead-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98XXXXXXXX"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="lead-email" className="block text-sm font-semibold text-navy">
              Email Address
            </label>
            <input
              id="lead-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@yourbusiness.com"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="lead-business-type" className="block text-sm font-semibold text-navy">
              Business Type
            </label>
            <select
              id="lead-business-type"
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
            >
              <option value="">Select your industry / type</option>
              {BUSINESS_TYPES.map((bt) => (
                <option key={bt} value={bt}>
                  {bt}
                </option>
              ))}
            </select>
          </div>
        </div>

        {tab === "quote" ? (
          <>
            <fieldset>
              <legend className="text-sm font-semibold text-navy">
                Services Needed (Select one or more)
              </legend>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {SERVICE_OPTIONS.map((option) => {
                  const checked = services.includes(option);
                  return (
                    <label
                      key={option}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition-colors ${
                        checked
                          ? "border-orange-cta bg-orange-50 text-navy font-semibold"
                          : "border-slate-200 bg-white text-ink hover:bg-slate-50"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleService(option)}
                        className="h-4 w-4 accent-[#E8590C]"
                      />
                      <span>{option}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="lead-budget" className="block text-sm font-semibold text-navy">
                  Estimated Budget Range
                </label>
                <select
                  id="lead-budget"
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
                >
                  <option value="">Select budget range</option>
                  {BUDGET_RANGES.map((range) => (
                    <option key={range} value={range}>
                      {range}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="lead-file" className="block text-sm font-semibold text-navy">
                  Attach Requirement / Sample Format (Optional)
                </label>
                <label
                  htmlFor="lead-file"
                  className="mt-1.5 flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-2 text-xs text-muted hover:border-navy"
                >
                  <FileUp className="h-4 w-4 text-navy shrink-0" aria-hidden="true" />
                  <span className="truncate">
                    {file ? `${file.name} (${Math.round(file.size / 1024)} KB)` : "PDF, Excel, Doc or Image (max 5 MB)"}
                  </span>
                  <input
                    id="lead-file"
                    type="file"
                    accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                    className="sr-only"
                  />
                </label>
              </div>
            </div>
          </>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="demo-date" className="block text-sm font-semibold text-navy">
                Preferred Date <span className="text-orange-cta">*</span>
              </label>
              <input
                id="demo-date"
                type="date"
                min={minDate}
                required
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="demo-slot" className="block text-sm font-semibold text-navy">
                Preferred Time Slot (IST) <span className="text-orange-cta">*</span>
              </label>
              <select
                id="demo-slot"
                value={preferredSlot}
                onChange={(e) => setPreferredSlot(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
              >
                {DEMO_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        <div>
          <label htmlFor="lead-message" className="block text-sm font-semibold text-navy">
            {tab === "demo"
              ? "What would you like to see in the demo?"
              : "Tell us briefly how your business runs today"}
          </label>
          <textarea
            id="lead-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="e.g. We manage 35 staff in Bhosari MIDC and want stock + attendance + quotation tracking..."
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
          />
        </div>

        <RecaptchaBox
          ref={recaptchaRef}
          onReadyChange={setRecaptchaEnabled}
        />

        <button
          type="submit"
          disabled={submitting}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-cta px-6 py-3.5 text-base font-semibold text-white shadow-sm hover:bg-orange-hover disabled:opacity-60 transition-colors cursor-pointer"
        >
          {submitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              <span>Sending...</span>
            </>
          ) : tab === "demo" ? (
            <span>Book Free Demo / Consultation</span>
          ) : (
            <span>Send Enquiry &amp; Get Sample Plan</span>
          )}
        </button>

        <p className="text-center text-xs text-muted">
          No spam. Your details are used only to respond to your enquiry within 2 business hours.
        </p>
      </form>
    </div>
  );
}
