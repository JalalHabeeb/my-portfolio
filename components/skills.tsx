"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { skillsData } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";
import { motion } from "framer-motion";

const fadeInAnimationVariants = {
  initial: {
    opacity: 0,
    y: 12,
  },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.03 * index,
      duration: 0.4,
      ease: "easeOut" as const,
    },
  }),
};

const Skills = () => {
  const { ref } = useSectionInView("Skills");

  return (
    <section
      ref={ref}
      className="md:grid md:grid-cols-[17rem_1fr] md:gap-10 scroll-mt-20 sm:scroll-mt-28"
      id="skills"
    >
      <SectionHeading>My Skills</SectionHeading>
      <ul className="flex flex-wrap content-start gap-2 sm:gap-2.5">
        {skillsData.map((skill, index) => (
          <motion.li
            key={index}
            className="rounded-full bg-surface px-4 py-2 text-sm font-medium sm:px-5 sm:py-2.5 sm:text-base"
            variants={fadeInAnimationVariants}
            initial="initial"
            whileInView="animate"
            viewport={{
              once: true,
            }}
            custom={index}
          >
            {skill}
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default Skills;
