import type { APIRoute, GetStaticPaths } from "astro";
import { events, type EventItem } from "../../../data/events";
import type { Locale } from "../../../i18n/routes";

/** One downloadable calendar file per event and language, e.g. /calendar/ro/masa-rotunda-2026.ics */
export const getStaticPaths: GetStaticPaths = () =>
  (["ro", "en"] as Locale[]).flatMap((locale) =>
    events.map((event) => ({ params: { locale, id: event.id }, props: { event, locale } })),
  );

const compact = (iso: string) => iso.replaceAll("-", "");

function nextDay(iso: string): string {
  const date = new Date(`${iso}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10);
}

/** Bucharest wall-clock time as a UTC instant, so calendars in any zone show it right. */
function bucharestToUtc(date: string, time: string): Date {
  const guess = new Date(`${date}T${time}:00Z`);
  const wall = (timeZone: string) => new Date(guess.toLocaleString("en-US", { timeZone })).valueOf();
  return new Date(guess.valueOf() - (wall("Europe/Bucharest") - wall("UTC")));
}

const stamp = (date: Date) => date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

const escape = (text: string) => text.replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\n/g, "\\n");

export const GET: APIRoute = ({ props, site }) => {
  const { event, locale } = props as { event: EventItem; locale: Locale };

  let when: string[];
  if (event.time) {
    const start = bucharestToUtc(event.date, event.time);
    const end = new Date(start.valueOf() + 3 * 60 * 60 * 1000);
    when = [`DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`];
  } else {
    when = [
      `DTSTART;VALUE=DATE:${compact(event.date)}`,
      `DTEND;VALUE=DATE:${compact(nextDay(event.endDate ?? event.date))}`,
    ];
  }

  const url = event.href && site ? new URL(event.href[locale], site).href : undefined;

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//ARDC//Events//RO",
    "BEGIN:VEVENT",
    `UID:${event.id}@ardc`,
    `DTSTAMP:${stamp(new Date(`${event.date}T00:00:00Z`))}`,
    ...when,
    `SUMMARY:${escape(event.title[locale])}`,
    `LOCATION:${escape(event.venue[locale])}`,
    `DESCRIPTION:${escape(event.summary[locale])}`,
    ...(url ? [`URL:${url}`] : []),
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  return new Response(lines.join("\r\n") + "\r\n", {
    headers: { "Content-Type": "text/calendar; charset=utf-8" },
  });
};
