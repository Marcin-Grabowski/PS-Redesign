# Etap 1. Tokeny i fundamenty — kroki

Type: living
Status: approved

> **Dla agentów:** wykonanie przez `superpowers:executing-plans` (Native), kroki z checkboxami. Zakres i kryteria odbioru: [plan główny](2026-12-03-frontend-hi-fi.md), „Etap 1”. Ten plik ustala nazwy, interfejsy i testy.

**Cel:** design system w kodzie: tokeny Primitive i Semantic generowane z Figmy, typografia i role sekcji jako narzędzia Tailwinda, ikony Material Symbols, prymitywy `Section`, `Container`, `SectionHeader`; bez trybu ciemnego.

**Architektura:** eksport zmiennych (odczyt `use_figma`) → `design/tokens/figma-variables.json` → `scripts/build_tokens.py` → `app/app/tokens.css` (`:root` = Mobile, `@media (width >= 48rem)` = margines tabletu, `@media (width >= 64rem)` = Desktop). `globals.css` dokłada aliasy shadcn. Ikony: `scripts/build_icons.py` → `app/components/icons/material-symbols.ts` (dane) + `Icon` (render).

**Stos:** Python 3 (biblioteka standardowa) dla generatorów, Tailwind 4 `@theme inline`, Vitest, Playwright.

**Spec:** [frontend-hi-fi.md](../specs/frontend-hi-fi.md), rozdz. 4 (D1, D3, D8), 7.

## Ustalenia z kontekstu Figmy (3.12)

- Semantic: 183 zmienne bez `prototype/*` (tryby Desktop, Mobile), 103 używane przez nie zmienne Primitive (z łańcuchami aliasów), 30 stylów tekstu, 3 style siatki, styl `bg/gradient` (radialny, środek w prawym górnym rogu, przystanki `color/gradient/start|middle|end` na 0, 25, 75%).
- Tła sekcji w Figmie: brak (biel strony), `color/bg/background` albo `bg/gradient`. Nie ma tła muted ani jednolitego ciemnego, więc `Section` ma `tone: "default" | "gradient"` (plan główny przewidywał też `muted` i `dark`; Figma wygrywa).
- Nagłówek sekcji (`Section / Cards`): Badge (ghost, important, sm), tytuł maks. 842 px, lead `color/text/primary` body-md maks. 624 px, odstęp 16, wyśrodkowany; kontener 1280, odstęp nagłówek → treść `padding/section/gap`. Tytuł w wariancie komponentu ma zdalny styl `text-4xl/semibold`; w kodzie h2 (D8).
- Komponent `Icon`: rozmiary 24, 32, 40, 48, 56; glify 20 px (gwiazdki, checkbox) są osobnymi plikami w `design/icons/material-symbols/20/`.

## Nazewnictwo tokenów

- Primitive: `--primitive-<ścieżka>` (np. `--primitive-color-neutral-950`); prefiks chroni przed zderzeniem z paletą Tailwinda (`--color-neutral-950`).
- Semantic: nazwa z „code syntax” Figmy, jeśli jest (np. `--foreground`, `--cat-web`), inaczej ścieżka (np. `--color-bg-muted`, `--padding-section-x`, `--component-input-min-height`). Alias Semantic → Semantic wskazuje nazwę CSS celu.
- Plan główny wymieniał skróty `--section-x`, `--hero-top`, `--input-min-height`; zostają nazwy ze ścieżek Figmy (`--padding-section-x`, `--spacing-hero-top`, `--component-input-min-height`), żeby nie było drugiej warstwy nazw.
- Narzędzia Tailwinda: kolory z „code syntax” i aliasy shadcn (`bg-primary`, `text-muted-foreground`, `bg-cat-web`), typografia `text-h1|h2|h3|h4|subtitle|body-md|body-sm|caption` (rozmiar, interlinia, tracking z tokenów), odstępy ról przez zmienne (`px-(--padding-section-x)`).

## Global Constraints

Jak w planie głównym; dodatkowo: generatory tylko z biblioteką standardową Pythona; pliki generowane mają nagłówek „nie edytuj” i test aktualności; bez nowych zależności npm; usunięcie `next-themes` (decyzja z 3.12).

## Review Focus

