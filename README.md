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
| Secțiunile din meniurile derulante | `src/i18n/sections.ts` |
| E-mail, Facebook, adresa de pe hartă | `src/data/place.ts` |
| Noutăți / News | `src/content/news/ro/*.md` și `src/content/news/en/*.md` (imagini în `public/images/`, documente în `public/documents/`) |
| Etichete de interfață (meniu, butoane) | `src/i18n/ui.ts` |
| Rute și perechi RO↔EN | `src/i18n/routes.ts` |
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

## Conținut de furnizat de către asociație (checklist)

- [x] **Logo-ul oficial** este folosit pe site (`public/logo.png`, `public/favicon.png`,
      `public/apple-touch-icon.png`). Sursa disponibilă are doar 500×500 px; o versiune
      vectorială sau la rezoluție mai mare ar fi binevenită
- [ ] **Textul „despre”/istoric** în formularea oficială a asociației. Conținutul actual
      (misiune, istoric, conducere, știri) este redactat pe baza paginii oficiale de Facebook
      (facebook.com/profile.php?id=61581451741701), a programului Mesei rotunde 2026 și a
      surselor publice (ccr.ro, juridice.ro, revistadedreptconstitutional.ro)
- [ ] **Statutul asociației** (PDF) pentru secțiunea „Statut”
- [ ] **Procedura de aderare** + formularul de înscriere
- [ ] **Cotizațiile** pe categorii + date bancare pentru plată
- [ ] **Adresa de e-mail oficială** (acum: `contact@ardc.ro`, provizorie); adresa sediului
      este cea de pe pagina de Facebook (Facultatea de Drept, Bd. Mihail Kogălniceanu 36-46)
- [ ] **Fotografii** la rezoluție mare de la evenimente; cele din `public/images/` sunt
      preluate de pe pagina de Facebook a asociației (afișe, Bogotá 2026, Masa rotundă 2025).
      Lipsesc: afișul conferinței din 8 decembrie 2026, fotografii de la Masa rotundă 2026 și
      de la Conferința de Filosofie a Dreptului (știrile respective nu au încă imagine)
- [ ] **Lista edițiilor anterioare** ale Mesei rotunde anuale
- [ ] **Domeniul web** (ex. `ardc.ro`) pentru `astro.config.mjs` și `robots.txt`
- [ ] **Afilierea** conf. univ. dr. Cătălin Andruș (singurul membru al Consiliului Director
      fără instituție afișată)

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
