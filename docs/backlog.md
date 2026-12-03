# Backlog

Type: living
Status: in review

Przyszłe funkcje, poprawki i zadania odłożone poza bieżący plan. Kierunek wersji: [roadmap.md](roadmap.md). Zadania etapów v1.0.0 są w [planie front-endu](plans/2026-12-03-frontend-hi-fi.md); tutaj trafiają tylko uwagi odłożone przy odbiorze etapu, z etapem docelowym w kolumnie „Wersja”. Nowa pozycja = nowy wiersz; zrobioną oznacz `done (wersja)` zamiast usuwać.

| # | Pozycja | Skąd | Wersja (propozycja) | Stan |
|---|---|---|---|---|
| B1 | Rzeczywista wysyłka wiadomości z formularzy przez webhook n8n (Server Action lub Route Handler → n8n → e-mail); sekrety w zmiennych środowiskowych | D9, decyzja z 3.12 | v1.1.0 | open |
| B2 | n8n: powiadomienia, kategoryzacja zapytań, potwierdzenia dla wysyłającego, obsługa błędów integracji i ponowień | decyzja z 3.12 | v1.1.0 | open |
| B3 | Komunikator AI z bazą wiedzy (wymagania w [roadmapie](roadmap.md#v120--komunikator-ai)); wybór modelu, dostawcy i infrastruktury | decyzja z 3.12 | v1.2.0 | open |
| B4 | Przekierowania 301 (42 adresy z [mapy strony](architecture/site-map.md), §4: 12 ogólnych i 30 kursów krótkich; do tego adresy „do ustalenia przed wdrożeniem”) i kod 410 dla 3 usuniętych stron (`proxy.ts`) | D4 | przy migracji domeny | open |
| B5 | Migracja domeny publishingschool.pl, hosting produkcyjny, WordPress; obsługa `https://publishingschool.pl/blog/` po przeniesieniu domeny | D4, decyzja z 3.12 | poza roadmapą | open |
| B6 | Produkcyjny CMS dla treści (kursy, terminy, kadra, galeria) | decyzja z 3.12 | poza roadmapą | open |
| B7 | Blog w nowej stronie (ramki desktop w Figmie: `5963:25309`, `5385:23302`; brak mobile) | decyzja z 3.12 („bez bloga”) | do ustalenia | open |
| B8 | Prawdziwe materiały w miejsce placeholderów N2: zdjęcia prac i kadry, nauczyciele, terminy kursów krótkich, opinie; zatwierdzone teksty prawne. Warunek wydania produkcyjnego | N2, N3 | przed wydaniem produkcyjnym | open |
| B9 | Porządki w Figmie z [specu](specs/frontend-hi-fi.md), rozdz. 9 (cienie przycisków, Rating, legacy Input, duplikaty, `text-4xl`, siatka mobile, zdalne zmienne) | spec, rozdz. 9 | po akceptacji właściciela | open |
| B10 | ESLint 9 → 10: npm oznacza `eslint@9.39.5` jako niewspierany; aktualizacja, gdy `eslint-config-next` ją obsłuży | `npm ci` 3.12 | v1.0.1 | open |
| B11 | npm 11 nie uruchamia niezatwierdzonych skryptów instalacyjnych (`fsevents`, `unrs-resolver`); dziś bez skutków (lint, testy i build działają). Ocenić `npm install-scripts approve` | `npm install` 3.12 | v1.0.1 | open |
| B12 | Push gałęzi `main` (17 commitów) i `frontend-development` na GitHub | README, dawne D2 | na polecenie właściciela | open |
| B13 | `tw-animate-css` do `devDependencies`: jak `shadcn`, to CSS czytany tylko przy buildzie; wymaga akceptacji właściciela | przegląd etapu 0 | v1.0.1 | open |
| B14 | Node 26 LTS: rozszerzyć `engines` (dziś `>=24.15.0 <25`) i `app/.nvmrc`, gdy cały łańcuch narzędzi go obsłuży (jsdom 31 już tak) | przegląd etapu 0 | do ustalenia | open |
| B15 | Figma, Badge `color=white`: zmiana nazwy `component/badge/white/fg` na nazwę mówiącą o ciemnym tle (wariant B propozycji D10 w [specu](specs/frontend-hi-fi.md), rozdz. 4 i 9); wartości bez zmian | odbiór etapu 1, decyzja z 3.12 | po akceptacji właściciela | open |
| B16 | `Icon`: `{...props}` jest po atrybutach dostępności, więc `aria-label` bez `label` zostawia `aria-hidden`, a `aria-hidden` i `role` da się nadpisać; ustalić kolejność i test | przegląd etapu 1 | v1.0.0, etap 2 | open |
| B17 | `Icon` w `Button`: rozmiar ikony jest tylko w atrybutach `width`/`height`, a `Button` z shadcn wymusza 16 px (`size-4`); rozmiar ikony ma ustawiać `Button` według Figmy | przegląd etapu 1 | v1.0.0, etap 2 | open |
| B18 | Aliasy shadcn `--secondary` → `color/bg/muted` i `--accent-foreground` → `color/text/brand` są tymczasowe; sprawdzić z Figmą przy `Button` i `Select` | przegląd etapu 1 | v1.0.0, etap 2 | open |
| B19 | Paleta Tailwinda: decyzja właściciela o `@theme { --color-*: initial; }` (tylko kolory Semantic; wymaga poprawek `text-white`, `bg-black/…` w istniejącym kodzie). Do tego reguła źródeł: nie blokuje klas palety (`text-neutral-600`) i ma fałszywe trafienia hex (`#add`) | odbiór etapu 1, decyzja z 3.12 | v1.0.0, etap 2 | open |
| B20 | Wyjątki reguły „bez hex”: `app/app/page.tsx` i jednolite tło CTA `bg-(--color-gradient-end)` (znikają z nową stroną główną), `components/site-header.tsx` (znika z nowym nagłówkiem) | odbiór etapu 1 | v1.0.0, etapy 4 i 7 | open |
| B21 | `SectionHeader` nie ma `id` nagłówka, a `Section` nie ma `aria-labelledby`; dodać, gdy sekcje trafią na strony | przegląd etapu 1 | v1.0.0, etapy 6–9 | open |
| B22 | Zgodność `bg/gradient` (proporcje gradientu radialnego) ze zrzutem z Figmy: sprawdzić przy pierwszej sekcji z gradientem | przegląd etapu 1 | v1.0.0, etapy 6–7 | open |
| B23 | `metadataBase` w `layout.tsx`: przeniesione z etapu 1, potrzebne dopiero dla canonical i OpenGraph | odbiór etapu 1 | v1.0.0, etap 10 | open |
| B24 | Tailwind skanuje `app/tests`, więc klasy używane tylko w testach (`text-h1`, `max-w-md`) trafiają do CSS; opcja: `@source not "../tests"` i lista ról | przegląd etapu 1 | v1.0.1 | open |
| B25 | Odporność generatorów: `build_tokens.py` (gradient odbity bez `abs()`, brak ochrony przed cyklem Primitive → Primitive, brak zapasowego kroju, kontrola nazw nie widzi aliasów z `globals.css`), `build_icons.py` (nazwa eksportu zaczynająca się od cyfry). Dziś żaden przypadek nie występuje | przegląd etapu 1 | v1.0.1 | open |
