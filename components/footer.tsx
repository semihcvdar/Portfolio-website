"use client";

import { navLinks } from "@/lib/data";
import { useSiteTranslations } from "@/lib/use-site-translations";

export default function Footer() {
  const t = useSiteTranslations();

  return (
    <footer className="mt-8 border-t border-black/10 py-8 dark:border-white/10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-lg text-gray-950 dark:text-white">
          Semih<span className="text-[#00a86b] dark:text-[#00ff99]">.</span>
        </p>
        <nav className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-white/70">
          {navLinks.map((link) => (
            <a key={link.hash} href={link.hash}>
              {t[link.name.toLowerCase() as keyof typeof t] || link.name}
            </a>
          ))}
        </nav>
      </div>
      <p className="mx-auto mt-4 w-full max-w-6xl px-5 text-xs text-gray-500 dark:text-white/40">{t.footerText}</p>
    </footer>
  );
}
