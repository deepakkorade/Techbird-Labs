"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { DesignGalleryItem } from "@/data/services";

export function DesignGalleryLightbox({ items }: { items: DesignGalleryItem[] }) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    if (activeIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
      if (e.key === "ArrowRight")
        setActiveIdx((i) => (i === null ? 0 : (i + 1) % items.length));
      if (e.key === "ArrowLeft")
        setActiveIdx((i) => (i === null ? 0 : (i - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIdx, items.length]);

  const activeItem = activeIdx !== null ? items[activeIdx] : null;

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2">
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIdx(idx)}
            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-md cursor-pointer"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-navy/90 px-2.5 py-1 text-xs font-semibold text-white">
                <Maximize2 className="h-3 w-3" aria-hidden="true" />
                <span>View Sample</span>
              </span>
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-orange-cta">
                  {item.category}
                </span>
                <span className="text-xs text-muted">{item.specs}</span>
              </div>
              <h3 className="mt-1.5 font-heading text-lg font-bold text-navy">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-muted">{item.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveIdx(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-orange-cta">
                  {activeItem.category} • {activeItem.specs}
                </p>
                <h3 className="font-heading text-lg font-bold text-navy">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveIdx(null)}
                aria-label="Close sample preview"
                className="rounded-lg border border-slate-200 p-2 text-navy hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-slate-100">
              <Image
                src={activeItem.image}
                alt={activeItem.title}
                fill
                sizes="100vw"
                className="object-contain p-2"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 px-5 py-3.5">
              <p className="text-sm text-muted">{activeItem.caption}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIdx((i) =>
                      i === null ? 0 : (i - 1 + items.length) % items.length
                    )
                  }
                  aria-label="Previous design sample"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-navy hover:bg-slate-50 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIdx((i) => (i === null ? 0 : (i + 1) % items.length))
                  }
                  aria-label="Next design sample"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-navy hover:bg-slate-50 cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
