"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, RotateCcw, Sparkles, Check } from "lucide-react";

const WIZARD_BUSINESS_TYPES = [
  "Mechanical / Manufacturing",
  "School / Educational Institute",
  "Tuition / Coaching Class",
  "Construction / Real Estate",
  "Clinic / Dental Practice",
  "Hotel / Resort / Lodging & Restaurant",
  "Laundry / Dry Cleaning",
  "Retail Shop / Showroom",
  "Trader / Distributor",
  "Service Business",
];

const WIZARD_PROBLEMS = [
  {
    id: "ops",
    label: "Daily work is messy on Excel / paper (Stock, Fees, Attendance, Billing)",
    services: ["Custom Software / ERP"],
    recommendation: "Custom Business Software & Workflow Automation",
  },
  {
    id: "leads",
    label: "We need more local customers & enquiries from Pune / PCMC",
    services: ["Business Website", "Digital Marketing (GBP / Meta / Google Ads)"],
    recommendation: "Conversion Website + Google Business & Local Ads",
  },
  {
    id: "brand",
    label: "We need a professional Company Profile, Logo, Brochure or Catalogue",
    services: ["Graphic Design & Branding", "Business Website"],
    recommendation: "Brand Identity, Company Profile & Website Bundle",
  },
  {
    id: "all",
    label: "Both: streamline internal operations AND grow enquiries online",
    services: [
      "Custom Software / ERP",
      "Business Website",
      "Digital Marketing (GBP / Meta / Google Ads)",
    ],
    recommendation: "Complete Digital Foundation (Custom Software + Website + Local SEO)",
  },
];

const TEAM_SIZES = ["1–5 People", "6–20 People", "21–60 People", "60+ Staff"];

const PRIORITIES = [
  "See a clickable sample / prototype first",
  "Launch within 2–4 weeks",
  "Start small & add modules step-by-step",
];

