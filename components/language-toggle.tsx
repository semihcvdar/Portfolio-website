"use client";

import { useLanguage } from "@/context/language-context";

export default function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      className="flex h-10 items-center rounded-full bg-[#00a86b] px-4 text-sm font-medium text-[#0f0e1a] transition hover:bg-[#00c973] dark:bg-[#00ff99]"
      onClick={toggleLanguage}
    >
      {language === "en" ? "TR" : "EN"}
    </button>
  );
}