1. Tryby: wartość Mobile w `:root`, Desktop tylko tam, gdzie się różni; 768–1023 px dostaje margines 32 i odstęp siatki 24, reszta z Mobile (D3).
2. Brak cyklicznych `var()` i zderzeń nazw z przestrzeniami `@theme` (test generatora).
3. Kontrast par z tokenów (tekst na tle) bez pogorszenia względem Figmy; raport `ui-ux-pro-max`.
4. Istniejące strony nadal się budują; widoczne zmiany tylko tam, gdzie kod odchodził od Figmy (kolory tekstu, karty, kategorie, promienie).
5. Ikony bez `aria-hidden` tylko z etykietą; dekoracyjne niewidoczne dla czytników.

---

### Task 1: Eksport i generator tokenów

**Files:** Create `design/tokens/figma-variables.json`, `scripts/build_tokens.py`, `scripts/test_build_tokens.py`, `app/app/tokens.css` (generowany). Modify `app/package.json` (skrypt `tokens`).

**Interfaces — Produces:** `build_css(data: dict) -> str`; `python3 scripts/build_tokens.py [--check]` (exit 1, gdy plik nieaktualny); zmienne CSS według „Nazewnictwo”; `@theme inline` z `--text-<rola>` (+ `--line-height`, `--letter-spacing`), `--font-sans`, kolorami z code syntax; `--bg-gradient`, `--grid-columns`, `--grid-gutter`, `--container-site`.

- [x] Testy `test_build_tokens.py` (RED): prymityw `--primitive-color-neutral-950: #0a0a0a`; `--foreground: var(--primitive-color-neutral-950)`; `--muted-foreground`, `--input`, `--card` przez aliasy dają #404040, #737373, #f5f5f5; `typography/h1/size` = 36px w `:root` i 48px w bloku `64rem`; `--padding-section-x` 20px / 32px (48rem) / 80px (64rem); zmienna bez różnicy trybów nie trafia do bloku Desktop; `--text-h1--line-height` w `@theme`; brak `viewport`; brak cykli i zderzeń nazw; `--check` wykrywa nieaktualny plik.
- [x] `build_tokens.py` → GREEN; wygenerować `tokens.css`; `python3 -m unittest scripts/test_build_tokens.py`.

### Task 2: globals.css, layout, bez trybu ciemnego

**Files:** Modify `app/app/globals.css`, `app/app/layout.tsx`, `app/app/page.tsx` (`bg-brand-deep` → `--color-gradient-end`, ten sam kolor), `app/package.json` (bez `next-themes`). Delete `app/components/theme-provider.tsx`. Test: `app/tests/e2e/tokens.spec.ts`, `app/tests/unit/source-rules.test.ts`.

- [x] Testy (RED): E2E na `/` przy 390, 768, 1440: `--foreground` = rgb(10, 10, 10), `body` ma kolor i tło z `body/*`, `--typography-h1-size` 36/36/48 px, `--padding-section-x` 20/32/80 px, `color-scheme: light`, brak klasy `.dark`. Unit: brak `dark:` poza `components/ui`, brak hex poza `tokens.css` (wyjątki: `app/page.tsx` do etapu 7, `components/site-header.tsx` do etapu 4).
- [x] `globals.css`: import `tokens.css`; aliasy shadcn (`--background` → `--color-bg-background`, `--card` → `--color-bg-card`, `--primary` → `--component-button-primary-bg-default` itd.); `body` z `body/*`; usunięte `chart-*`, `sidebar-*`, `.dark`, nadpisania radius i `--brand-deep`; `@custom-variant dark (&:not(*))` (po przeglądzie: bez niego klasy `dark:` z `components/ui` działały przy ciemnym motywie systemu). `layout.tsx`: Inter jako `--font-inter`, bez `ThemeProvider`, Geist Mono i `suppressHydrationWarning`. `npm uninstall next-themes`.
- [x] GREEN: `npm run test`, `npm run test:e2e`, lint, typecheck.

### Task 3: Ikony Material Symbols

**Files:** Create `scripts/build_icons.py`, `scripts/test_build_icons.py`, `app/components/icons/material-symbols.ts` (generowany), `app/components/icons/icon.tsx`, `app/tests/unit/icons/icon.test.tsx`.

**Interfaces — Produces:** `type IconData = { name: string; size: 20 | 24; filled: boolean; d: string }`; eksporty `<Nazwa>Icon` (kontur 24), `<Nazwa>FilledIcon` (`fill/`), `<Nazwa>Size20Icon` (`20/`); `Icon({ icon: IconData, size?: 20 | 24 | 32 | 40 | 48 | 56, label?: string, className?: string })` — domyślny rozmiar = natywny glif; bez `label`: `aria-hidden`; z `label`: `role="img"` i `aria-label`; `fill="currentColor"`.

