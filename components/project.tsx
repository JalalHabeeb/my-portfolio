"use client";

import { projectsData } from "@/lib/data";
import Image from "next/image";
import { motion } from "framer-motion";
import clsx from "clsx";
import { FiArrowUpRight } from "react-icons/fi";

type ProjectProps = (typeof projectsData)[number];

const linkClass =
  "inline-flex items-center gap-1 py-3 sm:py-0 text-accent decoration-neon decoration-2 underline-offset-4 hover:underline";

const Project = ({
  title,
  description,
  link,
  repo,
  tags,
  imageUrl,
  featured,
}: ProjectProps) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={clsx(
        "group flex flex-col overflow-hidden rounded-[1.75rem] bg-surface",
        featured && "sm:col-span-2 sm:grid sm:grid-cols-2",
      )}
    >
      <div
        className={clsx(
          "relative overflow-hidden bg-ink/5",
          featured
            ? "aspect-[16/10] sm:order-2 sm:aspect-auto sm:min-h-[20rem]"
            : "aspect-[2/1]",
        )}
      >
        <Image
          src={imageUrl}
          alt={`Screenshot of ${title}`}
          fill
          sizes="(min-width: 640px) 28rem, 100vw"
          quality={95}
          placeholder="blur"
          className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div
        className={clsx(
          "flex flex-1 flex-col p-5 sm:p-6",
          featured && "sm:p-8",
        )}
      >
        {featured && (
          <p className="mb-2 flex items-center gap-2 text-sm font-medium text-muted">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-neon" />
            Featured
          </p>
        )}
        <h3 className="font-display text-2xl font-bold tracking-tight">
          {title}
        </h3>
        <p className="mt-2 leading-relaxed text-muted">{description}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-ink/20 px-2.5 py-0.5 text-xs font-medium text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>
        <div className="-mb-3 mt-3 flex gap-6 sm:mb-0 text-sm font-medium sm:mt-auto sm:pt-6">
          <a href={link} target="_blank" className={linkClass}>
            Live site <FiArrowUpRight aria-hidden="true" />
          </a>
          {repo && (
            <a href={repo} target="_blank" className={linkClass}>
              Code <FiArrowUpRight aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};

export default Project;
