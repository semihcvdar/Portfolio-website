"use client";

import React from 'react'
import SectionHeading from './section-heading';
import { usePortfolio } from '@/context/portfolio-context';
import { useSectionInView } from '@/lib/hooks';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/language-context';
import { translations } from '@/lib/translations';

const fadeInAnimationVariants = {
    initial: {
        opacity: 0,
        y: 12,
    },
     animate: (index: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: 0.015 * index,
            duration: 0.6,
            ease: "easeOut"
        },
}),

};

export default function Skills() {
    const { ref } = useSectionInView("Skills");
    const { language } = useLanguage();
    const { data } = usePortfolio();
    const skillsData = data.skills;

  return (
    <section 
    ref={ref}
    id="skills"
     className="mb-24 scroll-mt-28 text-center">

        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <SectionHeading>{translations[language].skillsTitle}</SectionHeading>
        </motion.div>
        
        <ul className="flex flex-wrap justify-center gap-2 text-lg text-gray-800 dark:text-white/80">
            {
              skillsData.map((skill, index) => (
                <motion.li
                  className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm text-gray-700 transition hover:border-[#00a86b] hover:text-[#00a86b] dark:border-white/15 dark:bg-[#14141f] dark:text-white/80 dark:hover:border-[#00ff99] dark:hover:text-[#00ff99]"
                  key={index}
                  variants={fadeInAnimationVariants}
                    initial="initial"
                    whileInView="animate"
                    viewport={{
                        once: true,
                    }}
                    custom={index}
                    whileHover={{
                        scale: 1.1,
                        transition: { duration: 0.2 }
                    }}
                  
                  >
                    
                    
                    {skill}
                    
                    </motion.li>
              )) }

        </ul>

    </section>
  )
}
