"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { usePortfolio } from "@/context/portfolio-context";
import { useSectionInView } from "@/lib/hooks";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/translations";
import type { ExperienceItemJson } from "@/lib/portfolio-types";

function timelineYear(date: string) {
  return date.match(/\d{4}/)?.[0] ?? date;
}

function splitRole(title: string) {
  const marker = title.lastIndexOf(" - ");
  if (marker === -1) return { role: title, company: title };
  return { role: title.slice(0, marker), company: title.slice(marker + 3) };
}

function dateEdges(date: string) {
  const [start, end] = date.split(" - ");
  return { start: start?.trim() ?? date, end: (end ?? start)?.trim() ?? date };
}

function groupExperiences(items: ExperienceItemJson[]) {
  const groups: ExperienceItemJson[][] = [];
  for (const item of items) {
    const previous = groups[groups.length - 1];
    const sameCompany =
      previous &&
      splitRole(previous[0].title).company === splitRole(item.title).company &&
      previous[0].location === item.location;
    if (sameCompany) previous.push(item);
    else groups.push([item]);
  }
  return groups;
}

export default function Experience() {
  const { ref } = useSectionInView("Experience");
  const { language } = useLanguage();
  const t = translations[language];
  const { data } = usePortfolio();
  const groups = groupExperiences(data.experiences[language]);

  return (
    <section ref={ref} id="experience" className="mb-24 scroll-mt-28">
      <SectionHeading>{t.experienceTitle}</SectionHeading>
      <ol className="mx-auto max-w-4xl">
        {groups.map((group, index) => {
          const last = index === groups.length - 1;
          const newest = group[0];
          const oldest = group[group.length - 1];
          const company = splitRole(newest.title).company;
          const span = `${dateEdges(oldest.date).start} - ${dateEdges(newest.date).end}`;
          const steps = [...group].reverse();

          return (
            <li
              key={`${company}-${oldest.date}`}
              className="relative grid grid-cols-[4.25rem_1.25rem_minmax(0,1fr)] gap-x-4 pb-14 last:pb-0 sm:grid-cols-[6.5rem_1.5rem_minmax(0,1fr)] sm:gap-x-6"
            >
              <p className="pt-0.5 text-right text-3xl font-semibold leading-none tracking-tight text-neutral-500 sm:text-5xl">
                {timelineYear(oldest.date)}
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
                {steps.length === 1 ? (
                  <RoleBlock
                    title={newest.title}
                    location={newest.location}
                    date={newest.date}
                    description={newest.description}
                  />
                ) : (
                  <div className="rounded-2xl border border-black/10 p-4 dark:border-white/15 sm:p-5">
                    <h3 className="text-lg font-semibold text-gray-950 dark:text-white">{company}</h3>
                    {newest.location ? (
                      <p className="mt-1 text-sm text-gray-500 dark:text-white/50">{newest.location}</p>
                    ) : null}
                    <p className="mt-1 text-sm text-[#00a86b] dark:text-[#00ff99]">{span}</p>
                    <div className="mt-5">
                      {steps.map((step, stepIndex) => (
                        <div key={`${step.title}-${step.date}`}>
                          {stepIndex > 0 ? (
                            <div className="my-4 flex items-center gap-3 text-sm text-[#00a86b] dark:text-[#00ff99]">
                              <span className="h-px flex-1 bg-[#00a86b]/30 dark:bg-[#00ff99]/30" />
                              <span>{t.promotionLabel}</span>
                              <span className="h-px flex-1 bg-[#00a86b]/30 dark:bg-[#00ff99]/30" />
                            </div>
                          ) : null}
                          <h4 className="font-semibold text-gray-950 dark:text-white">
                            {splitRole(step.title).role}
                          </h4>
                          <p className="mt-1 text-sm text-[#00a86b] dark:text-[#00ff99]">{step.date}</p>
                          <p className="mt-2 leading-7 text-gray-700 dark:text-white/75">{step.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function RoleBlock({
  title,
  location,
  date,
  description,
}: {
  title: string;
  location: string;
  date: string;
  description: string;
}) {
  return (
    <>
      <h3 className="text-lg font-semibold text-gray-950 dark:text-white">{title}</h3>
      {location ? <p className="mt-1 text-sm text-gray-500 dark:text-white/50">{location}</p> : null}
      <p className="mt-1 text-sm text-[#00a86b] dark:text-[#00ff99]">{date}</p>
      <p className="mt-3 leading-7 text-gray-700 dark:text-white/75">{description}</p>
    </>
  );
}
