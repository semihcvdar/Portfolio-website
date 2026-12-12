"use client";

import React, { useState } from "react";
import { links } from "@/lib/data";
import Link from "next/link";
import clsx from "clsx";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";
import { useActiveSectionContext } from "@/context/active-section-context";
import { useSiteTranslations } from "@/lib/use-site-translations";
import LanguageToggle from "./language-toggle";

export default function Header() {
  const { activeSection, setActiveSection, setTimeOfLastClick } = useActiveSectionContext();
  const t = useSiteTranslations();
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (name: (typeof links)[number]["name"]) => {
    setActiveSection(name);
    setTimeOfLastClick(Date.now());
    setMenuOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-[#f6f7fb]/70 backdrop-blur-md dark:border-white/10 dark:bg-[#0b0a14]/70">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-5 py-5 sm:px-6">
        <a href="#home" className="shrink-0 text-[1.65rem] font-medium tracking-tight text-gray-950 dark:text-white">
          Semih <span className="text-[#00a86b] dark:text-[#00ff99]">.</span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          <nav className="flex items-center gap-7">
            {links.map((link) => (
              <Link
                key={link.hash}
                href={link.hash}
                className={clsx(
                  "text-[0.95rem] transition",
                  activeSection === link.name
                    ? "text-[#00a86b] underline decoration-2 underline-offset-[10px] dark:text-[#00ff99]"
                    : "text-gray-800 hover:text-gray-950 dark:text-white"
                )}
                onClick={() => go(link.name)}
              >
                {t[link.name.toLowerCase() as keyof typeof t] || link.name}
              </Link>
            ))}
          </nav>
          <LanguageToggle />
        </div>

        <button
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#00a86b] text-xl text-[#0f0e1a] lg:hidden dark:bg-[#00ff99]"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <HiOutlineX /> : <HiOutlineMenuAlt3 />}
        </button>
      </div>

      {menuOpen ? (
        <div className="absolute inset-x-0 top-full px-5 lg:hidden">
        <div className="rounded-2xl border border-black/10 bg-white/95 p-4 shadow-xl backdrop-blur dark:border-white/10 dark:bg-[#16161f]/95">
          <nav className="flex flex-col gap-3">
            {links.map((link) => (
              <Link
                key={link.hash}
                href={link.hash}
                className={clsx(
                  "text-base",
                  activeSection === link.name
                    ? "text-[#00a86b] dark:text-[#00ff99]"
                    : "text-gray-800 dark:text-white"
                )}
                onClick={() => go(link.name)}
              >
                {t[link.name.toLowerCase() as keyof typeof t] || link.name}
              </Link>
            ))}
          </nav>
          <div className="mt-4">
            <LanguageToggle />
          </div>
        </div>
        </div>
      ) : null}
    </header>
  );
}
