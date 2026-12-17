"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, Phone, PhoneCall, X } from "lucide-react";
import { SITE } from "@/data/site";
import { trackWhatsAppClick } from "@/lib/analytics";
import { QuickCallbackBox } from "./QuickCallbackBox";

/**
 * Sticky mobile conversion bar + quick callback modal.
 * Keeps Call, WhatsApp, and Free Callback one tap away on mobile devices.
 */
export function MobileActionBar() {
  const pathname = usePathname();
  const [modalOpen, setModalOpen] = useState(false);

  // Hide on /admin dashboard
  if (pathname.startsWith("/admin")) return null;

  return (
    <>
      <div
        aria-label="Quick contact actions"
        className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-3 border-t border-slate-200 bg-white/95 backdrop-blur-md shadow-[0_-4px_16px_rgba(15,55,77,0.08)] md:hidden"
      >
        <a
          href={SITE.phoneHref}
          className="flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-semibold text-navy hover:bg-slate-50"
        >
          <Phone className="h-4 w-4 text-orange-cta" aria-hidden="true" />
          <span>Call Now</span>
        </a>

        <a
          href={SITE.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick("mobile_bottom_bar")}
          className="flex flex-col items-center justify-center gap-1 bg-[#0B6E5C] py-2.5 text-[11px] font-semibold text-white hover:bg-[#075E54]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="flex flex-col items-center justify-center gap-1 bg-orange-cta py-2.5 text-[11px] font-semibold text-white hover:bg-orange-hover cursor-pointer"
        >
          <PhoneCall className="h-4 w-4" aria-hidden="true" />
          <span>Free Callback</span>
        </button>
      </div>

      {modalOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Request a Free 15-Minute Callback"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-2 flex items-center justify-end">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close callback form"
                className="rounded-lg border border-slate-200 p-1.5 text-navy hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <QuickCallbackBox
              compact
              sourcePage={`${pathname} (mobile-callback)`}
              defaultService="Mobile Quick Callback"
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
