export type Locale = "ro" | "en";

export type RouteKey =
  | "home"
  | "about"
  | "activity"
  | "membership"
  | "news"
  | "contact";

export const routes: Record<RouteKey, Record<Locale, string>> = {
  home: { ro: "/", en: "/en/" },
  about: { ro: "/despre/", en: "/en/about/" },
  activity: { ro: "/activitate/", en: "/en/activity/" },
  membership: { ro: "/membri/", en: "/en/membership/" },
  news: { ro: "/noutati/", en: "/en/news/" },
  contact: { ro: "/contact/", en: "/en/contact/" },
};

export const otherLocale = (locale: Locale): Locale =>
  locale === "ro" ? "en" : "ro";