export function SmartWizard() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [businessType, setBusinessType] = useState("");
  const [problemId, setProblemId] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [priority, setPriority] = useState("");

  const selectedProblem = WIZARD_PROBLEMS.find((p) => p.id === problemId);

  const buildSuggestedModules = () => {
    if (businessType.includes("School")) {
      return "Admissions, daily attendance, fee receipts, exam results & report cards + parent communication.";
    }
    if (businessType.includes("Tuition")) {
      return "Batch scheduling, quick attendance, automated fee reminders & test marks tracker.";
    }
    if (businessType.includes("Construction")) {
      return "Site progress tracking, material inward/stock, labour attendance & payouts, BOQ quotations & billing.";
    }
    if (businessType.includes("Manufacturing")) {
      return "Inventory & GRN, production job tracking, CRM quotations, employee attendance/leave & custom ERP.";
    }
    if (businessType.includes("Clinic")) {
      return "Patient history, appointment queue, multi-visit billing & WhatsApp reminders.";
    }
    if (businessType.includes("Laundry")) {
      return "Garment tagging, stage tracking, pickup/delivery logs & WhatsApp ready alerts.";
    }
    if (businessType.includes("Hotel") || businessType.includes("Lodging")) {
      return "Direct online room & table booking website, front-desk check-in/KYC, housekeeping & restaurant KOT billing.";
    }
    return "Tailored operational dashboard, enquiry tracking & local visibility setup.";
  };

  const goToPrefilledQuote = () => {
    const summary = `${businessType} | ${selectedProblem?.label || ""} | Team: ${teamSize} | Priority: ${priority}`;
    const services = selectedProblem?.services || ["Not Sure — Suggest the Right System"];
    const prefillMessage = `Recommended by Wizard: ${selectedProblem?.recommendation || "Custom System"}.\nSuggested modules: ${buildSuggestedModules()}\nTeam size: ${teamSize}. Priority: ${priority}.`;

    const params = new URLSearchParams({
      businessType,
      services: services.join(","),
      message: prefillMessage,
      wizard: summary,
    });
    router.push(`/contact?${params.toString()}#enquiry-form`);
  };

  const reset = () => {
    setStep(1);
    setBusinessType("");
    setProblemId("");
    setTeamSize("");
    setPriority("");
  };

  return (
    <div className="rounded-3xl border border-orange-soft/30 bg-white p-6 sm:p-8 shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-cta">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Not Sure What You Need?
          </span>
          <h3 className="mt-2 font-heading text-xl sm:text-2xl font-bold text-navy">
            60-Second Solution Finder
          </h3>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold text-muted">
          <span>Step {Math.min(step, 4)} of 4</span>
          {step > 1 ? (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-navy hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Restart</span>
            </button>
          ) : null}
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-orange-cta transition-all duration-300"
          style={{ width: `${(Math.min(step, 4) / 4) * 100}%` }}
        />
      </div>

      {step === 1 ? (
        <div className="mt-6">
          <p className="text-sm font-semibold text-navy">
            1. What type of business do you run?
          </p>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
            {WIZARD_BUSINESS_TYPES.map((bt) => (
              <button
                key={bt}
                type="button"
                onClick={() => {
                  setBusinessType(bt);
                  setStep(2);
                }}
                className={`rounded-xl border px-3.5 py-3 text-left text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  businessType === bt
                    ? "border-orange-cta bg-orange-50 text-navy font-semibold"
                    : "border-slate-200 bg-white text-ink hover:border-navy hover:bg-slate-50"
                }`}
              >
                {bt}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="mt-6">
          <p className="text-sm font-semibold text-navy">
            2. What is your biggest priority right now?
          </p>
          <div className="mt-3 grid gap-2.5">
            {WIZARD_PROBLEMS.map((prob) => (
              <button
                key={prob.id}
                type="button"
                onClick={() => {
                  setProblemId(prob.id);
                  setStep(3);
                }}
                className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all cursor-pointer ${
                  problemId === prob.id
                    ? "border-orange-cta bg-orange-50 text-navy font-semibold"
                    : "border-slate-200 bg-white text-ink hover:border-navy hover:bg-slate-50"
                }`}
              >
                {prob.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {step === 3 ? (
        <div className="mt-6">
          <p className="text-sm font-semibold text-navy">
            3. How many staff / team members will use the system?
          </p>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {TEAM_SIZES.map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => {
                  setTeamSize(sz);
                  setStep(4);
                }}
                className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all cursor-pointer ${
                  teamSize === sz
                    ? "border-orange-cta bg-orange-50 text-navy font-semibold"
                    : "border-slate-200 bg-white text-ink hover:border-navy hover:bg-slate-50"
                }`}
              >
                {sz}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {step === 4 ? (
        <div className="mt-6">
          <p className="text-sm font-semibold text-navy">
            4. How would you prefer to start?
          </p>
          <div className="mt-3 grid gap-2.5">
            {PRIORITIES.map((pr) => (
              <button
                key={pr}
                type="button"
                onClick={() => {
                  setPriority(pr);
                  setStep(5);
                }}
                className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all cursor-pointer ${
                  priority === pr
                    ? "border-orange-cta bg-orange-50 text-navy font-semibold"
                    : "border-slate-200 bg-white text-ink hover:border-navy hover:bg-slate-50"
                }`}
              >
                {pr}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {step === 5 ? (
        <div className="mt-6 rounded-2xl bg-navy p-6 text-white">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-soft">
            <Check className="h-4 w-4" aria-hidden="true" />
            <span>Recommended Starting Plan</span>
          </div>
          <h4 className="mt-2 font-heading text-xl font-bold text-white">
            {selectedProblem?.recommendation}
          </h4>
          <p className="mt-2 text-sm text-beige">
            Tailored for <strong>{businessType}</strong> ({teamSize})
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-200">
            Suggested focus: {buildSuggestedModules()}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={goToPrefilledQuote}
              className="inline-flex items-center gap-2 rounded-xl bg-orange-cta px-5 py-3 text-sm font-semibold text-white hover:bg-orange-hover transition-colors cursor-pointer"
            >
              <span>Pre-fill Quote Form &amp; Request Sample</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={reset}
              className="rounded-xl border border-white/25 px-4 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              Try Different Answers
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
