import { routes, type Locale, type RouteKey } from "./routes";

type Localized = Record<Locale, string>;

/**
 * Anchors of the in-page sections that other pages link to. The same list feeds
 * the `id` attributes of the headings, so links and headings cannot drift.
 */
const sectionIds: Partial<Record<RouteKey, Record<string, Localized>>> = {
  about: {
    mission: { ro: "misiune", en: "mission" },
    tradition: { ro: "traditie", en: "tradition" },
    organisation: { ro: "organizare", en: "organisation" },
    statute: { ro: "statut", en: "statute" },
  },
  activity: {
    events: { ro: "manifestari", en: "events" },
    calendar: { ro: "calendar", en: "calendar" },
    international: { ro: "cooperare-internationala", en: "international-cooperation" },
    partnerships: { ro: "parteneriate", en: "partnerships" },
    publications: { ro: "publicatii", en: "publications" },
  },
};

/** The `id` of a section, e.g. sectionId("about", "mission", "ro") -> "misiune" */
export function sectionId(route: RouteKey, key: string, locale: Locale): string {
  const found = sectionIds[route]?.[key];
  if (!found) throw new Error(`Unknown section ${route}/${key}`);
  return found[locale];
}

/** Link to a section of a page, e.g. sectionHref("about", "statute", "ro") -> "/despre/#statut" */
export const sectionHref = (route: RouteKey, key: string, locale: Locale) =>
  `${routes[route][locale]}#${sectionId(route, key, locale)}`;

interface MenuItem {
  key: RouteKey;
  label: Localized;
  /** entries of the dropdown; `section` points at a part of the page named by `route` */
  items?: { route: RouteKey; section?: string; label: Localized }[];
}

/** The main menu, in the order proposed by the association. */
export const menu: MenuItem[] = [
  {
    key: "about",
    label: { ro: "Asociația", en: "The Association" },
    items: [
      { route: "about", label: { ro: "Despre asociație", en: "About the association" } },
      { route: "about", section: "organisation", label: { ro: "Organizare și conducere", en: "Organisation and leadership" } },
      { route: "about", section: "statute", label: { ro: "Statut", en: "Statute" } },
      { route: "affiliation", label: { ro: "Afiliere internațională", en: "International affiliation" } },
      { route: "partners", label: { ro: "Parteneriate", en: "Partnerships" } },
    ],
  },
  { key: "activity", label: { ro: "Activitate științifică", en: "Scientific activity" } },
  {
    key: "membership",
    label: { ro: "Membri", en: "Members" },
    items: [
      { route: "members", label: { ro: "Membrii actuali", en: "Current members" } },
      { route: "joining", label: { ro: "Cum devii membru", en: "How to become a member" } },
    ],
  },
  { key: "news", label: { ro: "Actualitate", en: "News" } },
  { key: "contact", label: { ro: "Contact", en: "Contact" } },
];

/** Links of the footer. */
export const footerLinks = (locale: Locale) => [
  { label: { ro: "Statut", en: "Statute" }[locale], href: sectionHref("about", "statute", locale) },
  { label: { ro: "Publicații", en: "Publications" }[locale], href: sectionHref("activity", "publications", locale) },
  { label: { ro: "Arhivă", en: "Archive" }[locale], href: routes.archive[locale] },
  { label: { ro: "Date de contact", en: "Contact details" }[locale], href: routes.contact[locale] },
];