- [x] Testy (RED): nazwy (`keyboard_arrow_down` → `KeyboardArrowDownIcon`, `fill/star` → `StarFilledIcon`, `20/star_border` → `StarBorderSize20Icon`); błąd przy duplikacie nazwy i przy SVG z innym `viewBox` lub kilkoma ścieżkami; `--check`; Vitest: rozmiar, `aria-hidden`, `role="img"` z nazwą.
- [x] Generator i `Icon` → GREEN.

### Task 4: Section, Container, SectionHeader

**Files:** Create `app/components/layout/section.tsx`, `app/tests/unit/layout/section.test.tsx`.

**Interfaces — Produces:** `Section({ id?, tone?: "default" | "gradient", spacing?: "default" | "compact", className?, children })` → `<section>` z `px-(--padding-section-x)`, `py-(--padding-section-y|y-compact)`, dzieci w `Container` z odstępem `--padding-section-gap`; `Container({ className?, children })` → `max-w-site`; `SectionHeader({ badge?, title, description?, align?: "center" | "start", as?: "h1" | "h2" | "h3" })` — domyślnie `h2`, wygląd zawsze `text-h2 font-semibold` (D8), tytuł maks. `--component-section-header-heading-max-width`, lead `text-body-md` maks. `--component-section-header-lead-max-width`.

- [x] Testy (RED): `Section` renderuje `<section>` z `id`; `tone="gradient"` daje tło gradientu i tekst odwrócony; `SectionHeader` domyślnie `h2`, `as="h3"` zmienia poziom bez zmiany klas; brak leadu bez `description`.
- [x] Implementacja → GREEN (przed edycją UI: `craft-floor.md` z Impeccable).

### Task 5: Weryfikacja etapu

- [x] `ui-ux-pro-max` i `impeccable`: raport tokenów (kontrast par, skala typografii, odstępy, breakpointy), bez zmian designu.
- [x] Kontrola wizualna: zrzuty `/` i `/kontakt` przy 390 i 1440 px przed i po; lista różnic z przyczyną (zgodność z Figmą).
- [x] Pełny zestaw: `check_docs.py`, testy generatorów, lint, typecheck, Vitest, Playwright, build; przegląd kodu (niezależny recenzent: zmiana architektury tokenów).

## Wynik (3.12)

