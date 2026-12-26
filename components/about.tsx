"use client";
import React from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";

const About = () => {
  const { ref } = useSectionInView("About");

  return (
    <motion.section
      className="md:grid md:grid-cols-[17rem_1fr] md:gap-10 scroll-mt-20 sm:scroll-mt-28"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15, duration: 0.5, ease: "easeOut" }}
      id="about"
      ref={ref}
    >
      <SectionHeading>About Me</SectionHeading>
      <div className="max-w-[42rem] leading-7 sm:text-lg sm:leading-8">
        <p className="mb-5">
          After graduating with a degree in{" "}
          <span className="font-medium">
            Aeronautical Mechanical Engineering
          </span>
          , I decided to pursue my passion for programming. I enrolled in a
          coding bootcamp with{" "}
          <a
            href="https://www.hackyourfuture.net/"
            className="font-medium text-accent underline decoration-2 underline-offset-4 hover:decoration-neon"
            target="_blank"
          >
            Hack Your Future
          </a>{" "}
          and learned{" "}
          <span className="font-medium">full-stack web development</span>.{" "}
          <span className="italic">My favorite part of programming</span> is the
          problem-solving aspect. I love the feeling of finally figuring out a
          solution to a problem. My core stack is{" "}
          <span className="font-medium">
            React, Next.js, Node.js, and MongoDB
          </span>
          . I am also familiar with TypeScript and Vue.js. I am always looking
          to learn new technologies. I currently work as a{" "}
          <span className="font-medium">front-end developer</span> at Appical.
        </p>

        <p>
          <span className="italic">When I&apos;m not coding</span>, I enjoy
          playing sports, watching movies and series, and riding my bike.
        </p>
      </div>
    </motion.section>
  );
};

export default About;
