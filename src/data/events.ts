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
  /** set for landscape pictures: shown as a banner above the text, not as a narrow poster beside it */
  imageWide?: boolean;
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
    id: "protocol-usm-2023",
    date: "2023-03-27",
    kind: { ro: "Protocol de colaborare", en: "Collaboration protocol" },
    title: {
      ro: "Protocol de colaborare cu Universitatea de Stat din Moldova",
      en: "Collaboration protocol with Moldova State University",
    },
    venue: { ro: "Universitatea de Stat din Moldova, Chișinău", en: "Moldova State University, Chișinău" },
    summary: {
      ro: "Protocol având ca obiect cooperarea în domeniul manifestărilor științifice și al cercetării.",
      en: "A protocol on cooperation in the field of scientific events and research.",
    },
    href: { ro: "/noutati/protocol-usm-2023/", en: "/en/news/usm-partnership-2023/" },
  },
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
      ro: "Ediția a XXVI-a a fost consacrată raporturilor dintre securitate, libertate și garanțiile constituționale, din perspectiva dreptului național, european și internațional.",
      en: "The 26th edition was devoted to the relations between security, freedom and constitutional guarantees, from the perspective of national, European and international law.",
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
      ro: "ARDC a figurat printre partenerii celei de-a III-a ediții a conferinței organizate de Facultatea de Drept a Universității de Stat din Moldova.",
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
      ro: "ARDC a fost reprezentată la congresul „Sustainable Constitutionalism: Answers for a Changing World” de prof. univ. dr. Marieta Safta și prof. univ. dr. Elena-Simina Tănăsescu.",
      en: "The ARDC was represented at the congress \"Sustainable Constitutionalism: Answers for a Changing World\" by Prof. Marieta Safta and Prof. Elena-Simina Tănăsescu.",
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
    title: { ro: "Ziua Mondială a Constituției", en: "World Constitution Day" },
    venue: { ro: "Lugano, Elveția", en: "Lugano, Switzerland" },
    summary: {
      ro: "Prof. univ. dr. Marieta Safta a susținut o prezentare despre justiția constituțională în fața provocărilor inteligenței artificiale și ale guvernanței contemporane.",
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
      ro: "Programul ediției a XXVII-a a inclus intervenții consacrate relației dintre democrație, legitimitate și discursul politic contemporan, precum și unor probleme privind populismul, dezinformarea și limitele exercitării puterii.",
      en: "The programme of the 27th edition included talks on the relationship between democracy, legitimacy and contemporary political discourse, and on issues of populism, disinformation and the limits of the exercise of power.",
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
      ro: "ARDC a fost prezentă prin mai mulți membri. Prof. univ. dr. Marieta Safta a transmis mesajul asociației și a susținut comunicarea „Cultura constituțională și reziliența statului de drept”.",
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
      ro: "Conferință organizată de ARDC împreună cu Institutul de Cercetări Juridice „Acad. Andrei Rădulescu” al Academiei Române și CDCIP, de Ziua Constituției. Dezbateri despre evoluția constituționalismului democratic și despre oportunitatea și limitele reformei constituționale; cele trei instituții au semnat un protocol de colaborare științifică și academică.",
      en: "A conference organised by the ARDC with the \"Acad. Andrei Rădulescu\" Legal Research Institute of the Romanian Academy and the CDCIP, on Constitution Day. Debates on the evolution of democratic constitutionalism and on the desirability and limits of constitutional reform; the three institutions signed a protocol of scientific and academic cooperation.",
    },
    href: { ro: "/noutati/constitutia-35-de-ani-relatare/", en: "/en/news/constitution-35-years-report/" },
    image: "/images/constitutia-35-afis.jpg",
    imageWide: true,
    imageAlt: {
      ro: "Afișul conferinței „35 de ani de la adoptarea Constituției României”",
      en: "Poster of the conference \"35 Years since the Adoption of the Constitution of Romania\"",
    },
  },
  // same day as the conference; listed after it, so it is the one shown on the home page
  {
    id: "protocol-icj-cdcip-2026",
    date: "2026-12-08",
    kind: { ro: "Protocol de colaborare", en: "Cooperation protocol" },
    title: {
      ro: "Semnarea protocolului de colaborare între ARDC, Institutul de Cercetări Juridice și CDCIP",
      en: "Signing of the cooperation protocol between the ARDC, the Legal Research Institute and the CDCIP",
    },
    venue: {
      ro: "Institutul de Cercetări Juridice al Academiei Române, București",
      en: "Legal Research Institute of the Romanian Academy, Bucharest",
    },
    summary: {
      ro: "Protocolul a fost semnat de Ziua Constituției de prof. univ. dr. Marieta Safta, prof. univ. dr. Evelina Oprina și prof. univ. dr. Ștefan Deaconu. El urmărește promovarea dreptului constituțional și a cercetării românești de specialitate, precum și consolidarea statului de drept și a democrației constituționale.",
      en: "The protocol was signed on Constitution Day by Prof. Marieta Safta, Prof. Evelina Oprina and Prof. Ștefan Deaconu. It aims to promote constitutional law and Romanian research in the field, and to strengthen the rule of law and constitutional democracy.",
    },
    href: {
      ro: "/noutati/protocol-icj-cdcip-2026/",
      en: "/en/news/legal-research-institute-cdcip-protocol-2026/",
    },
    image: "/images/protocol-2026-semnare.jpg",
    imageWide: true,
    imageAlt: {
      ro: "Semnarea protocolului de colaborare de către reprezentanții ARDC, ai Institutului de Cercetări Juridice și ai CDCIP, 8 decembrie 2026",
      en: "Representatives of the ARDC, the Legal Research Institute and the CDCIP signing the cooperation protocol, 8 December 2026",
    },
  },
];

export const eventsByDate = [...events].sort((a, b) => a.date.localeCompare(b.date));

/** Local calendar date, so "8 December" is 8 December in every time zone. */
export function eventDate(iso: string): Date {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day);
}
