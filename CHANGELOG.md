# Changelog

Zmiany w stronie Publishing School (`app/`) i w dokumentacji projektu. Format: [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), numeracja: [Semantic Versioning](https://semver.org/lang/pl/). Kierunek: [docs/roadmap.md](docs/roadmap.md).

## [Unreleased]

### Etap 2 — prymitywy UI (tag `fe-stage-2`, zaakceptowany 4.12)

#### Dodane
- Komponenty z Figmy: `Button` i `ButtonLink`, `Badge` i `BadgeDot`, `Card` (z `CardIcon`), pola formularza (`Input`, `Textarea`, `Select`, `Field`, `Checkbox`, `RadioGroup`), `Accordion`, `Tabs`, `Breadcrumb`, `TextLink`, `List`, `Rating`; `Dialog`, `Sheet`, `NavigationMenu` z CLI shadcn (zachowanie i tokeny, wygląd w etapach 4 i 9). Mapowanie Figma → kod: [spec](docs/specs/frontend-hi-fi.md), rozdz. 5.1.
- Widok testowy `/ui-preview` ze wszystkimi wariantami i stanami, tylko w buildzie testowym (`PS_UI_PREVIEW=1`); `npm run test:build` sprawdza, że zwykły build go nie zawiera.
- Porównanie zrzutów z Figmą (`app/tests/visual/`) i rendery zestawów komponentów 1:1 w `design/references/figma-ui/`.
- Testy: jednostkowe i interakcji (`@testing-library/user-event`), kontrast 57 par kolorów związanych w wariantach w każdym trybie tokenów (Mobile, tablet, Desktop; 174 przypadki), E2E podglądu (axe, klawiatura, brak poziomego przewijania przy 390–1440 px).
- Ikona Material `arrow_right_alt` (strzałka linku w Figmie).
- `LinkList` (kolumna linków ze strzałką: `surface` light/dark, tytuł z wyborem poziomu nagłówka, dane jak `LINKS.footer`) oraz rendery Figmy `Link List` i `Separator`.
- Lista `Select` według Figmy (`Select / Content`, `Select / Item`: default, highlighted, selected, disabled) wraz z porównaniem ze wzorcem; poziome warianty `List`; pozostałe trzy stany hover `Accordion / Item`.
- Strażnik `tests/build/dead-classes.mjs` (w `npm run test:build`): klasa z wariantem w kodzie, dla której Tailwind nie wygenerował CSS, oblewa build.
- E2E czterech starych stron: kontrast tekstu każdego linku i przycisku ≥ 4,5:1 (axe nie wykrywa przycisku o kolorze tła). Skrypt `npm run dev:preview` (podgląd komponentów lokalnie).

#### Naprawione po przeglądzie niezależnego recenzenta
- Strona kursu: dwa przyciski końcowej sekcji były niewidoczne (kolor obrysu i tekstu = kolor tła); sekcja ma teraz ciemne tło jak CTA strony głównej.
- Fokus klawiatury: widoczny na niepoprawnym `Checkbox` i `Radio`, w otwartym panelu `NavigationMenu` i na opcjach `Select`.
- `Accordion`: padding z tokenów `component/accordion/padding-x|y` (na telefonie 16 × 24 zamiast 24 × 32).
- Pola: puste pole bez placeholdera nie wygląda już na wypełnione; wyzwalacz `Select` jest „wypełniony” dopiero po wyborze.
- Lista `Select` i poziomy `List` zgodne z wymiarami z Figmy; usunięte sześć klas `NavigationMenu` bez CSS.

#### Naprawione po audycie Codexa (4.12)
- Wyłączone `Checkbox` i `Radio` wyglądają na wyłączone (50% krycia, kursor `not-allowed`); wcześniej klasa `disabled:` nie pasowała do `span`, który jest korzeniem Base UI.
- Jasny `Accordion` ma przy hover cień `shadow/md` jak w Figmie.
- Wyłączony `TextLink` i `ButtonLink` (`aria-disabled`) to link zastępczy bez `href` i `onClick`: nie da się go uruchomić klawiaturą ani dojść do niego Tabem. Wyłączony `TextLink` ma podkreślenie 2 px z Figmy.
- `Rating`: ocena poniżej 5 zawsze pokazuje wynik jako tekst, bo pusta gwiazdka ma 1,48:1; `showLabel` dodaje go tylko do oceny 5 (decyzja właściciela 4.12, backlog B40).
- Test E2E widocznego fokusu klawiatury (D1: obrys 2 px `color/ring` z odstępem 2) w `Input`, `Textarea` i `Select`, także po wyborze opcji (decyzja 4.12, B39); sprawdzony mutacją.
- `cn`: `className` jako funkcja stanu Base UI nie jest już po cichu pomijany; TypeScript pokazał przy tym `AccordionContent` przekazujący funkcję do zwykłego `div`.
- `Dialog` i `Sheet`: długa treść przewija się w panelu, który mieści się na ekranie.
- `Card`: długie słowo w tytule i opisie łamie się zamiast wychodzić poza kartę.
- Zgoda w formularzu kontaktowym ma nazwę dostępną już w HTML z serwera (`aria-labelledby`).
- Visual QA jest bramką: kod wyjścia 1 przy błędzie, przekroczonej tolerancji (wysokość ±1 px, szerokość ±2 px, 90% powierzchni kolorów), niepokrytym okazie lub nieaktualnym wyjątku; zaakceptowane odstępstwa (D1) są jawne i sprawdzane; lista okazów niepodlegających porównaniu z powodem w `tests/visual/not-compared.json`.
- Testy: kontrast liczony w każdym trybie tokenów i bez zaokrąglania; E2E sprawdza, że żadna grupa okazów ani okaz nie przewija się w bok (wyjątek: długi `Badge`, B31).
- Test E2E „OS dark mode changes no colours” czeka na hydratację (`next-route-announcer`): dwa zrzuty DOM ścigały się z nią i 22 ze 100 powtórzeń padało; po poprawce 100 ze 100 przechodzi.

#### Zmienione
- Stare strony i formularz używają nowych wariantów (`secondary` zamiast `outline`, bez nadpisań wysokości), ikon Material i tokenu `text-inverse` zamiast `text-white`.
- `Icon`: atrybuty dostępności nie dają się nadpisać, `aria-label` czyni ikonę obrazem z nazwą.

#### Usunięte
- `lucide-react`; domyślna paleta kolorów Tailwinda (`@theme { --color-*: initial; }`); klasy `dark:` w komponentach.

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
