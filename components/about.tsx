"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";
import { useSiteTranslations } from "@/lib/use-site-translations";

export default function About() {
  const { ref } = useSectionInView("About");
  const t = useSiteTranslations();
  const paragraphs = [t.aboutText1, t.aboutText2, t.aboutText3, t.aboutText4];

  return (
    <motion.section
      ref={ref}
      className="mb-24 scroll-mt-28"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      id="about"
    >
      <SectionHeading>{t.aboutTitle}</SectionHeading>
      <div className="mx-auto max-w-3xl rounded-3xl border border-black/10 bg-white/80 p-6 leading-8 text-gray-700 shadow-sm dark:border-white/10 dark:bg-[#14141f] dark:text-white/75 sm:p-8">
        {paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className="mb-4 last:mb-0">
            {paragraph}
          </p>
        ))}
      </div>
    </motion.section>
  );
}
