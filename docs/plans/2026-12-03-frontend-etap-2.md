# Etap 2. Prymitywy UI — zakres do akceptacji

Type: living
Status: draft

> **Szkic zakresu, etap nierozpoczęty.** Nie było odczytu `get_design_context` ani zmian w kodzie. Po akceptacji właściciela dochodzą tu kroki TDD (`superpowers:writing-plans`) i etap rusza. Zakres bazowy i interfejsy: [plan główny](2026-12-03-frontend-hi-fi.md), „Etap 2”; ten plik dodaje stan wyjściowy, podział na grupy, sprawy przeniesione z etapu 1 i decyzje do podjęcia.

**Cel:** kontrolki z `app/components/ui/` wyglądają i zachowują się jak zestawy komponentów w Figmie PS-Hi-Fi, korzystają tylko z tokenów Semantic i ikon Material Symbols. Bez sekcji i stron.

**Spec:** [frontend-hi-fi.md](../specs/frontend-hi-fi.md), rozdz. 4 (D1, D5, D6, D10), 5, 7.

## Stan wyjściowy (pomiar 3.12, po `fe-stage-1`)

- `components/ui/`: 14 plików shadcn `base-nova` w stylu domyślnym (accordion, aspect-ratio, avatar, badge, button, card, carousel, checkbox, field, input, label, select, separator, textarea).
- `lucide-react`: importy w 8 plikach: 4 w `components/ui/` (accordion, carousel, checkbox, select), `components/contact-form.tsx` i 3 strony (`app/page.tsx`, `app/kontakt/page.tsx`, `app/kurs/[slug]/page.tsx`). `components.json` ma `iconLibrary: "lucide"`, więc każdy `shadcn add` dokłada ikony lucide.
- Klasy `dark:`: 13 w 8 plikach `components/ui/` (nieaktywne od etapu 1).
- Nadpisania `h-11`: 15 w istniejących stronach i komponentach.
- Klasy domyślnej palety Tailwinda: 7, wszystkie w `app/page.tsx` (`text-white`, `text-white/80`, `border-white/60`, `bg-white/10`).
- Obecny `badge.tsx` nie używa zmiennych `badge-*`.

## Zakres

Każda grupa to: `npx shadcn@latest docs <komponent>` → `get_design_context` zestawu → testy (RED) → implementacja → zrzuty stanów → commit.

| # | Grupa | Figma | Pliki w `app/components/ui/` | Zakres |
|---|---|---|---|---|
| 1 | Button | `6501:61124`, `6638:61558` | `button.tsx` | `variant` primary, secondary, ghost, link × `surface` light, dark; 48 px; fokus teal 2 px z odstępem 2; bez cienia (D5); rozmiar ikony z Figmy (B17); alias `--secondary` (B18) |
| 2 | Badge | `6501:62129` | `badge.tsx` | `variant` default, secondary, outline, ghost, destructive × `color` × `size` sm, default; `white` według D10 |
| 3 | Card | `6501:59233` | `card.tsx` | `bg-card rounded-3xl`, `CardTitle` z `render` na nagłówek |
| 4 | Pola formularza | `6726:45029`, `6726:45074`, `6274:42782`, `6511:62798`, `6274:41354` | `input.tsx`, `textarea.tsx`, `select.tsx`, `field.tsx`, `checkbox.tsx`, nowy `radio-group.tsx` | D1: promień 6, padding 12×8, `min-height` z tokenu, fokus i hover, stany błędu; alias `--accent-foreground` (B18) |
| 5 | Accordion i Tabs | `6516:68391`, `5299:117852` | `accordion.tsx`, nowy `tabs.tsx` | Accordion: motyw light i dark, `padding-y` 32, ikony Material; Tabs: obsługa klawiaturą |
| 6 | Linki i listy | `4113:7365`, `4310:11110`, `6221:32560`, `6250:38274`, `6207:32535` | nowe `breadcrumb.tsx`, `text-link.tsx`, `list.tsx`; `separator.tsx` | `TextLink({ href, icon?, children })`, `List`, `LinkList` |
| 7 | Rating | `6236:34984` | nowy `rating.tsx` | D6: gwiazdki Material w `component/rating/fill`, etykieta dla czytników z oceną i liczbą opinii |
| 8 | Nakładki | — (użycie w etapach 4 i 9) | nowe `dialog.tsx`, `sheet.tsx`, `navigation-menu.tsx` | Z CLI shadcn, kolory i promienie z tokenów; wygląd końcowy dopiero z nagłówkiem (etap 4) i lightboxem (etap 9) |
| 9 | Ikony i porządki | `6621:45179` | 8 plików z lucide, `carousel.tsx`, `components/icons/icon.tsx`, `globals.css`, `package.json`, `tests/unit/source-rules.test.ts` | lucide → `Icon`, usunięcie `lucide-react`; kolejność atrybutów w `Icon` (B16); usunięcie klas `dark:` i nadpisań `h-11`; paleta Tailwinda według decyzji 2 (B19) |
| 10 | Dokumenty | — | `app/README.md`, plan, `CHANGELOG.md` | Wymiana ikon po `shadcn add`; raport etapu |

