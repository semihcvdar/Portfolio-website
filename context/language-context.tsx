"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type Language = "en" | "tr";

type LanguageContextType = {
  language: Language;
  toggleLanguage: () => void;
  selectLanguage: (next: Language) => void;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [language, setLanguage] = useState<Language>("en");

  const selectLanguage = (next: Language) => {
    setLanguage(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("language", next);
    }
  };

  const toggleLanguage = () => {
    selectLanguage(language === "en" ? "tr" : "en");
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const localLanguage = window.localStorage.getItem("language") as Language | null;
      if (localLanguage) {
        setLanguage(localLanguage);
      }
    }
  }, []);

  return (
    <LanguageContext.Provider
      value={{
        language,
        toggleLanguage,
        selectLanguage,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);

  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageContextProvider");
  }

  return context;
} 