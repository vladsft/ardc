import type { Locale } from "../i18n/routes";

type Localized = Record<Locale, string>;

export interface EventItem {
  /** stable id, also the file name of the .ics download */
  id: string;
  /** first day, YYYY-MM-DD */
  date: string;
  /** last day for multi-day events, YYYY-MM-DD */
  endDate?: string;
  /** local start time in Bucharest, HH:MM */
  time?: string;
  kind: Localized;
  title: Localized;
  venue: Localized;
  summary: Localized;
  /** news item with the details */
  href?: Localized;
  image?: string;
  imageAlt?: Localized;
  /** extra document, e.g. the programme */
  document?: { href: string; label: Localized };
}

/**
 * Every event shown on the site: the calendar, the "next event" box on the home
 * page and the agenda on the Activity page all read this list. To add an event,
 * add an entry here; nothing else needs to change.
 */
export const events: EventItem[] = [
  {
    id: "masa-rotunda-2025",
    date: "2025-10-10",
    kind: { ro: "Masa rotundă anuală · ediția a XXVI-a", en: "Annual Roundtable · 26th edition" },
    title: {
      ro: "Securitatea și Constituția. Dimensiuni juridice naționale, europene și internaționale",
      en: "Security and the Constitution: National, European and International Legal Dimensions",
    },
    venue: { ro: "CEREFREA Villa Noël, București", en: "CEREFREA Villa Noël, Bucharest" },
    summary: {
      ro: "Discursul președintei Curții Constituționale, prof. Elena-Simina Tănăsescu, două secțiuni de dezbateri, intervenția invitatului special prof. Gonzalo Ramírez Cleves (Universidad Externado de Colombia) despre Congresul Mondial 2026 și Adunarea Generală a asociației.",
      en: "The address of the President of the Constitutional Court, Prof. Elena-Simina Tănăsescu, two debate sections, a talk by special guest Prof. Gonzalo Ramírez Cleves (Universidad Externado de Colombia) on the 2026 World Congress, and the association's General Assembly.",
    },
    href: { ro: "/noutati/masa-rotunda-2025/", en: "/en/news/annual-roundtable-2025/" },
    image: "/images/masa-rotunda-2025-afis.jpg",
    imageAlt: { ro: "Afișul Mesei rotunde anuale ARDC 2025", en: "Poster of the 2025 ARDC Annual Roundtable" },
  },
  {
    id: "conferinta-chisinau-2026",
    date: "2026-03-27",
    kind: { ro: "Conferință parteneră", en: "Partner conference" },
    title: {
      ro: "Survivanța tradiției constituționale în tiparele constituționalismului european",
      en: "The Survival of the Constitutional Tradition in the Patterns of European Constitutionalism",
    },
    venue: { ro: "Universitatea de Stat din Moldova, Chișinău", en: "Moldova State University, Chișinău" },
    summary: {
      ro: "ARDC a fost partener al celei de-a III-a ediții a conferinței organizate de Facultatea de Drept a Universității de Stat din Moldova.",
      en: "The ARDC was a partner of the third edition of the conference organised by the Faculty of Law of Moldova State University.",
    },
    href: { ro: "/noutati/conferinta-chisinau-2026/", en: "/en/news/chisinau-conference-2026/" },
    image: "/images/chisinau-2026-afis.jpg",
    imageAlt: { ro: "Coperta programului conferinței de la Chișinău, 2026", en: "Cover of the programme of the 2026 Chișinău conference" },
  },
  {
    id: "congresul-mondial-bogota-2026",
    date: "2026-07-06",
    endDate: "2026-07-10",
    kind: { ro: "Congres mondial IACL-AIDC", en: "IACL-AIDC World Congress" },
    title: {
      ro: "Al XII-lea Congres Mondial de Drept Constituțional",
      en: "12th World Congress of Constitutional Law",
    },
    venue: { ro: "Universidad Externado de Colombia, Bogotá", en: "Universidad Externado de Colombia, Bogotá" },
    summary: {
      ro: "„Sustainable Constitutionalism: Answers for a Changing World”: peste 2.500 de participanți de pe cinci continente. ARDC a fost reprezentată de prof. Marieta Safta și prof. Elena-Simina Tănăsescu.",
      en: "\"Sustainable Constitutionalism: Answers for a Changing World\": over 2,500 participants from five continents. The ARDC was represented by Prof. Marieta Safta and Prof. Elena-Simina Tănăsescu.",
    },
    href: { ro: "/noutati/congresul-mondial-bogota-2026/", en: "/en/news/world-congress-bogota-2026/" },
    image: "/images/bogota-2026-1.jpg",
    imageAlt: {
      ro: "Prof. Marieta Safta la Congresul Mondial de Drept Constituțional 2026",
      en: "Prof. Marieta Safta at the 2026 World Congress of Constitutional Law",
    },
  },
  {
    id: "ziua-mondiala-a-constitutiei-2026",
    date: "2026-08-01",
    kind: { ro: "Eveniment internațional", en: "International event" },
    title: { ro: "World Constitution Day", en: "World Constitution Day" },
    venue: { ro: "Lugano, Elveția", en: "Lugano, Switzerland" },
    summary: {
      ro: "Prof. Marieta Safta a vorbit despre justiția constituțională în fața provocărilor inteligenței artificiale și ale guvernanței globale.",
      en: "Prof. Marieta Safta spoke on constitutional justice in the face of artificial intelligence and global governance.",
    },
    href: { ro: "/noutati/ziua-mondiala-a-constitutiei-2026/", en: "/en/news/world-constitution-day-2026/" },
  },
  {
    id: "masa-rotunda-2026",
    date: "2026-09-25",
    time: "09:00",
    kind: { ro: "Masa rotundă anuală · ediția a XXVII-a", en: "Annual Roundtable · 27th edition" },
    title: {
      ro: "Democrație și demagogie. Provocări contemporane ale constituționalismului",
      en: "Democracy and Demagoguery: Contemporary Challenges to Constitutionalism",
    },
    venue: {
      ro: "CEREFREA Villa Noël, str. Émile Zola nr. 6, București",
      en: "CEREFREA Villa Noël, 6 Émile Zola Street, Bucharest",
    },
    summary: {
      ro: "Două paneluri cu invitați din România, Ungaria și Republica Moldova despre regresul democratic, democrația defensivă, dezinformare și noul cadru european privind influența politică online, urmate de Adunarea Generală a asociației. Lucrările vor fi publicate în Revista de Drept Constituțional nr. 2/2026.",
      en: "Two panels with speakers from Romania, Hungary and the Republic of Moldova on democratic backsliding, defensive democracy, disinformation and the new European framework on online political influence, followed by the association's General Assembly. The papers will be published in the Constitutional Law Review, issue 2/2026.",
    },
    href: { ro: "/noutati/masa-rotunda-2026-raport/", en: "/en/news/annual-roundtable-2026-report/" },
    image: "/images/masa-rotunda-2026-afis.jpg",
    imageAlt: { ro: "Afișul Mesei rotunde anuale ARDC 2026", en: "Poster of the 2026 ARDC Annual Roundtable" },
    document: {
      href: "/documents/program-masa-rotunda-2026.pdf",
      label: { ro: "Programul (PDF)", en: "Programme (PDF)" },
    },
  },
  {
    id: "conferinta-filosofia-dreptului-2026",
    date: "2026-10-22",
    kind: { ro: "Conferință națională", en: "National conference" },
    title: {
      ro: "Conferința Națională de Filosofie a Dreptului, ediția aniversară ARFD 35",
      en: "National Conference on the Philosophy of Law, ARFD 35th anniversary edition",
    },
    venue: { ro: "CEREFREA Villa Noël, București", en: "CEREFREA Villa Noël, Bucharest" },
    summary: {
      ro: "ARDC a fost prezentă prin mai mulți membri. Prof. Marieta Safta a transmis mesajul asociației și a susținut comunicarea „Cultura constituțională și reziliența statului de drept”.",
      en: "The ARDC was present through several of its members. Prof. Marieta Safta delivered the association's message and presented the paper \"Constitutional culture and the resilience of the rule of law\".",
    },
    href: {
      ro: "/noutati/conferinta-filosofia-dreptului-2026/",
      en: "/en/news/philosophy-of-law-conference-2026/",
    },
  },
  {
    id: "constitutia-35-de-ani",
    date: "2026-12-08",
    time: "13:00",
    kind: { ro: "Conferință științifică aniversară", en: "Anniversary scientific conference" },
    title: {
      ro: "35 de ani de la adoptarea Constituției României. Constituția între stabilitate și reformă",
      en: "35 Years since the Adoption of the Constitution of Romania: The Constitution between Stability and Reform",
    },
    venue: {
      ro: "Institutul de Cercetări Juridice al Academiei Române, Casa Academiei, Calea 13 Septembrie nr. 13, București",
      en: "Legal Research Institute of the Romanian Academy, Casa Academiei, 13 Calea 13 Septembrie, Bucharest",
    },
    summary: {
      ro: "Organizată de ARDC împreună cu Institutul de Cercetări Juridice „Acad. Andrei Rădulescu” al Academiei Române și CDCIP. Dezbateri despre supremația Constituției, echilibrul puterilor, jurisprudența constituțională și limitele unei eventuale revizuiri, plus semnarea acordului de colaborare între cele trei instituții.",
      en: "Organised by the ARDC with the \"Acad. Andrei Rădulescu\" Legal Research Institute of the Romanian Academy and the CDCIP. Debates on the supremacy of the Constitution, the balance of powers, constitutional case law and the limits of a possible revision, plus the signing of a cooperation agreement between the three institutions.",
    },
    href: { ro: "/noutati/constitutia-35-de-ani/", en: "/en/news/constitution-35-years/" },
  },
];

export const eventsByDate = [...events].sort((a, b) => a.date.localeCompare(b.date));

/** Local calendar date, so "8 December" is 8 December in every time zone. */
export function eventDate(iso: string): Date {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day);
}
