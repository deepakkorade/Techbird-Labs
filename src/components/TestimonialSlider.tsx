"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/portfolio";

export function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  const prev = () => setIndex((i) => (i === 0 ? TESTIMONIALS.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === TESTIMONIALS.length - 1 ? 0 : i + 1));

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-cta">
          <Quote className="h-4 w-4" aria-hidden="true" />
          <span>Client Testimonials (Placeholders Ready to Replace)</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-navy hover:bg-beige-light transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="text-xs font-semibold text-muted">
            {index + 1} / {TESTIMONIALS.length}
          </span>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-navy hover:bg-beige-light transition-colors cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <blockquote className="mt-6 text-base sm:text-xl font-medium leading-relaxed text-navy">
        &ldquo;{current.quote}&rdquo;
      </blockquote>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <div>
          <p className="font-heading text-sm font-bold text-ink">{current.author}</p>
          <p className="text-xs text-muted">{current.business}</p>
        </div>
        <span className="rounded-full bg-beige-light px-3 py-1 text-xs font-semibold text-navy">
          {current.service}
        </span>
      </div>
    </div>
  );
}