- Odstępstwa od planu głównego: `metadataBase` przeniesione do etapu 10 (potrzebne dopiero dla canonical i OpenGraph); test braku hex ma 2 wyjątki dla starych plików (`app/page.tsx` do etapu 7, `components/site-header.tsx` do etapu 4), bo ich kolory dekoracyjne (logo, kółka w hero) nie mają ról w Semantic; `Icon` ma rozmiary z komponentu Figmy (24–56) i natywne 20 px dla glifów z `20/`.
- Kontrola wizualna: wysokości `/` i `/kontakt` bez zmian przy 390 i 1440 px; różnice tylko z wartości tokenów zgodnych z Figmą (karty #f5f5f5 zamiast białych, promień karty 12 zamiast 14 px, tekst #0a0a0a, kolory kategorii).
- `ui-ux-pro-max`: wszystkie pary tekstu z tokenów ≥4,5:1, ring, obramowanie pola i gwiazdki ≥3:1; do decyzji: `component/badge/white/fg` (#ffffff) na `component/badge/white/bg` (#e5e5e5) ma 1,26:1. Uzupełnienie z odbioru: tej pary nie ma w żadnym wariancie w Figmie (patrz „Odbiór”).
- Impeccable (`craft-floor`): zakaz „nadtytułu” nad nagłówkiem stoi w sprzeczności z Badge „Nadtytuł” w Figmie; zostaje Figma (hierarchia źródeł), sprawa dla właściciela.
- Przegląd niezależny (opus): „With fixes” — 1 krytyczny, 2 ważne, 7 drobnych. Poprawione (każde z testem, który najpierw nie przechodził):
  - krytyczny: usunięcie `@custom-variant dark` włączyło klasy `dark:` z `components/ui` pod `prefers-color-scheme: dark` (szare pola na `/kontakt`, przyciski na `/`); wariant nieaktywny `&:not(*)`, test E2E: ciemny motyw systemu nie zmienia kolorów;
  - ważny: `cn` traktował `text-h1` … jako kolor i gubił rozmiar (`cn("text-h2", "text-foreground")`); `createCn` w `lib/utils.ts` z rolami z tokenów, importy `cn` w `components/ui` przez `lib/utils`, reguła w `source-rules.test.ts`;
  - ważny: nieaktualne nazwy w spec (D1 `--input-min-height`, ikony „komponenty SVG”) i planie głównym (`--section-x`, `--hero-top`, pliki);
  - podniesiony z drobnego: test E2E nie mierzył h1 na elemencie (kryterium planu: 36/44 i 48/56) — test na elementach z `text-h1`, `text-h2`, `px-(--padding-section-x)`; mutacja interlinii h1 wykryta.
- Drobne odłożone (decyzja właściciela lub późniejszy etap; wiersze B16–B25 w [backlogu](../backlog.md)): kolejność `{...props}` w `Icon` (atrybuty a11y można nadpisać); rozmiar `Icon` tylko w atrybutach (w `Button` shadcn wymusza 16 px — etap 2); odporność generatora (lustrzany gradient, cykl Primitive, fallback fontu, zderzenie z nazwami z `globals.css`, nazwa ikony od cyfry); brak `id`/`aria-labelledby` w `SectionHeader` (etapy 6–9); reguła hex nie łapie klas palety Tailwinda (`text-neutral-600`) — opcja `@theme { --color-*: initial; }` do decyzji właściciela.

## Odbiór (3.12)

Właściciel zaakceptował etap 1 z uwagami; decyzje są w [decisions.md](../decisions.md) (5 wierszy z 3.12).

- **Zaakceptowane:** zmiany kolorów, typografii i zaokrągleń wynikające ze zmiennych Figmy; Badge „Nadtytuł” zostaje jak w Figmie; D8 potwierdzone (H2 30/36 Mobile, 40/48 Desktop, semantyka HTML ze struktury strony).
- **Badge `color=white`:** propozycja D10 w [specu](../specs/frontend-hi-fi.md), rozdz. 4; do akceptacji kod nie łączy `white/fg` z `white/bg`. Odczyt Figmy 3.12 (tylko odczyt): `Badge` `6501:62129`, 8 wariantów `color=white`, na ekranach tylko `ghost, white, sm` na `bg/gradient`. Obecny `badge.tsx` nie używa zmiennych `badge-white-*`.
- **Paleta Tailwinda:** decyzja przeniesiona do etapu 2 (backlog B19).
- **Odłożone:** backlog B15–B25.

### Co porównano na zrzutach

| Zrzuty | Z czym porównane | Wynik |
|---|---|---|
| `/` i `/kontakt` przy 390 i 1440 px, po etapie 1 | Ta sama strona przed etapem 1 (commit `e9067a5`), czyli poprzednia implementacja | Wysokości bez zmian; różnica pikseli: strona główna 12–14%, kontakt 47–72% (głównie tło kart #f5f5f5) |
| Te same 4 zrzuty po poprawkach z przeglądu kodu | Zrzuty sprzed poprawek (stan etapu 1 przed przeglądem) | 0% różnicy w trybie jasnym |
| Zrzuty ramek z Figmy | — | Nie było porównania zrzutów stron z ramkami Figmy |

Zgodność z Figmą w etapie 1 sprawdzono na wartościach, nie na obrazach: eksport zmiennych zgodny z plikiem (suma FNV-1a), a test E2E czyta `getComputedStyle` (kolory, h1 36/44 → 48/56, h2 30/36 → 40/48, margines sekcji 20/32/80). Powód: `/` i `/kontakt` to strony sprzed Hi-Fi, których układ nie odpowiada ramkom Figmy, więc porównanie obrazów nie dałoby wyniku. Pierwsze porównania ze zrzutami Figmy: zestawy komponentów w etapie 2, nagłówek i stopka w etapie 4, całe strony w etapach 6–9. Jedyny zrzut z Figmy pobrany w etapie 1 (`8581:3`, Design tokens / Przegląd) służył jako kontekst.

### Commity i tag

Cztery commity zamiast trzech z planu głównego (usunięcie trybu ciemnego jest w `globals.css` i `layout.tsx` razem z tokenami):

1. `feat(tokens): generate tokens from Figma Semantic and remove dark mode`
2. `feat(icons): generate Material Symbols icon data`
3. `feat(layout): add Section, Container and SectionHeader`
4. `docs: stage 1 plan, spec and changelog`

Tag lokalny `fe-stage-1`; bez push i merge.
