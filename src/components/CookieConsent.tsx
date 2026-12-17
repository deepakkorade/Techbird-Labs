"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";

const COOKIE_EVENT = "techbird-cookie-consent-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(COOKIE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(COOKIE_EVENT, callback);
  };
}

function getConsentSnapshot(): boolean {
  try {
    return Boolean(window.localStorage.getItem("techbird_cookie_consent"));
  } catch {
    return true;
  }
}

export function CookieConsent() {
  const hasConsented = useSyncExternalStore(
    subscribe,
    getConsentSnapshot,
    () => true
  );

  const handleChoice = (choice: "accepted" | "essential") => {
    try {
      window.localStorage.setItem("techbird_cookie_consent", choice);
      window.dispatchEvent(new Event(COOKIE_EVENT));
    } catch {
      // Ignore storage error
    }
  };

  if (hasConsented) return null;

  return (
    <aside
      aria-label="Cookie consent"
      className="fixed bottom-16 md:bottom-4 left-4 right-4 z-40 mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-4 shadow-xl sm:left-5 sm:right-auto"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-ink">
          We use essential cookies for admin/language preferences and optional analytics to improve our Pune &amp; PCMC business tools.{" "}
          <Link href="/privacy-policy" className="font-semibold text-navy underline">
            Privacy Policy
          </Link>
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => handleChoice("essential")}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-ink hover:bg-slate-100 cursor-pointer"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => handleChoice("accepted")}
            className="rounded-lg bg-navy px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-navy-dark cursor-pointer"
          >
            Accept
          </button>
        </div>
      </div>
    </aside>
  );
}
