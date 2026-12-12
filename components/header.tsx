"use client";

import React from "react";
import { links } from "@/lib/data";
import Link from "next/link";
import clsx from "clsx";
import { useActiveSectionContext } from "@/context/active-section-context";
import { useSiteTranslations } from "@/lib/use-site-translations";
import ThemeToggle from "./theme-toggle";
import LanguageToggle from "./language-toggle";

export default function Header() {
  const { activeSection, setActiveSection, setTimeOfLastClick } = useActiveSectionContext();
  const t = useSiteTranslations();

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-[#f6f7fb]/75 backdrop-blur-md dark:border-white/10 dark:bg-[#0b0a14]/45">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <a href="#home" className="shrink-0 text-xl font-medium tracking-tight text-gray-950 dark:text-white">
          Semih<span className="text-[#00a86b] dark:text-[#00ff99]">.</span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.hash}
              href={link.hash}
              className={clsx(
                "text-sm text-gray-700 transition hover:text-gray-950 dark:text-white/80 dark:hover:text-white",
                activeSection === link.name && "text-[#00a86b] underline decoration-2 underline-offset-8 dark:text-[#00ff99]"
              )}
              onClick={() => {
                setActiveSection(link.name);
                setTimeOfLastClick(Date.now());
              }}
            >
              {t[link.name.toLowerCase() as keyof typeof t] || link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LanguageToggle />
        </div>
      </div>

      <nav className="mx-auto flex w-full max-w-6xl flex-wrap gap-x-4 gap-y-2 px-5 pb-3 md:hidden">
        {links.map((link) => (
          <Link
            key={link.hash}
            href={link.hash}
            className={clsx(
              "shrink-0 text-sm text-gray-700 dark:text-white/80",
              activeSection === link.name && "text-[#00a86b] underline decoration-2 underline-offset-8 dark:text-[#00ff99]"
            )}
            onClick={() => {
              setActiveSection(link.name);
              setTimeOfLastClick(Date.now());
            }}
          >
            {t[link.name.toLowerCase() as keyof typeof t] || link.name}
          </Link>
        ))}
      </nav>
    </header>
  );
}
