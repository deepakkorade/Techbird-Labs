import React from "react";
import { CheckCircle2, Code2 } from "lucide-react";
import type { ProcessStepItem } from "@/data/process";

interface ProcessStepProps {
  step: ProcessStepItem;
  variant?: "condensed" | "detailed";
}

export function ProcessStep({ step, variant = "detailed" }: ProcessStepProps) {
  if (variant === "condensed") {
    return (
      <div
        className={`relative rounded-2xl p-5 transition-all ${
          step.isSdlc
            ? "bg-navy text-white shadow-md ring-2 ring-orange-soft/50"
            : "border border-slate-200 bg-white text-ink shadow-sm"
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex h-8 w-8 items-center justify-center rounded-lg font-heading text-xs font-bold ${
              step.isSdlc
                ? "bg-orange-cta text-white"
                : "bg-beige text-navy"
            }`}
          >
            {step.stepNumber}
          </span>
          {step.isSdlc ? (
            <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-orange-soft">
              Core Engineering
            </span>
          ) : null}
        </div>
        <h3
          className={`mt-3 font-heading text-base font-bold ${
            step.isSdlc ? "text-white" : "text-navy"
          }`}
        >
          {step.title}
        </h3>
        <p
          className={`mt-1.5 text-xs leading-relaxed ${
            step.isSdlc ? "text-slate-200" : "text-muted"
          }`}
        >
          {step.shortDesc}
        </p>
      </div>
    );
  }

  return (
    <article
      className={`rounded-2xl p-6 sm:p-7 transition-all ${
        step.isSdlc
          ? "bg-navy text-white shadow-lg ring-2 ring-orange-cta"
          : "border border-slate-200 bg-white text-ink shadow-sm"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex h-11 w-11 items-center justify-center rounded-xl font-heading text-base font-bold ${
              step.isSdlc
                ? "bg-orange-cta text-white"
                : "bg-beige text-navy"
            }`}
          >
            {step.stepNumber}
          </span>
          <div>
            <h3
              className={`font-heading text-xl font-bold ${
                step.isSdlc ? "text-white" : "text-navy"
              }`}
            >
              {step.title}
            </h3>
            <p
              className={`text-xs font-semibold ${
                step.isSdlc ? "text-orange-soft" : "text-orange-cta"
              }`}
            >
              Deliverable: {step.deliverable}
            </p>
          </div>
        </div>

        {step.isSdlc ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-beige">
            <Code2 className="h-3.5 w-3.5 text-orange-soft" aria-hidden="true" />
            SDLC Engineering Phase
          </span>
        ) : null}
      </div>

      <p
        className={`mt-4 text-sm sm:text-base leading-relaxed ${
          step.isSdlc ? "text-slate-200" : "text-muted"
        }`}
      >
        {step.fullDesc}
      </p>

      {step.subPoints && step.subPoints.length > 0 ? (
        <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 border-t border-white/15 pt-5">
          {step.subPoints.map((pt) => (
            <li key={pt} className="flex items-start gap-2 text-sm text-slate-100">
              <CheckCircle2
                className="h-4 w-4 text-orange-soft shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
