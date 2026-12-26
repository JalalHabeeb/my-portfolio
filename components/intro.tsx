"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { BsArrowRight, BsLinkedin } from "react-icons/bs";
import { HiDownload } from "react-icons/hi";
import { FaGithub } from "react-icons/fa";
import HeroMark from "./hero-mark";
import { useSectionInView } from "@/lib/hooks";
import { useActiveSectionContext } from "@/context/active-section";

const iconLinkClass =
  "flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink/20 text-lg text-ink transition hover:border-neon hover:shadow-glow";

const Intro = () => {
  const { ref } = useSectionInView("Home", 0.5);
  const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();

  return (
    <section
      ref={ref}
      className="flex scroll-mt-[100rem] items-center justify-between gap-12 pt-4 sm:pt-10"
      id="home"
    >
      <motion.div
        className="flex max-w-[42rem] flex-col items-start"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="flex items-center gap-3">
          <HeroMark className="w-9 shrink-0 md:hidden" />
          <div className="inline-flex items-center gap-2 rounded-full bg-surface py-1 pl-1 pr-4 sm:gap-3 text-sm text-ink">
            <Image
              src="/jalal.jpg"
              alt="Portrait of Jalal"
              width={64}
              height={64}
              quality={95}
              priority
              className="h-8 w-8 rounded-full object-cover"
            />
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-neon" />
            </span>
            Currently at Appical · Amsterdam
          </div>
        </div>

        <h1 className="mt-6 text-balance sm:mt-8 font-display text-[2.6rem] font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl lg:leading-[1.02]">
          Hi, I&apos;m Jalal. I build web apps with{" "}
          <span className="text-accent">React &amp; TypeScript</span>.
        </h1>

        <p className="mt-5 max-w-[36rem] text-pretty sm:mt-6 sm:text-lg leading-relaxed text-muted">
          Front-end developer who moved into software from aeronautical
          engineering. I love the problem-solving side of building interfaces.
        </p>

        <div className="mt-8 flex w-full flex-wrap items-center gap-3 sm:mt-10">
          <Link
            href="#experience"
            className="group flex w-full items-center justify-center gap-2 rounded-full border-2 border-neon bg-neon px-6 py-2.5 font-medium text-on-neon transition sm:w-auto hover:shadow-glow"
            onClick={() => {
              setActiveSection("Experience");
              setTimeOfLastClick(Date.now());
            }}
          >
            See my experience
            <BsArrowRight className="transition group-hover:translate-x-1" />
          </Link>
          <a
            href="/CV.pdf"
            download
            className="group flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-ink/20 px-4 py-2.5 font-medium transition hover:border-neon sm:flex-none sm:px-6 hover:shadow-glow"
          >
            Download CV
            <HiDownload className="opacity-60 transition group-hover:translate-y-0.5" />
          </a>
          <div className="flex gap-3">
            <a
              className={iconLinkClass}
              href="https://www.linkedin.com/in/jalal-habeeb/"
              target="_blank"
              aria-label="LinkedIn profile"
            >
              <BsLinkedin />
            </a>
            <a
              className={iconLinkClass}
              href="https://github.com/JalalHabeeb"
              target="_blank"
              aria-label="GitHub profile"
            >
              <FaGithub />
            </a>
          </div>
        </div>
      </motion.div>
      <HeroMark className="hidden w-52 shrink-0 md:block lg:w-64" />
    </section>
  );
};

export default Intro;
