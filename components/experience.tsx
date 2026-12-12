"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { usePortfolio } from "@/context/portfolio-context";
import { useSectionInView } from "@/lib/hooks";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/translations";

function timelineYear(date: string) {
  return date.match(/\d{4}/)?.[0] ?? date;
}

export default function Experience() {
  const { ref } = useSectionInView("Experience");
  const { language } = useLanguage();
  const t = translations[language];
  const { data } = usePortfolio();
  const items = data.experiences[language];

  return (
    <section ref={ref} id="experience" className="mb-24 scroll-mt-28">
      <SectionHeading>{t.experienceTitle}</SectionHeading>
      <ol className="mx-auto max-w-4xl">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li
              key={`${item.title}-${item.date}`}
              className="relative grid grid-cols-[4.25rem_1.25rem_minmax(0,1fr)] gap-x-4 pb-14 last:pb-0 sm:grid-cols-[6.5rem_1.5rem_minmax(0,1fr)] sm:gap-x-6"
            >
              <p className="pt-0.5 text-right text-3xl font-semibold leading-none tracking-tight text-neutral-500 sm:text-5xl dark:text-neutral-500">
                {timelineYear(item.date)}
              </p>
              <div className="relative flex justify-center">
                <span
                  className={`absolute top-2 w-px -translate-x-1/2 bg-gradient-to-b from-[#00ff99] via-[#60a5fa] to-[#a78bfa] ${
                    last ? "h-3" : "bottom-[-3.5rem]"
                  }`}
                />
                <span className="relative z-10 mt-1.5 h-3.5 w-3.5 rounded-full border-2 border-neutral-400 bg-[#f6f7fb] dark:border-white/50 dark:bg-[#0f0e1a]" />
              </div>
              <div className="min-w-0 text-left">
                <h3 className="text-lg font-semibold text-gray-950 dark:text-white">{item.title}</h3>
                {item.location ? (
                  <p className="mt-1 text-sm text-gray-500 dark:text-white/50">{item.location}</p>
                ) : null}
                <p className="mt-1 text-sm text-[#00a86b] dark:text-[#00ff99]">{item.date}</p>
                <p className="mt-3 leading-7 text-gray-700 dark:text-white/75">{item.description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
