/**
 * Reads GitHub's public contribution calendar and adds the days up per month.
 * Throws when the markup isn't what we expect, so callers can fall back.
 */
export const parseContributions = (html: string, year: number): number[] => {
  const counts = new Map<string, number>();
  for (const [, id, count] of html.matchAll(
    /<tool-tip[^>]*\bfor="([^"]+)"[^>]*>\s*(No|[\d,]+) contribution/g,
  )) {
    counts.set(id, count === "No" ? 0 : Number(count.replaceAll(",", "")));
  }

  const months = Array<number>(12).fill(0);
  let days = 0;
  for (const [cell] of html.matchAll(/<td[^>]*\bdata-date="[^>]*>/g)) {
    const date = cell.match(/\bdata-date="(\d{4})-(\d{2})-\d{2}"/);
    const id = cell.match(/\bid="([^"]+)"/)?.[1];
    if (!date || Number(date[1]) !== year) continue;
    const count = id === undefined ? undefined : counts.get(id);
    if (count === undefined) throw new Error("Unexpected calendar markup");
    months[Number(date[2]) - 1] += count;
    days += 1;
  }
  if (days === 0) throw new Error(`No calendar days found for ${year}`);
  return months;
};

export const calendarUrl = (user: string, year: number) =>
  `https://github.com/users/${user}/contributions?from=${year}-01-01&to=${year}-12-31`;
