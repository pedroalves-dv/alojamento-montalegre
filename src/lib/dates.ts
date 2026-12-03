/** The next Friday the 13th on or after `from` (today counts). */
export function nextFriday13(from = new Date()): Date {
  const today = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  for (let month = today.getMonth(); ; month++) {
    const date = new Date(today.getFullYear(), month, 13);
    if (date.getDay() === 5 && date >= today) return date;
  }
}

/** "agosto 2027" (pt, without the "de" so it fits on phones), "August 2027" (en). No day: it sits next to "Friday the 13th". */
export const monthYear = (date: Date, lang?: string) =>
  date.toLocaleDateString(lang, { month: "long", year: "numeric" }).replace(" de ", " ");

/** "2026-11-13", for <time datetime>. */
export const isoDate = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
