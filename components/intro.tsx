"use client";

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { BsArrowRight, BsLinkedin } from "react-icons/bs";
import { FaGithubSquare } from "react-icons/fa";
import { useSectionInView } from "@/lib/hooks";
import { useActiveSectionContext } from "@/context/active-section-context";
import { useSiteTranslations } from "@/lib/use-site-translations";
import { usePortfolio } from "@/context/portfolio-context";
import { DEFAULT_PROFILE_IMAGE_URL } from "@/lib/default-profile-image";

export default function Intro() {
  const { ref } = useSectionInView("Home", 0.5);
  const {setActiveSection, setTimeOfLastClick} = useActiveSectionContext();
  const t = useSiteTranslations();
  const { data } = usePortfolio();
  const profileSrc = data.profileImageUrl?.trim() || DEFAULT_PROFILE_IMAGE_URL;
  const profileRemote = /^https?:\/\//i.test(profileSrc);

  // DevOps kelimelerini kalın yapmak için fonksiyon
  const renderDescription = (text: string) => {
    const parts = text.split(/\*\*(.*?)\*\*/);
    return parts.map((part, index) => {
      if (index % 2 === 1) {
        return <strong key={index}>{part}</strong>;
      }
      return part;
    });
  };

  const buttonVariants = {
    initial: { opacity: 0, y: 20, scale: 0.9 },
    animate: (index: number) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        delay: 0.1 * index,
        duration: 0.5,
        ease: "easeOut"
      }
    }),
    hover: {
      scale: 1.05,
      transition: { duration: 0.2 }
    }
  };

  return (
    <section
      ref={ref}
      id="home"
      className="mb-28 max-w-[70rem] text-center sm:mb-0 scroll-mt-[100rem]"
    >
      <div className="flex items-center justify-center">
        <div className="relative">
          <div className="absolute -inset-3 -z-10 rounded-full bg-gradient-to-tr from-violet-500 via-fuchsia-500 to-cyan-400 opacity-70 blur-2xl" />
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 125,
              duration: 0.7,
            }}
            className="rounded-full bg-gradient-to-tr from-violet-500 via-fuchsia-500 to-cyan-400 p-[3px] shadow-xl shadow-fuchsia-500/30"
          >
            {profileRemote ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={profileSrc}
                alt={t.introTitle}
                width={192}
                height={192}
                className="h-32 w-32 rounded-full object-cover border-[0.2rem] border-white dark:border-gray-900 sm:h-36 sm:w-36"
              />
            ) : (
              <Image
                src={profileSrc}
                alt={t.introTitle}
                width={192}
                height={192}
                quality={95}
                priority
                className="h-32 w-32 rounded-full object-cover border-[0.2rem] border-white dark:border-gray-900 sm:h-36 sm:w-36"
              />
            )}
          </motion.div>

          <motion.span
            className="absolute bottom-0 right-0 text-4xl"
            initial={{ opacity: 0, scale: 0, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{
              type: "spring",
              stiffness: 125,
              delay: 0.2,
              duration: 0.7,
            }}
          >
            👋
          </motion.span>
        </div>
      </div>

      <motion.div
        className="mb-10 mt-6 px-4 max-w-[46rem] mx-auto"
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          duration: 0.8,
          ease: "easeOut"
        }}
      >
        <h1 className="bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-6xl dark:from-violet-300 dark:via-fuchsia-300 dark:to-cyan-300">
          {t.introTitle}
        </h1>
        <p className="mt-5 text-lg font-medium !leading-[1.7] text-gray-700 sm:text-xl dark:text-white/80">
          {renderDescription(t.introDescription)}
        </p>
      </motion.div>

      <motion.div
        className="flex w-full max-w-md flex-col items-center justify-center gap-3 px-4 text-base font-medium sm:max-w-none sm:flex-row"
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          delay: 0.1,
          duration: 0.8,
          ease: "easeOut"
        }}
      >
        <motion.div
          className="w-full sm:w-auto"
          variants={buttonVariants}
          initial="initial"
          animate="animate"
          whileHover="hover"
          custom={0}
        >
          <Link
            href="#contact"
            className="group flex w-full items-center justify-center gap-2 rounded-full bg-fuchsia-600 bg-gradient-to-r from-violet-600 to-fuchsia-600 px-7 py-3 text-white shadow-lg shadow-fuchsia-500/30 outline-none transition hover:scale-105 hover:shadow-fuchsia-500/50 focus:scale-105 active:scale-100 sm:w-auto"
            onClick={() => {
              setActiveSection("Contact");
              setTimeOfLastClick(Date.now());
            }}
          >
            {t.contactMe}{" "}
            <BsArrowRight className="opacity-70 group-hover:translate-x-1 transition" />
          </Link>
        </motion.div>

        <div className="flex items-center gap-2">
        <motion.div
          variants={buttonVariants}
          initial="initial"
          animate="animate"
          whileHover="hover"
          custom={1}
        >
          <a
            className="flex h-12 w-12 items-center justify-center rounded-full borderBlack bg-white text-[#0a66c2] transition hover:scale-[1.15] hover:text-[#004182] focus:scale-[1.15] active:scale-105 cursor-pointer dark:bg-white/10 dark:text-sky-300 dark:hover:text-sky-200"
            href="https://www.linkedin.com/in/semihcvdr/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <BsLinkedin />
          </a>
        </motion.div>

        <motion.div
          variants={buttonVariants}
          initial="initial"
          animate="animate"
          whileHover="hover"
          custom={2}
        >
          <a
            className="flex h-12 w-12 items-center justify-center rounded-full borderBlack bg-white text-[1.35rem] text-gray-800 transition hover:scale-[1.15] hover:text-gray-950 focus:scale-[1.15] active:scale-105 cursor-pointer dark:bg-white/10 dark:text-white/90 dark:hover:text-white"
            href="https://github.com/semihcvdar"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithubSquare />
          </a>
        </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
