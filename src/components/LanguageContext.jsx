"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { translations } from "@/lib/translations";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("uz");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("abduqodir_lang");
      if (saved && ["uz", "ru", "en"].includes(saved)) {
        setLang(saved);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem("abduqodir_lang", lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang]);

  const value = {
    lang,
    setLang,
    t: translations[lang] || translations.uz,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
