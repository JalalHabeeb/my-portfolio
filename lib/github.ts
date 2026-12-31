import history from "./github-history.json";
import { calendarUrl, parseContributions } from "./parse-contributions";

export type GithubYear = {
  year: number;
  /** Contributions per month, January first. */
  months: number[];
  /** Null until `npm run github` has counted that year. */
  merged: number | null;
  reviewed: number | null;
};

export type GithubHistory = {
  years: GithubYear[];
  updatedAt: string;
  pullRequestsAsOf: string;
};

const SIX_HOURS = 6 * 60 * 60;

const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);

const fetchMonths = async (year: number) => {
  const response = await fetch(calendarUrl(history.user, year), {
    next: { revalidate: SIX_HOURS },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
  return parseContributions(await response.text(), year);
};

/**
 * Finished years come from the saved file. The last saved year and anything
 * after it are read live; if GitHub fails, the saved numbers are shown.
 */
export const getGithubHistory = async (): Promise<GithubHistory> => {
  const saved: GithubYear[] = history.years;
  const lastSaved = saved[saved.length - 1].year;
  const now = new Date();

  try {
    const live: GithubYear[] = [];
    for (let year = lastSaved; year <= now.getFullYear(); year++) {
      const known = saved.find((item) => item.year === year);
      const months = await fetchMonths(year);
      // A new year only appears once there is something to show.
      if (!known && sum(months) === 0) continue;
      live.push({
        year,
        months,
        merged: known?.merged ?? null,
        reviewed: known?.reviewed ?? null,
      });
    }
    return {
      years: [...saved.filter((item) => item.year < lastSaved), ...live],
      updatedAt: now.toISOString(),
      pullRequestsAsOf: history.asOf,
    };
  } catch (error) {
    console.error("GitHub history: using the saved numbers.", error);
    return {
      years: saved,
      updatedAt: history.asOf,
      pullRequestsAsOf: history.asOf,
    };
  }
};
