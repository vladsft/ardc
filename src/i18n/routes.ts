export type Locale = "ro" | "en";

export type RouteKey =
  | "home"
  | "about"
  | "affiliation"
  | "partners"
  | "activity"
  | "archive"
  | "membership"
  | "members"
  | "joining"
  | "news"
  | "contact";

export const routes: Record<RouteKey, Record<Locale, string>> = {
  home: { ro: "/", en: "/en/" },
  about: { ro: "/despre/", en: "/en/about/" },
  affiliation: { ro: "/despre/afiliere-internationala/", en: "/en/about/international-affiliation/" },
  partners: { ro: "/despre/parteneri/", en: "/en/about/partners/" },
  activity: { ro: "/activitate/", en: "/en/activity/" },
  archive: { ro: "/activitate/arhiva/", en: "/en/activity/archive/" },
  membership: { ro: "/membri/", en: "/en/membership/" },
  members: { ro: "/membri/membrii-actuali/", en: "/en/membership/current-members/" },
  joining: { ro: "/membri/cum-devii-membru/", en: "/en/membership/how-to-join/" },
  news: { ro: "/noutati/", en: "/en/news/" },
  contact: { ro: "/contact/", en: "/en/contact/" },
};

/** The main-menu entry a page belongs to, used to mark it as current. */
export const menuParent: Partial<Record<RouteKey, RouteKey>> = {
  affiliation: "about",
  partners: "about",
  archive: "activity",
  members: "membership",
  joining: "membership",
};

export const otherLocale = (locale: Locale): Locale =>
  locale === "ro" ? "en" : "ro";
