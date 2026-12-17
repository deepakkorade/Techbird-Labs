"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { SITE } from "@/data/site";
import { trackWhatsAppClick } from "@/lib/analytics";
import { useRecaptcha } from "./RecaptchaProvider";

export function WhatsAppButton() {
  const [showTop, setShowTop] = useState(false);
  const { enabled: recaptchaEnabled } = useRecaptcha();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      className={`fixed right-4 sm:right-5 z-50 hidden md:flex flex-col items-end gap-3 ${
        recaptchaEnabled ? "bottom-24" : "bottom-5"
      }`}
    >
      {showTop ? (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-navy shadow-md hover:bg-beige-light transition-all cursor-pointer"
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </button>
      ) : null}

      <a
        href={SITE.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick("floating_button")}
        aria-label="Chat with Techbird Labs on WhatsApp"
        className="group inline-flex items-center gap-2.5 rounded-full bg-[#0B6E5C] px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#075E54] transition-all"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </div>
  );
}
