# ARDC — Asociația Română de Drept Constituțional

Site-ul oficial al Asociației Române de Drept Constituțional, construit cu
[Astro](https://astro.build). Site static, bilingv (română la `/`, engleză la `/en/`),
cu foarte puțin JavaScript (meniul mobil, bara tricoloră de progres, calendarul) și fără
cereri către servicii externe la încărcare: fonturile sunt găzduite local, iar harta Google
de pe pagina de contact se încarcă doar după ce vizitatorul apasă „Afișează harta”.

## Rulare locală

Necesită Node.js ≥ 22 (instalat local în `~/.local/opt/node-v22.23.2-linux-x64`,
cu symlink-uri în `~/.local/bin`).

```sh
npm install       # sau: bun install
npm run dev       # server de dezvoltare la http://localhost:4321
npm run build     # generează site-ul static în dist/
npm run preview   # previzualizează build-ul
```

## Publicare

Site-ul se generează static: conținutul din `dist/` poate fi urcat pe orice hosting
(Netlify, Vercel, GitHub Pages, cPanel etc.). Înainte de publicare, setați domeniul
real în `astro.config.mjs` (`site: "https://…"`); acesta este folosit pentru sitemap,
link-uri canonice și `robots.txt` (actualizați și URL-ul din `public/robots.txt`).

## Unde se editează conținutul

| Conținut | Fișiere |
| --- | --- |
| Texte pagini (RO și EN) | `src/views/*.astro`: fiecare pagină are un singur fișier, cu textele ambelor limbi în obiectul `copy` de la început (`ro: {…}`, `en: {…}`). Fișierele din `src/pages/` doar aleg limba |
| Evenimente (calendar, „următorul eveniment”, agendă) | `src/data/events.ts` |
| Meniul principal, submeniurile și linkurile din subsol | `src/i18n/sections.ts` |
| E-mail, Facebook, adresa de pe hartă | `src/data/place.ts` |
| Noutăți / News | `src/content/news/ro/*.md` și `src/content/news/en/*.md` (imagini în `public/images/`, documente în `public/documents/`) |
| Etichete de interfață (meniu, butoane) | `src/i18n/ui.ts` |
| Rute și perechi RO↔EN | `src/i18n/routes.ts` (o pagină nouă are nevoie de o cheie aici și de câte un fișier în `src/pages/` pentru fiecare limbă) |
| Culori, fonturi, spațieri | `src/styles/tokens.css` |
| Logo | `src/components/Logo.astro` + `public/logo.png`, `public/favicon.png`, `public/apple-touch-icon.png` (sursa: `src/assets/brand/logo-source.jpg`) |

### Cum se adaugă un eveniment

Adăugați o intrare în `src/data/events.ts` (dată, titlu, loc, rezumat, opțional oră, afiș și
link către știre). Evenimentul apare automat în calendar, în agenda de pe pagina Activitate
și, dacă este următorul, pe prima pagină. Trecerea de la „urmează” la „a avut loc” se face
în browserul vizitatorului, deci nu e nevoie de o nouă publicare după data evenimentului.
Pentru fiecare eveniment se generează și un fișier `.ics` („Adaugă în calendar”).

### Cum se adaugă o știre

1. Creați un fișier `.md` în `src/content/news/ro/` și unul în `src/content/news/en/`.
2. Folosiți același `translationId` în ambele fișiere — el leagă versiunile RO și EN
   pentru comutatorul de limbă.
3. Frontmatter obligatoriu: `title`, `date` (AAAA-LL-ZZ), `summary`, `translationId`;
   opțional `image` (cale sub `public/`, ex. `/images/afis.jpg`) și `imageAlt`.

## Direcție editorială

Textele și structura urmează documentul „ARDC – Propunere de rescriere și reorganizare
website” (decembrie 2026), bazat pe statutul asociației: ton instituțional, navigația
Asociația · Activitate științifică · Membri · Actualitate · Contact, paleta bleumarin
`#142638`, ivoriu `#F2EDE3`, burgund `#8A343C`, bronz `#B49A6A` și titluri în Source Serif 4.
Accentele tricolore (bara de progres din antet, marginea colorată a casetelor așezate câte
trei) au fost păstrate la cererea asociației.

Norme de redactare: „Adunarea generală”, „Consiliul director”, date complete („25 septembrie
2026”), „ediția a XXVII-a”, „Asociația Internațională de Drept Constituțional (IACL-AIDC)” la
prima mențiune. Data publicării unei știri nu se confundă cu data evenimentului.

## Conținut de furnizat de către asociație (checklist)

- [x] **Logo-ul oficial** este folosit pe site (`public/logo.png`, `public/favicon.png`,
      `public/apple-touch-icon.png`). Sursa disponibilă are doar 500×500 px; o versiune
      vectorială sau la rezoluție mai mare ar fi binevenită
- [ ] **Statutul asociației** (PDF, versiunea din 17 aprilie 2026, fără anexele cu date
      personale) pentru secțiunea „Statut și reglementare” și linkurile „Consultă Statutul”
- [ ] **Lista membrilor asociați și a membrilor de onoare** (nume, titlu științific,
      afiliere), cu acordul fiecărui membru, pentru pagina „Membrii actuali”
- [ ] **Arhiva edițiilor anterioare** ale Mesei rotunde anuale (teme, date, programe)
- [ ] **Fotografii autentice** de la evenimente, la rezoluție mare, inclusiv una pentru
      primul ecran. Lipsesc și: afișul conferinței din 8 decembrie 2026, fotografii de la
      Masa rotundă 2026 și de la Conferința de Filosofie a Dreptului
- [ ] **Adresa de e-mail oficială**: se completează în `src/data/place.ts` (câmpul `email`;
      gol = nu se afișează). Atenție: `ardc.ro` aparține altei organizații (Society of
      Construction Law Romania), deci nu se pot folosi adrese `@ardc.ro`
- [ ] **Domeniul web** (altul decât `ardc.ro`, care e deja ocupat) pentru `astro.config.mjs` și `robots.txt`; după
      aceea se poate cere IACL înlocuirea legăturii către pagina de Facebook cu adresa site-ului

## Structură

```
src/
├── styles/        tokens.css (design tokens), global.css (stiluri de bază, efectul tricolor `.tri-row`)
├── i18n/          ui.ts (etichete), routes.ts (rute RO/EN), sections.ts, utils.ts
├── data/          events.ts (evenimente), place.ts (date de contact)
├── views/         paginile propriu-zise, comune pentru RO și EN
├── content/news/  știri în Markdown, pe limbă
├── layouts/       BaseLayout.astro (schelet comun: head, header, footer)
├── components/    componente reutilizabile (Hero, Card, PersonCard etc.)
└── pages/         rutele: RO la rădăcină, EN sub en/, fișierele .ics sub calendar/
```
