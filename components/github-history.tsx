"use client";

import React, { useState } from "react";
import clsx from "clsx";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import SectionHeading from "./section-heading";
import type { GithubHistory as History } from "@/lib/github";
import { useSectionInView } from "@/lib/hooks";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const TICK = 100;

const formatNumber = (value: number) => value.toLocaleString("en-US");
const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Amsterdam",
  });
const total = (values: number[]) => values.reduce((a, b) => a + b, 0);

type Month = { key: string; label: string; count: number };

const GithubHistory = ({ years, updatedAt, pullRequestsAsOf }: History) => {
  const { ref } = useSectionInView("GitHub", 0.3);
  const [hovered, setHovered] = useState<Month | null>(null);

  // Leave out the months before the first contribution and after today.
  const lastMonth = updatedAt.slice(0, 7);
  let started = false;
  const groups = years.map(({ year, months }) => ({
    year,
    months: months.flatMap((count, index): Month[] => {
      const key = `${year}-${String(index + 1).padStart(2, "0")}`;
      started ||= count > 0;
      if (!started || key > lastMonth) return [];
      return [{ key, label: `${MONTHS[index]} ${year}`, count }];
    }),
  }));

  const all = groups.flatMap((group) => group.months);
  const busiest = all.reduce((a, b) => (b.count > a.count ? b : a));
  const top = Math.ceil(busiest.count / TICK) * TICK;
  const ticks = Array.from({ length: top / TICK }, (_, i) => (i + 1) * TICK);
  const shown = hovered ?? busiest;

  return (
    <section
      ref={ref}
      id="github"
      className="scroll-mt-20 sm:scroll-mt-28"
    >
      <SectionHeading>My GitHub</SectionHeading>

      <motion.div
        className="rounded-[1.75rem] bg-surface p-5 sm:p-8"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <p className="leading-relaxed">
          <strong className="font-semibold">
            {formatNumber(total(all.map((month) => month.count)))} contributions
            since {years[0].year}.
          </strong>{" "}
          Most of my work is in private repositories, so here is how it adds up.
        </p>

        {/* The table below carries the same history for screen readers. */}
        <div aria-hidden="true" className="mt-6 sm:mt-8">
          <p className="text-sm text-muted">
            {hovered ? "Contributions" : "Busiest month"}
            <span className="block text-base font-semibold tabular-nums text-ink">
              {shown.label}: {formatNumber(shown.count)}
            </span>
          </p>

          <div
            className="relative mt-4 h-44 sm:h-56"
            onPointerLeave={() => setHovered(null)}
          >
            {ticks.map((tick) => (
              <div
                key={tick}
                className="absolute inset-x-0 border-t border-ink/10"
                style={{ bottom: `${(tick / top) * 100}%` }}
              >
                <span className="absolute right-0 top-0.5 text-xs tabular-nums text-muted">
                  {tick}
                </span>
              </div>
            ))}
            <div className="absolute inset-y-0 left-0 right-8 flex gap-1.5 border-b border-ink/25 sm:gap-3">
              {groups.map((group) => (
                <div
                  key={group.year}
                  className="flex h-full"
                  style={{ flex: `${group.months.length} 1 0%` }}
                >
                  {group.months.map((month) => (
                    <div
                      key={month.key}
                      className="flex h-full flex-1 items-end px-px"
                      onPointerEnter={() => setHovered(month)}
                      onPointerDown={() => setHovered(month)}
                    >
                      <div
                        className={clsx(
                          "w-full rounded-t-[3px] transition-colors",
                          hovered?.key === month.key
                            ? "bg-neon shadow-glow"
                            : "bg-accent",
                        )}
                        style={{ height: `${(month.count / top) * 100}%` }}
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="mr-8 mt-2 flex gap-1.5 text-xs tabular-nums text-muted sm:gap-3 sm:text-sm">
            {groups.map((group) => (
              <span
                key={group.year}
                className="min-w-0"
                style={{ flex: `${group.months.length} 1 0%` }}
              >
                {group.months.length > 2 ? group.year : ""}
              </span>
            ))}
          </div>
        </div>

        <table className="mt-8 w-full text-right text-sm tabular-nums sm:text-base">
          <caption className="sr-only">GitHub activity per year</caption>
          <thead className="text-xs text-muted sm:text-sm">
            <tr className="align-bottom">
              <th scope="col" className="pb-2 text-left font-medium">
                Year
              </th>
              <th scope="col" className="pb-2 pl-2 font-medium">
                Contributions
              </th>
              <th scope="col" className="pb-2 pl-2 font-medium">
                <abbr title="Pull requests" className="no-underline">
                  PRs
                </abbr>{" "}
                merged
              </th>
              <th scope="col" className="pb-2 pl-2 font-medium">
                <abbr title="Pull requests" className="no-underline">
                  PRs
                </abbr>{" "}
                reviewed
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/10 border-t border-ink/10">
            {[...years].reverse().map((item) => (
              <tr key={item.year}>
                <th scope="row" className="py-2.5 text-left font-semibold">
                  {item.year}
                </th>
                <td>{formatNumber(total(item.months))}</td>
                <td>{item.merged === null ? "–" : formatNumber(item.merged)}</td>
                <td>
                  {item.reviewed === null ? "–" : formatNumber(item.reviewed)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-5 flex flex-col gap-1 text-sm text-muted sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <p>
            Updated {formatDate(updatedAt)}. Pull requests counted on{" "}
            {formatDate(pullRequestsAsOf)}.
          </p>
          <a
            href="https://github.com/JalalHabeeb"
            target="_blank"
            className="inline-flex shrink-0 items-center gap-1 py-3 font-medium text-accent decoration-neon decoration-2 underline-offset-4 hover:underline sm:py-0"
          >
            GitHub profile <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default GithubHistory;
