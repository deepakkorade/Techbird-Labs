"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";
import type { Language } from "@/data/site";

const LANG_EVENT = "techbird-lang-change";

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  toggleLang: () => {},
});

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LANG_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LANG_EVENT, callback);
  };
}

function getLanguageSnapshot(): Language {
  try {
    const saved = window.localStorage.getItem("techbird_lang");
    return saved === "mr" ? "mr" : "en";
  } catch {
    return "en";
  }
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore<Language>(
    subscribe,
    getLanguageSnapshot,
    () => "en"
  );

  const setLang = (next: Language) => {
    try {
      window.localStorage.setItem("techbird_lang", next);
      window.dispatchEvent(new Event(LANG_EVENT));
    } catch {
      // Ignore storage restrictions
    }
  };

  const toggleLang = () => setLang(lang === "en" ? "mr" : "en");

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
