"use client";

import { FaGraduationCap } from "react-icons/fa";
import { useSiteTranslations } from "@/lib/use-site-translations";

export default function Education() {
  const t = useSiteTranslations();
  const schools = [
    { title: t.edu1Title, date: t.edu1Date, text: t.edu1Text },
    { title: t.edu2Title, date: t.edu2Date, text: t.edu2Text },
  ];

  return (
    <section id="education" className="mb-24 scroll-mt-28">
      <h2 className="mb-10 flex items-center justify-center gap-3 text-3xl font-medium tracking-tight text-gray-950 sm:text-4xl dark:text-white">
        <FaGraduationCap className="text-[#00a86b] dark:text-[#00ff99]" />
        {t.educationTitle}
      </h2>
      <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
        {schools.map((school) => (
          <article
            key={school.title}
            className="min-h-[14rem] rounded-2xl border border-black/10 bg-transparent p-6 text-left dark:border-white/15"
          >
            <h3 className="text-lg font-semibold text-gray-950 dark:text-white">{school.title}</h3>
            <p className="mt-2 text-sm text-gray-500 dark:text-white/45">{school.date}</p>
            <p className="mt-8 text-sm leading-6 text-gray-600 dark:text-white/70">{school.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
