# Changelog

Zmiany w stronie Publishing School (`app/`) i w dokumentacji projektu. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), numeracja: [Semantic Versioning](https://semver.org/lang/pl/). Kierunek: [docs/roadmap.md](docs/roadmap.md).

## [Unreleased]

### Etap 1 — tokeny i fundamenty (tag `fe-stage-1`)

#### Dodane
- Tokeny z Figmy: eksport `design/tokens/figma-variables.json` (183 zmienne Semantic, 103 Primitive, 30 stylów tekstu, siatki, gradient), generator `scripts/build_tokens.py` i plik `app/app/tokens.css` (Mobile, tablet od 768 px, Desktop od 1024 px).
- Typografia jako klasy Tailwinda `text-h1` … `text-caption`; gradient `bg-brand-gradient`; kontener `max-w-site` (1280 px).
- Ikony Material Symbols: generator `scripts/build_icons.py`, 118 eksportów danych i komponent `Icon` (dostępny: dekoracyjny albo z etykietą).
- Prymitywy `Section`, `Container`, `SectionHeader`.
- `cn` w `lib/utils.ts` zna klasy z tokenów (`text-h1` … jako rozmiar tekstu, `bg-brand-gradient`, `max-w-site`); komponenty importują `cn` tylko stąd.
- Testy: generatory (unittest), `Icon`, sekcje, `cn`, reguły źródeł (brak hex, trybu ciemnego i importów `cn` z pominięciem `lib/utils`), E2E na 4 szerokościach: wartości tokenów, typografia i odstęp sekcji na elementach, ciemny motyw systemu bez zmian kolorów na `/` i `/kontakt`.

#### Zmienione
- `globals.css`: aliasy shadcn wskazują role Semantic; zaokrąglenia i cienie domyślne Tailwinda (równe Figmie). Widoczne skutki zgodne z Figmą: karty #f5f5f5, tekst #0a0a0a, tekst pomocniczy #404040 (było #525252), błędy formularza #811b1d (było #ae2222), akcent tekstu #b04090 (było #96367b), kolory kategorii, promienie (`rounded-lg` 8 zamiast 10 px, karta 12 zamiast 14 px).

#### Usunięte
- Tryb ciemny: `next-themes`, `ThemeProvider`, `.dark`, zmienne `chart-*` i `sidebar-*`, Geist Mono. Klasy `dark:` w komponentach shadcn są nieaktywne (`@custom-variant dark (&:not(*))`), więc ciemny motyw systemu nie zmienia strony.

#### Decyzje z odbioru (3.12)
- Zaakceptowane zmiany kolorów, typografii i zaokrągleń; Badge „Nadtytuł” jak w Figmie; D8: H2 30/36 px Mobile, 40/48 px Desktop.
- Badge `color=white`: propozycja D10 w [specu](docs/specs/frontend-hi-fi.md) czeka na akceptację; para `white/fg` na `white/bg` (1,26:1) nie jest używana.
- Wyłączenie domyślnej palety Tailwinda: decyzja w etapie 2. Odłożone uwagi: [backlog](docs/backlog.md) B15–B25.

### Etap 0 — środowisko i dokumentacja (tag `fe-stage-0`)

#### Dodane
- Testy jednostkowe: Vitest 5 + Testing Library + jsdom (`npm run test`), w tym testy istniejących komponentów `Accordion` i `ContactForm`.
- Testy E2E: Playwright 1.65 na wersji produkcyjnej przy 390, 768, 1024 i 1440 px (`npm run test:e2e`); `@axe-core/playwright` do testów dostępności od etapu 1.
- Dokumenty: [spec front-endu](docs/specs/frontend-hi-fi.md), [plan etapów](docs/plans/2026-12-03-frontend-hi-fi.md), [roadmapa](docs/roadmap.md), [backlog](docs/backlog.md), ten changelog.
- Decyzje D1–D8, N1–N3 i zasady z 3.12.2026 w [decisions.md](docs/decisions.md); zakres v1.0.0 jako strona demonstracyjna.

#### Zmienione
- Rejestr linków Figmy przebudowany pod plik PS-Hi-Fi: ekrany, wzorcowe komponenty, 27 nieistniejących node-id usuniętych z tabel.
- `shadcn` przeniesiony do `devDependencies` (to źródło CSS używane przy buildzie i CLI, nie kod strony); drzewo produkcyjne z 380 do 71 pakietów.
- Wymagany Node `>=24.15.0 <25` (`engines`, `app/.nvmrc`); `@types/node` ^24.
- `shadcn` 4.22.1 → 4.24.0 i zależności pośrednie przez `npm audit fix` (bez `--force`); `postcss` 8.5.34 i `source-map-js` 1.3.0 (wymóg Vite 8). Zbudowany CSS bez zmian (identyczny bajtowo).

#### Bezpieczeństwo
- `npm audit`: 16 podatności (1 krytyczna, 2 wysokie, 13 umiarkowanych) → 0; `npm audit --omit=dev` → 0.
