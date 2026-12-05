import type { Locale, RouteKey } from "./routes";

/**
 * In-page sections of each page. One list feeds both the dropdowns in the
 * header and the `id` attributes of the section headings, so they cannot drift.
 */
interface Section {
  key: string;
  id: Record<Locale, string>;
  label: Record<Locale, string>;
}

export const sections: Partial<Record<RouteKey, Section[]>> = {
  about: [
    { key: "mission", id: { ro: "misiune", en: "mission" }, label: { ro: "Misiune", en: "Mission" } },
    { key: "history", id: { ro: "istoric", en: "history" }, label: { ro: "Istoric", en: "History" } },
    { key: "leadership", id: { ro: "conducere", en: "leadership" }, label: { ro: "Conducere", en: "Leadership" } },
    { key: "statute", id: { ro: "statut", en: "statute" }, label: { ro: "Statut", en: "Statute" } },
  ],
  activity: [
    { key: "calendar", id: { ro: "calendar", en: "calendar" }, label: { ro: "Calendarul evenimentelor", en: "Events calendar" } },
    { key: "roundtable", id: { ro: "masa-rotunda", en: "roundtable" }, label: { ro: "Masa rotundă anuală", en: "Annual Roundtable" } },
    { key: "international", id: { ro: "international", en: "international" }, label: { ro: "Prezența internațională", en: "International presence" } },
    { key: "partnerships", id: { ro: "parteneriate", en: "partnerships" }, label: { ro: "Parteneriate", en: "Partnerships" } },
    { key: "publications", id: { ro: "publicatii", en: "publications" }, label: { ro: "Publicații", en: "Publications" } },
  ],
  membership: [
    { key: "benefits", id: { ro: "beneficii", en: "benefits" }, label: { ro: "Ce îți oferă", en: "What you get" } },
    { key: "categories", id: { ro: "categorii", en: "categories" }, label: { ro: "Categorii de membri", en: "Membership categories" } },
    { key: "joining", id: { ro: "aderare", en: "joining" }, label: { ro: "Cum devii membru", en: "How to join" } },
    { key: "fees", id: { ro: "cotizatii", en: "fees" }, label: { ro: "Cotizații", en: "Fees" } },
  ],
};

/** The `id` of a section, e.g. sectionId("about", "mission", "ro") -> "misiune" */
export function sectionId(route: RouteKey, key: string, locale: Locale): string {
  const found = sections[route]?.find((section) => section.key === key);
  if (!found) throw new Error(`Unknown section ${route}/${key}`);
  return found.id[locale];
}
