"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const choice = window.localStorage.getItem("techbird_cookie_consent");
      if (!choice) setVisible(true);
    } catch {
      // Ignore storage error
    }
  }, []);

  const handleChoice = (choice: "accepted" | "essential") => {
    try {
      window.localStorage.setItem("techbird_cookie_consent", choice);
    } catch {
      // Ignore
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-4 shadow-xl sm:left-5 sm:right-auto"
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
