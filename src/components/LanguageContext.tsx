"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { Language } from "@/data/site";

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

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("techbird_lang");
      if (saved === "en" || saved === "mr") {
        setLangState(saved);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem("techbird_lang", next);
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
