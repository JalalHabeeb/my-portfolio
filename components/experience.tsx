"use client";

import React from "react";
import clsx from "clsx";
import { motion } from "framer-motion";
import SectionHeading from "./section-heading";
import { earlierExperienceData, experiencesData } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";

const Experience = () => {
  // The section is taller than most viewports, so a 75% threshold never fires.
  const { ref } = useSectionInView("Experience", 0.3);

  return (
    <section
      ref={ref}
      id="experience"
      className="md:grid md:grid-cols-[17rem_1fr] md:gap-10 scroll-mt-20 sm:scroll-mt-28"
    >
      <SectionHeading>My Experience</SectionHeading>

      <div>
        <ol className="relative ml-2 border-l-4 border-accent dark:border-ink/25">
          {experiencesData.map((item, index) => (
            <motion.li
              key={`${item.company}-${item.date}`}
              className="relative pb-10 pl-6 sm:pl-8 last:pb-0"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <span
                aria-hidden="true"
                className={clsx(
                  "absolute -left-[12px] -top-0.5 h-5 w-5 rounded-full border-4 border-page",
                  index === 0 ? "bg-neon" : "bg-accent dark:bg-muted",
                )}
              />
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <h3 className="text-lg font-semibold">
                  {item.role}{" "}
                  <span className="block font-normal text-muted sm:inline">
                    <span className="hidden sm:inline">· </span>
                    {item.company}
                  </span>
                </h3>
                <p className="shrink-0 text-sm tabular-nums text-muted">
                  {item.date}
                </p>
              </div>
              <p className="text-sm text-muted">{item.location}</p>
              <p className="mt-3 leading-relaxed text-ink">
                {item.description}
              </p>
              <ul
                className="mt-3 flex flex-wrap gap-2"
                aria-label="Technologies"
              >
                {item.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-ink/20 px-2.5 py-0.5 text-xs font-medium text-muted"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ol>

        <div className="mt-10 sm:mt-14">
          <h3 className="font-display text-xl font-bold">Before tech</h3>
          <ul className="mt-4 divide-y divide-ink/10 rounded-[1.75rem] bg-surface py-1 sm:px-2">
            {earlierExperienceData.map((item) => (
              <li
                key={`${item.company}-${item.date}`}
                className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
              >
                <div>
                  <p className="font-medium">
                    {item.role}{" "}
                    <span className="block font-normal text-muted sm:inline">
                      <span className="hidden sm:inline">· </span>
                      {item.company}
                    </span>
                  </p>
                  <p className="mt-0.5 text-sm text-muted">{item.summary}</p>
                </div>
                <p className="shrink-0 text-sm tabular-nums text-muted">
                  {item.date}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Experience;
