"use client";

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { BsArrowRight, BsLinkedin } from "react-icons/bs";
import { FaGithub } from "react-icons/fa";
import { useSectionInView } from "@/lib/hooks";
import { useActiveSectionContext } from "@/context/active-section-context";
import { useSiteTranslations } from "@/lib/use-site-translations";
import { usePortfolio } from "@/context/portfolio-context";
import { DEFAULT_PROFILE_IMAGE_URL } from "@/lib/default-profile-image";

const BIRTH_DATE = { year: 2005, month: 1, day: 24 };

function ageInYears(now: Date) {
  let age = now.getFullYear() - BIRTH_DATE.year;
  const birthdayPassed =
    now.getMonth() > BIRTH_DATE.month ||
    (now.getMonth() === BIRTH_DATE.month && now.getDate() >= BIRTH_DATE.day);
  if (!birthdayPassed) age -= 1;
  return age;
}

export default function Intro() {
  const { ref } = useSectionInView("Home", 0.5);
  const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();
  const t = useSiteTranslations();
  const { data } = usePortfolio();
  const profileSrc = data.profileImageUrl?.trim() || DEFAULT_PROFILE_IMAGE_URL;
  const profileRemote = /^https?:\/\//i.test(profileSrc);
  const greeting = t.introTitle.replace(t.introName, "").trim();
  const age = ageInYears(new Date());

  const photo = profileRemote ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={profileSrc}
      alt={t.introTitle}
      className="h-full w-full rounded-full object-cover"
    />
  ) : (
    <Image
      src={profileSrc}
      alt={t.introTitle}
      width={420}
      height={420}
      quality={95}
      priority
      className="h-full w-full rounded-full object-cover"
    />
  );

  return (
    <section ref={ref} id="home" className="scroll-mt-28 pb-16 pt-2 lg:pb-24 lg:pt-4">
      <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="order-2 lg:order-1">
        <motion.p
          className="mb-4 text-sm text-gray-600 dark:text-white/70"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {t.roleLabel}
        </motion.p>
        <motion.h1
          className="text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
        >
          <span className="block text-gray-950 dark:text-white">{greeting}</span>
          <span className="group/name relative block w-fit text-[#00a86b] dark:text-[#00ff99]">
            <span
              aria-hidden="true"
              className="absolute inset-0 origin-left scale-x-0 bg-[#00a86b] transition-transform duration-500 ease-out group-hover/name:scale-x-100 dark:bg-[#00ff99]"
            />
            <span className="relative z-10 transition-colors duration-500 group-hover/name:text-[#07060e]">
              {t.introName}
            </span>
          </span>
        </motion.h1>
        <motion.div
          className="mt-6 space-y-1 text-base leading-7 text-gray-600 dark:text-white/70"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
        >
          <p>{t.introRole}</p>
          <p>{t.introLocation}</p>
        </motion.div>
        <motion.div
          className="mt-8 flex flex-wrap items-center gap-3"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18 }}
        >
          <Link
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full border border-[#00a86b] px-5 py-2.5 text-sm text-[#00a86b] transition hover:bg-[#00a86b] hover:text-[#0f0e1a] dark:border-[#00ff99] dark:text-[#00ff99] dark:hover:bg-[#00ff99]"
            onClick={() => {
              setActiveSection("Contact");
              setTimeOfLastClick(Date.now());
            }}
          >
            {t.contactMe}
            <BsArrowRight className="transition group-hover:translate-x-1" />
          </Link>
          <div className="flex shrink-0 items-center gap-3">
          <a
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#00a86b] text-[#00a86b] transition hover:bg-[#00a86b] hover:text-[#0f0e1a] dark:border-[#00ff99] dark:text-[#00ff99] dark:hover:bg-[#00ff99]"
            href="https://www.linkedin.com/in/semihcvdr/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <BsLinkedin />
          </a>
          <a
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#00a86b] text-[#00a86b] transition hover:bg-[#00a86b] hover:text-[#0f0e1a] dark:border-[#00ff99] dark:text-[#00ff99] dark:hover:bg-[#00ff99]"
            href="https://github.com/semihcvdar"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="order-1 flex justify-center lg:order-2"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="relative h-64 w-64 sm:h-80 sm:w-80">
          <div className="absolute inset-0 rounded-full border border-[#00a86b]/40 dark:border-[#00ff99]/30" />
          <div className="absolute inset-[-10px] animate-[spin_22s_linear_infinite] rounded-full border-2 border-dashed border-[#00a86b] dark:border-[#00ff99]" />
          <div className="absolute inset-3 overflow-hidden rounded-full border-4 border-[#f6f7fb] dark:border-[#0f0e1a]">
            {photo}
          </div>
        </div>
      </motion.div>
      </div>

      <dl className="mt-16 flex flex-wrap gap-x-16 gap-y-8">
        <div className="flex items-center gap-3">
          <dt className="sr-only">{t.ageLabel}</dt>
          <dd className="text-5xl font-semibold tracking-tight text-gray-950 dark:text-white" suppressHydrationWarning>
            {age}
          </dd>
          <dd className="max-w-[7rem] text-sm leading-5 text-gray-500 dark:text-white/55">{t.ageLabel}</dd>
        </div>
        <div className="flex items-center gap-3">
          <dt className="sr-only">{t.experienceYearsLabel}</dt>
          <dd className="text-5xl font-semibold tracking-tight text-gray-950 dark:text-white">1+</dd>
          <dd className="max-w-[8rem] text-sm leading-5 text-gray-500 dark:text-white/55">{t.experienceYearsLabel}</dd>
        </div>
      </dl>
    </section>
  );
}
