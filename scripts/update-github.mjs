// Refreshes lib/github-history.json: `npm run github`.
// Needs the GitHub CLI, signed in. Only yearly totals are saved, never repo names.
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { calendarUrl, parseContributions } from "../lib/parse-contributions.ts";

const USER = "JalalHabeeb";
const FIRST_YEAR = 2022;

const countPullRequests = (query) =>
  Number(
    execFileSync(
      "gh",
      ["api", "-X", "GET", "search/issues", "-f", `q=is:pr ${query}`, "--jq", ".total_count"],
      { encoding: "utf8" },
    ),
  );

const years = [];
for (let year = FIRST_YEAR; year <= new Date().getFullYear(); year++) {
  const range = `${year}-01-01..${year}-12-31`;
  const response = await fetch(calendarUrl(USER, year));
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
  years.push({
    year,
    months: parseContributions(await response.text(), year),
    merged: countPullRequests(`author:${USER} is:merged merged:${range}`),
    reviewed: countPullRequests(`reviewed-by:${USER} -author:${USER} created:${range}`),
  });
}

const history = { asOf: new Date().toISOString(), user: USER, years };
writeFileSync(
  new URL("../lib/github-history.json", import.meta.url),
  `${JSON.stringify(history, null, 2)}\n`,
);
console.table(
  years.map(({ months, ...rest }) => ({
    ...rest,
    contributions: months.reduce((a, b) => a + b, 0),
  })),
);