Istniejące strony (`/`, `/kontakt`, `/kurs/[slug]`) mają się nadal budować. Ich wygląd zmieni się tam, gdzie kontrolki przejdą na Figmę (wysokość przycisków i pól, kolory); to zmiana oczekiwana, z listą różnic.

## Poza zakresem

- Sekcje, karty domenowe, nagłówek, stopka, formularz, dane i strony (etapy 3–9).
- Zmiany w Figmie i warianty, których w Figmie nie ma.
- Logika karuzeli opinii (w `carousel.tsx` zmieniają się tylko ikony).
- Odłożone poza etap: backlog B20–B25.

## Decyzje właściciela przed startem

1. **Badge `color=white` (D10).** Rekomendacja: wariant A, czyli kod odwzorowuje wiązania z Figmy, a `outline` i `ghost` w kolorze `white` działają tylko na ciemnym tle; bez zmian w Figmie. Wariant B (zmiana nazwy zmiennej w Figmie) jest opcjonalny i niezależny.
2. **Domyślna paleta Tailwinda.** Rekomendacja: wyłączyć (`@theme { --color-*: initial; }`), żeby w buildzie istniały tylko kolory Semantic. Koszt: 7 klas w `app/page.tsx` do zamiany na role Semantic oraz kolory nakładek w `dialog` i `sheet` z shadcn. Składnię potwierdzę w dokumentacji Tailwinda 4 przed zmianą.
3. **Nowa zależność deweloperska `@testing-library/user-event`** do testów klawiatury (Tabs, Accordion, RadioGroup, Dialog). Rekomendacja: dodać. Bez niej testy używają `fireEvent`, który nie odtwarza sekwencji zdarzeń klawiatury i fokusu.
4. **Jak robić zrzuty stanów komponentów.** Plan główny wymaga w etapie 2 zrzutu każdego stanu, a w części o testach odsyła kontrolę wizualną do stron z etapu 6; spec wyklucza stronę-katalog komponentów. Rekomendacja: trasa podglądu tylko dla testów (zwraca 404 bez zmiennej środowiskowej ustawianej przez Playwright, `noindex`, poza sitemapą). Alternatywa: zrzuty dopiero na stronach w etapie 6, wtedy kryterium „zrzut każdego stanu” przechodzi do etapu 6.
5. **Zależności z `shadcn add`.** Przed dodaniem sześciu komponentów pokażę, czy CLI dokłada pakiety npm; nowe pakiety tylko po akceptacji.

## Kryteria akceptacji

- Każdy wariant i stan z Figmy ma odpowiednik w `cva`; różnice wypisane dla każdej grupy.
- Zrzut każdego stanu (default, hover, focus, disabled) porównany ze zrzutem zestawu z Figmy, według decyzji 4.
- 0 importów `lucide-react` i pakiet usunięty; 0 klas `dark:` w `app/`; 0 nadpisań `h-11`; paleta według decyzji 2.
- Kontrast par faktycznie związanych w wariantach: tekst ≥ 4,5:1, obramowania pól i fokus ≥ 3:1 (test z tokenów); żaden wariant Badge nie łączy `white/fg` z `white/bg`.
- `Rating` czytany przez czytnik jako tekst, nie gwiazdki; Tabs, Accordion i RadioGroup obsługiwane klawiaturą.
- `/` i `/kontakt` przy 390 i 1440 px: zrzuty przed i po z listą różnic. To porównanie z poprzednią implementacją, nie z Figmą.
- `check_docs.py`, testy generatorów, lint, typecheck, Vitest, Playwright, build; niezależny przegląd kodu.

## Skille

`figma-design-to-code` (`get_design_context` każdego zestawu), `shadcn` (dokumentacja przed każdym komponentem, reguły Base UI, forms, icons), `vercel-composition-patterns` (jawne warianty), `vercel-react-best-practices`, `impeccable` (`craft-floor` przed edycją UI) i `ui-ux-pro-max` (stany, dostępność) tylko jako raport, Superpowers (`writing-plans`, `test-driven-development`, `executing-plans`, `requesting-code-review`, `verification-before-completion`).

## Ryzyka

- CLI shadcn dokłada ikony lucide i klasy `dark:` oraz może nadpisać pliki: po każdym `add` wymiana ikon i przegląd diffu; reguły źródeł to wykryją.
- Base UI ma inne API niż Radix: przed każdym komponentem dokumentacja z CLI, nie pamięć.
- Stare strony zmienią wygląd przed ich wymianą w etapach 4–9.

## Git

Commit na grupę (1–10), lokalny tag `fe-stage-2`; bez push i merge.
