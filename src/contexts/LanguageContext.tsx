import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Language } from "@/types";
import { languages, t as translate } from "@/lib/languages";

interface LanguageContextType {
  currentLanguage: Language;
  setCurrentLanguage: (language: Language) => void;
  t: (key: string) => string;
  showLanguageSelector: boolean;
  setShowLanguageSelector: (show: boolean) => void;
  isFirstVisit: boolean;
  setIsFirstVisit: (first: boolean) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

function detectBrowserLanguage(): Language {
  const browserLang = navigator.language.split("-")[0];
  const detectedLang = languages.find((lang) => lang.code === browserLang);
  return detectedLang || languages[0]; // Default to English
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [currentLanguage, setCurrentLanguage] = useState<Language>(languages[0]);
  const [showLanguageSelector, setShowLanguageSelector] = useState(false);
  const [isFirstVisit, setIsFirstVisit] = useState(true);

  useEffect(() => {
    const storedLang = localStorage.getItem("selectedLanguage");
    const hasVisited = localStorage.getItem("hasVisitedBefore");

    if (storedLang) {
      const lang = languages.find((l) => l.code === storedLang);
      if (lang) {
        setCurrentLanguage(lang);
        setIsFirstVisit(false);
      }
    } else {
      // Auto-detect language on first visit
      const detected = detectBrowserLanguage();
      setCurrentLanguage(detected);
    }

    if (!hasVisited) {
      setShowLanguageSelector(true);
    } else {
      setIsFirstVisit(false);
    }
  }, []);

  const handleSetLanguage = (language: Language) => {
    setCurrentLanguage(language);
    localStorage.setItem("selectedLanguage", language.code);
    localStorage.setItem("hasVisitedBefore", "true");
    setIsFirstVisit(false);
  };

  const t = (key: string) => translate(key, currentLanguage.code);

  return (
    <LanguageContext.Provider
      value={{
        currentLanguage,
        setCurrentLanguage: handleSetLanguage,
        t,
        showLanguageSelector,
        setShowLanguageSelector,
        isFirstVisit,
        setIsFirstVisit,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
