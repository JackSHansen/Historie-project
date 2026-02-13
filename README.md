# Historie Project

En React-app der viser historiske begivenheder fra History API, med tre visninger:
- Today: dagens dato
- By Date: valgfri dato (klikbar direkte i hero)
- Since: begivenheder fra et givent år og fremefter (år er klikbart i hero)

Appen bruger CSS Modules, tema-variabler (dark/light), en hero-banner og en tidslinje med lazy-load.

## Kom i gang

Forudsætninger: Node 18+ og npm

- Installér afhængigheder: `npm install`
- Start udviklingsserver: `npm start`
- Byg til produktion: `npm run build`

## Struktur

- Layout og tema
  - src/components/Layout/Layout.tsx
  - src/components/Layout/Layout.module.scss
- Navigation
  - src/components/Navbar/Navbar.tsx
  - src/components/Navbar/Navbar.module.scss
- Sider
  - Today: src/components/Today/Today.tsx + .module.scss
  - ByDate: src/components/ByDate/ByDate.tsx + .module.scss
  - Since: src/components/Since/Since.tsx + .module.scss
- Liste og items
  - src/components/EventList/EventList.tsx + .module.scss
  - src/components/EventItem/EventItem.tsx + .module.scss
- Øvrigt
  - Tema-knap: src/components/ThemeToggle/ThemeToggle.tsx + .module.scss
  - Til toppen: src/components/BackToTop/BackToTop.tsx + .module.scss

## Tema og styling

- Tema-variabler defineres globalt i Layout.module.scss via `:global(.light)` og `:global(.dark)`
  - Farver: `--bg`, `--text`, `--accent`, `--frame`, `--panel-bg`, `--panel-text`, `--nav-bg`
  - Fonts: `--font-title` (Limelight) og `--font-body` (Linden Hill) importeres via Google Fonts
  - Hero-baggrund: `--hero-bg` og light-override i Today.module.scss
- Body-klassen styres i Layout.tsx, gemmes i localStorage og påvirker alle CSS-variabler.

## Hero og banner

- Hero viser baggrundsbillede per tema (light/dark)
- Banner har ramme, dekorative hjørner, titel og undertekst
- Dato/år i hero er klikbart og kan redigeres inline:
  - ByDate: input type="date"
  - Since: input type="number"
  - Gem ved Enter eller blur, annullér med Escape

## Timeline

- Lodret centerlinje defineret i Today.module.scss (.timeline::before)
  - Desktop: midt på siden
  - Mobil: flyttes til højre
- EventList.module.scss:
  - Hver række har en dot (cirkel) på centerlinjen
  - Vandrette connector-linjer ud til kortet
  - Kort placeres skiftevis venstre/højre (desktop) og i én kolonne mod højre linje (mobil)

## Data og API

- Kilde: https://history.muffinlabs.com/date/{month}/{day}
- Struktur: `data.data.Events` med felter `year`, `text`, `links`
- EventItem viser år, tekst og link til første kilde (hvis tilgængelig)

## Lazy-load

- EventList bruger IntersectionObserver
  - Viser items i batches (`BATCH = 10`)
  - Loader automatisk flere, når sentinel kommer i view

## Navigation

- Navbar ligger under hero på alle sider
- Ruter:
  - `/` – Today
  - `/by-date` – By Date
  - `/since` – Since

## Fejlfinding

- Light hero vises ikke:
  - Sørg for at `assets/hero-light.jpg` findes og stien passer
  - Der er fallback med dobbelt baggrund, så mørk hero vises hvis light-billedet mangler
- Tema skifter ikke:
  - Kontroller at `body` har class `light` eller `dark`
  - Variablerne er under `:global(.light)`/`:global(.dark)` i Layout.module.scss
- Timeline-justering:
  - Connector-bredder og offsets styres i EventList.module.scss (.left::after/.right::after)

## Scripts

- `npm start` – udvikling
- `npm run build` – produktion

## Licens

Dette projekt er open source; tilpas efter behov.
