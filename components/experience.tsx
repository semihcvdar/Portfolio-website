"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { usePortfolio } from "@/context/portfolio-context";
import { useSectionInView } from "@/lib/hooks";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/translations";

export default function Experience() {
  const { ref } = useSectionInView("Experience");
  const { language } = useLanguage();
  const t = translations[language];
  const { data } = usePortfolio();
  const items = data.experiences[language];

  return (
    <section ref={ref} id="experience" className="mb-24 scroll-mt-28">
      <SectionHeading>{t.experienceTitle}</SectionHeading>
      <ol className="mx-auto max-w-3xl space-y-4">
        {items.map((item) => (
          <li
            key={`${item.title}-${item.date}`}
            className="rounded-3xl border border-black/10 bg-white/80 p-6 text-left dark:border-white/10 dark:bg-[#14141f]"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <h3 className="text-lg font-semibold text-gray-950 dark:text-white">{item.title}</h3>
              <p className="shrink-0 text-sm text-[#00a86b] dark:text-[#00ff99]">{item.date}</p>
            </div>
            <p className="mt-1 text-sm text-gray-500 dark:text-white/50">{item.location}</p>
            <p className="mt-3 leading-7 text-gray-700 dark:text-white/75">{item.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
