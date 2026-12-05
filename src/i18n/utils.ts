import { ui, type UIKey } from "./ui";
import type { Locale } from "./routes";

export function useTranslations(locale: Locale) {
  return function t(key: UIKey): string {
    return ui[locale][key] ?? ui.ro[key];
  };
}

export function formatDate(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "ro" ? "ro-RO" : "en-GB", {
    dateStyle: "long",
  }).format(date);
}

const intlLocale = (locale: Locale) => (locale === "ro" ? "ro-RO" : "en-GB");

/** "8 decembrie 2026, ora 13:00" or "6–10 iulie 2026" for multi-day events */
export function formatEventDate(
  event: { date: string; endDate?: string; time?: string },
  locale: Locale,
): string {
  const toDate = (iso: string) => {
    const [year, month, day] = iso.split("-").map(Number);
    return new Date(year, month - 1, day);
  };
  const format = new Intl.DateTimeFormat(intlLocale(locale), { dateStyle: "long" });
  const text = event.endDate
    ? format.formatRange(toDate(event.date), toDate(event.endDate))
    : format.format(toDate(event.date));
  if (!event.time) return text;
  return `${text}, ${ui[locale]["event.time"]} ${event.time}`;
}
