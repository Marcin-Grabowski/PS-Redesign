# Changelog

Zmiany w stronie Publishing School (`app/`) i w dokumentacji projektu. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), numeracja: [Semantic Versioning](https://semver.org/lang/pl/). Kierunek: [docs/roadmap.md](docs/roadmap.md).

## [Unreleased]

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
