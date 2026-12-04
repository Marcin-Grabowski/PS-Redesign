# Etap 2. Prymitywy UI — kroki

Type: living
Status: approved

> **Dla agentów:** wykonanie przez `superpowers:executing-plans` (Native), TDD. Zakres zaakceptowany przez właściciela 3.12 ([decisions.md](../decisions.md)). Zakres bazowy i interfejsy: [plan główny](2026-12-03-frontend-hi-fi.md), „Etap 2”. Commity i tag `fe-stage-2` dopiero po odbiorze właściciela (jak w etapie 1); do tego czasu zmiany zostają w drzewie roboczym, z listą plików na grupę.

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
| 3 | Card | `6501:59233` | `card.tsx` | `bg-card rounded-2xl` (`radius/2xl` 16 jak w Figmie; zapis 3xl w pierwszej wersji planu był błędem), `CardTitle` z `render` na nagłówek |
| 4 | Pola formularza | `6726:45029`, `6726:45074`, `6274:42782`, `6511:62798`, `6274:41354` | `input.tsx`, `textarea.tsx`, `select.tsx`, `field.tsx`, `checkbox.tsx`, nowy `radio-group.tsx` | D1: promień 6, padding 12×8, `min-height` z tokenu, fokus i hover, stany błędu; alias `--accent-foreground` (B18) |
| 5 | Accordion i Tabs | `6516:68391`, `5299:117852` | `accordion.tsx`, nowy `tabs.tsx` | Accordion: motyw light i dark, `padding-y` 32, ikony Material; Tabs: obsługa klawiaturą |
| 6 | Linki i listy | `4113:7365`, `4310:11110`, `6221:32560`, `6250:38274`, `6207:32535` | nowe `breadcrumb.tsx`, `text-link.tsx`, `list.tsx`; `separator.tsx` | `TextLink({ href, icon?, children })`, `List`, `LinkList({ surface, title?, titleAs?, links })` w `list.tsx` (dane jak `LINKS.footer`; zbudowany po audycie Codexa) |
| 7 | Rating | `6236:34984` | nowy `rating.tsx` | D6: gwiazdki Material w `component/rating/fill`, etykieta dla czytników z oceną i liczbą opinii; ocena < 5 zawsze z widocznym wynikiem (decyzja 4.12) |
| 8 | Nakładki | — (użycie w etapach 4 i 9) | nowe `dialog.tsx`, `sheet.tsx`, `navigation-menu.tsx` | Z CLI shadcn, kolory i promienie z tokenów; wygląd końcowy dopiero z nagłówkiem (etap 4) i lightboxem (etap 9) |
| 9 | Ikony i porządki | `6621:45179` | 8 plików z lucide, `carousel.tsx`, `components/icons/icon.tsx`, `globals.css`, `package.json`, `tests/unit/source-rules.test.ts` | lucide → `Icon`, usunięcie `lucide-react`; kolejność atrybutów w `Icon` (B16); usunięcie klas `dark:` i nadpisań `h-11`; paleta Tailwinda według decyzji 2 (B19) |
| 10 | Dokumenty | — | `app/README.md`, plan, `CHANGELOG.md` | Wymiana ikon po `shadcn add`; raport etapu |

Istniejące strony (`/`, `/kontakt`, `/kurs/[slug]`) mają się nadal budować. Ich wygląd zmieni się tam, gdzie kontrolki przejdą na Figmę (wysokość przycisków i pól, kolory); to zmiana oczekiwana, z listą różnic.

## Poza zakresem

- Sekcje, karty domenowe, nagłówek, stopka, formularz, dane i strony (etapy 3–9).
- Zmiany w Figmie i warianty, których w Figmie nie ma.
- Logika karuzeli opinii (w `carousel.tsx` zmieniają się tylko ikony).
- Odłożone poza etap: backlog B20–B25.

## Decyzje właściciela (3.12)

1. Badge `color=white`: wariant A, wiązania z Figmy 1:1, Figma bez zmian.
2. Domyślna paleta Tailwinda wyłączona po sprawdzeniu zależnych klas, komponentów shadcn i istniejącego kodu; bez niezamierzonych zmian wyglądu.
3. `@testing-library/user-event` jako zależność deweloperska.
4. Widok testowy komponentów tylko w środowisku testowym, poza publiczną wersją demonstracyjną; porównanie zrzutów ze wzorcami Figmy, nie sama kontrola wartości CSS.
5. Dodatkowe pakiety z `shadcn add` tylko po akceptacji. Wynik `--dry-run` z 3.12: 6 nowych plików, nadpisanie `button.tsx` (nie wykonuję), zależność `cn` (już zainstalowana); nowych pakietów brak.

## Kroki

- [x] 0. Przygotowanie: `user-event`; widok testowy `/ui-preview/` za flagą `PS_UI_PREVIEW` (nieobecny w zwykłym buildzie); narzędzie porównania zrzutów z Figmą; reguła źródeł: zakaz klas palety Tailwinda.
- [x] 1. Button
- [x] 2. Badge
- [x] 3. Card
- [x] 4. Input, Textarea, Select, Field, Checkbox, Radio
- [x] 5. Accordion i Tabs
- [x] 6. Breadcrumb, TextLink, List, Separator
- [x] 7. Rating
- [x] 8. Dialog, Sheet, NavigationMenu
- [x] 9. Ikony i porządki (lucide, `dark:`, `h-11`, paleta Tailwinda, `Icon`)
- [x] 10. Dokumentacja, weryfikacja, przegląd kodu, raport
- [x] 11. Poprawki po przeglądzie niezależnego recenzenta i po własnym audycie pokrycia Figmy (3.12)
- [x] 12. Poprawki po audycie Codexa (4.12; niżej „Audyt Codexa i poprawki”)

Dla każdej grupy: dokumentacja shadcn → kontekst z Figmy (warianty, właściwości, stany, wiązania zmiennych z `get_variable_defs` wariantu) → test (RED) → implementacja → okazy w widoku testowym → zrzuty porównane z Figmą → mapowanie w [specu](../specs/frontend-hi-fi.md), rozdz. 5.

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

## Wynik (3.12–4.12)

Etap zaakceptowany 4.12; commity i tag `fe-stage-2`: sekcja „Odbiór (4.12)” na końcu. Uruchomienie widoku komponentów: [app/README.md](../../app/README.md), „Component preview”: `cd app && npm run dev:preview` → http://localhost:3000/ui-preview.

### Weryfikacja techniczna (końcowa, odświeżona 4.12 po decyzjach właściciela, na drzewie, które trafia do commitów)

| Kontrola | Wynik |
|---|---|
| `check_docs.py`, testy generatorów (`unittest`), `build_tokens.py --check`, `build_icons.py --check` | OK; 31 testów |
| `npm run lint`, `npm run typecheck` | 0 błędów |
| `npm run test` (Vitest) | 21 plików, 299 testów |
| `npm run test:e2e` (Playwright, build z podglądem, 390/768/1024/1440 px: smoke, tokeny, podgląd, cztery stare strony) | 147 przeszło, 1 pominięty (poziomy `List` przy 390 px, wzorzec ma 523 px) |
| `npm run test:build` (zwykły build, bez `/ui-preview`, 7 tras; każda klasa wariantowa ze źródeł ma CSS: 332) | OK |
| `npm run build` | OK |
| `npm audit`, `npm audit --omit=dev` | 0 podatności |
| Visual QA (`node tests/visual/run.mjs`, build produkcyjny z podglądem, dwa przebiegi identyczne) | kod wyjścia 0: 220 porównań z Figmą (216 w tolerancji, 4 zaakceptowane wyjątki D1), 6 wpisów bez wzorca, 0 błędów, 0 niepokrytych okazów; stare strony względem poprzedniego przebiegu 0,00% na 8/8 |
| Zmiany w `package.json` i lockfile | skrypty (`dev:preview`, `test:build`), `@testing-library/user-event` (zaakceptowany, decyzja 3) i usunięcie `lucide-react`; poza tym bez zmian zależności |

Kolejność przebiegów: najpierw z flagą podglądu (E2E, porównanie z Figmą), na końcu bez flagi (`test:build`, `build`), więc `.next` po całości nie zawiera `/ui-preview`.

### Przegląd kodu i poprawki

Niezależny recenzent (Opus), werdykt „With fixes”: 1 krytyczny, 4 ważne, 3 drobne; sprawdzone na tym samym drzewie przed i po przeglądzie. Każde zgłoszenie zweryfikowałem, zanim cokolwiek zmieniłem; poprawki mają test, który wcześniej nie przechodził (RED → GREEN).

| # | Ocena | Skutek dla użytkownika | Poprawka | Test |
|---|---|---|---|---|
| F1 | krytyczne | Na każdej stronie kursu oba przyciski końcowej sekcji były niewidoczne (kolor tekstu i obrysu = kolor tła, 1,00:1). Figma ma `secondary` bez wypełnienia, więc na magencie nie może być czytelny | Sekcja na `--color-gradient-end` jak CTA strony głównej; przycisk główny i `secondary` na ciemnej powierzchni; `aria-labelledby` | `legacy-pages.spec.ts`: kontrast każdego linku i przycisku na 4 starych stronach × 4 szerokości (axe tego nie wykrywa: „incomplete”) |
| F2 | ważne | Niepoprawny Checkbox lub Radio nie pokazywał fokusu klawiatury (obwódka błędu przykrywała pierścień) | `aria-invalid:focus-visible:ring-ring`: obramowanie błędu zostaje, pierścień fokusu widoczny | E2E: pierścień fokusu na niepoprawnym Checkbox i Radio; to samo sprawdzone dla Input, Textarea, Select (tam błędu nie było) |
| F3 | ważne | Linki w otwartym panelu `NavigationMenu` bez wskaźnika fokusu (liść shadcn `focus:outline-none`); sześć klas bez CSS (animacje kierunkowe) | Usunięte klasy anulujące fokus i sześć martwych klas | E2E: obrys linku w otwartym panelu; `tests/build/dead-classes.mjs` (mutacja: dokładnie te 6 klas) |
| F4 | ważne | Wybór opcji strzałkami w `Select` bez widocznego wskaźnika (tło `bg/accent` 1,07:1) | Lista wg Figmy (niżej) + obrys fokusu 2 px `color/ring` tylko dla klawiatury | E2E: tło `bg/muted`, obrys, pogrubienie i ptaszek wybranej opcji; najechanie myszą tylko podświetla (bez obrysu; test oblewa po zamianie `focus-visible:` na `focus:`, bo Base UI przenosi fokus na opcję przy najechaniu) |
| F5 | ważne | Padding elementu `Accordion` na sztywno 24 × 32; decyzja z 26.11 każe brać `component/accordion/padding-x/y` (mobile 16 × 24: tekst węższy o 16 px) | `px/py-(--component-accordion-padding-x|y)` | E2E: padding 16 × 24 przy 390 i 768, 24 × 32 od 1024 px |
| F6 | drobne → naprawione | Puste pola bez placeholdera (imię, e-mail, telefon na `/kontakt`) wyglądały na wypełnione; każdy wyzwalacz `Select` zawsze | Pola natywne dostają pusty placeholder (`:placeholder-shown` działa), wyzwalacz Selecta używa `data-placeholder` | E2E (pole puste → wypełnione, Select pusty → wybrany); testy jednostkowe zweryfikowane mutacją |
| F7 | drobne → naprawione po audycie Codexa | Link „disabled” (`aria-disabled`) zostawał w kolejności tabulatora i działał po Enter | `DisableableLink`: link zastępczy bez `href` i `onClick` (backlog B32: done) | testy jednostkowe `TextLink` i `ButtonLink`, E2E podkreślenia z Figmy |
| F8 | drobne → naprawione | Test `BadgeDot` sprawdzał tylko `aria-hidden`; reguła palety pomijała pliki `.ts` | Test rozmiaru, kształtu i koloru; reguła obejmuje `.ts` | Obie zweryfikowane mutacją |

Rozstrzygnięcia „Declined to judge” recenzenta: wypełnienie `secondary` (Figma ma `fills: []`, sprawdzone w pliku: brak wypełnienia w default, focus i disabled; disabled to krycie 0,4), cztery nieużywane zmienne disabled (kod ich nie używa, Figma stosuje krycie; propozycja 19 w specu), `shadow-md` i cienie (domyślne Tailwinda równe stylom Figmy; wyjątek: cień `Select / Content`, niżej), pamięć podręczna Turbopacka po buildzie z flagą (sprawdzone: po buildzie z flagą zwykły build nie ma trasy), etykieta Selecta przez `htmlFor` (działa: nazwa dostępna z `FieldLabel` + `id` wyzwalacza, w E2E), nazwa dostępna Dialog i Sheet (brak użycia; `DialogTitle` obowiązkowy przy pierwszym użyciu, backlog B33).

Lekcja z przeglądu: klasa `data-selected:` z `shadcn/tailwind.css` pasuje tylko do `[data-selected="true"]`, a Base UI ustawia atrybut bez wartości; używać `data-[selected]:`. Test jednostkowy tego nie pokaże, wykrył to E2E.

Znalezisko poboczne (nie z przeglądu): w HTML z serwera (`curl /kontakt` na buildzie produkcyjnym) `span role="checkbox"` nie ma `aria-labelledby` ani `aria-label`; nazwę z `<label for>` dopisuje Base UI dopiero po hydratacji. Ma to skutek tylko przed hydratacją lub bez JS (formularz i tak wymaga JS), a axe na buildzie produkcyjnym przechodzi; na serwerze deweloperskim axe zgłosił `aria-toggle-field-name`, bo uruchomił się przed hydratacją. Backlog B35; po audycie Codexa zgoda na `/kontakt` ma `aria-labelledby` w HTML z serwera (test na `renderToString`), `RadioGroupItem` czeka na pierwsze użycie.

### Własny audyt pokrycia Figmy po przeglądzie (luki, które sam znalazłem)

Przegląd stron komponentów w Figmie (tylko odczyt) pokazał zestawy pominięte w etapie 2:

- **`Select / Content` `6274:42804` i `Select / Item` `6274:42803`** (default, highlighted, selected, disabled): w etapie 2 porównałem tylko wyzwalacz. Lista miała promień 6 zamiast 16, padding 4 zamiast 8, opcje 40 px zamiast 32, podświetlenie `bg/accent` zamiast `bg/muted`, nieaktywną opcję jako krycie 50% zamiast koloru `text/disabled`. Naprawione, porównane (kontener 414 × 192 jak w Figmie; 4 stany opcji).
- **`List` poziomy** (`6224:32478`, `6224:32509`): odstęp pod separatorem 32 zamiast 8 px, wiersze 8 zamiast 12 px, elementy 32 zamiast 24 px (105 zamiast 69 px wysokości). Naprawione, porównane.
- **`Accordion / Item`**: z czterech wariantów hover porównany był jeden; dodane trzy. **Odstęp 16 px** między elementami jest w Figmie (`Accordion` `4383:7387`), więc nie jest „prowizoryczny”.
- **`Checkbox` (25 wariantów), `Link` (28), `Tabs` (8)**: porównane były 14, 11 i 1. Dołożone: 11 kombinacji `Checkbox`/`Radio` (hover, focus, invalid, disabled; razem 25/25), 9 stanów `Link` (active, disabled, ciemny hover, fokus i active) oraz `active=2…6` w `Tabs`. Porównanie ciemnego `Link` było puste (biały tekst na białej ramce Figmy, „0% różnic”); teraz oba obrazy leżą na ciemnym tle. Poza porównaniem zostają warianty, których kod nie buduje: `Link` `open`/`closed` ×4 (menu nagłówka, B29) i `Tabs` mobile ×2 (B28).
- **`Breadcrumb / Item`**: stan hover sprawdzony liczbowo (E2E: `color/text/link-hover`); stany `disabled` i `home-icon` niezbudowane (backlog B34).
- Poza zakresem etapu 2: `Alert` `6269:42930`, `Switch` `6269:38899`.

### Audyt Codexa i poprawki (4.12)

Niezależny audyt Codexa (tylko odczyt; drzewo `490b746e7ec3` / `2fcc7d1c679e`) wstrzymał odbiór z dwóch powodów samodzielnych (brak `LinkList`, Visual QA mogące przejść mimo błędu) oraz z powodu dostępności stanów (wyłączone linki, `Rating`). Każdą uwagę sprawdziłem na kodzie, w Figmie (odczyt) i na zrzutach, zanim cokolwiek zmieniłem; poprawki mają test, który wcześniej nie przechodził (RED → GREEN).

| # | Uwaga Codexa | Po sprawdzeniu | Poprawka | Test |
|---|---|---|---|---|
| 1, 6 | NavigationMenu: fokus; puste Input i Select | rozwiązane (ocena Codexa) | — | — |
| 2 | Select: brak porównania otwartego triggera | prawda, ale nie do porównania pikseli: Figma `open` to wygląd fokusu sprzed D1, a lista zakrywa trigger na desktopie | wpis `figma: null` z notatką; decyzja z 4.12: D1 zostaje, położenie listy bez zmian (B39) | E2E fokusu klawiatury D1 (Input, Textarea, Select, także po wyborze opcji), sprawdzony mutacją |
| 3 | `LinkList` z planu nie istnieje | prawda (grupa 6; Figma `Link List` `6250:38274`) | `LinkList` w `list.tsx`, okazy light i dark, rendery Figmy | 7 testów jednostkowych; E2E geometrii 185 × 162 i 183 × 162 px |
| 4 | Visual QA kończy się sukcesem mimo błędu i przekroczeń | prawda: błędy nie dawały kodu wyjścia, rozmiar był tylko wypisywany, próg 90% istniał w moim skrypcie roboczym poza repozytorium, brak wyjątków, `Separator` bez wpisów | `compare.mjs` i `run.mjs`: kod wyjścia 1, tolerancje (wysokość ±1, szerokość ±2, 90% kolorów), jawne wyjątki D1 (4 wpisy), pokrycie okazów (`not-compared.json`: 33 okazy z powodem), wpisy `Separator` | 16 testów jednostkowych; test mutacyjny na prawdziwym runnerze (usunięty wyjątek, nieaktualny wyjątek, brak okazu, niepokryty okaz: każdy daje kod 1) |
| 5 | Accordion: brak cienia hover | prawda (Figma: `shadow/md` na jasnym; ramka zestawu jest czarna, a kadr to granice elementu, więc piksele go nie pokażą) | `group-data-[surface=light]/accordion:hover:shadow-md` | E2E: `box-shadow` jasny i ciemny |
| 7 | Checkbox i Radio: disabled | prawda (zrzuty): korzeń to `span`, `:disabled` nigdy nie pasuje; Figma 50% | `data-disabled:` | E2E: krycie 0,5 i kursor |
| 8 | TextLink i ButtonLink disabled | prawda; w Figmie disabled ma też stałe podkreślenie 2 px, którego brakowało | `DisableableLink`: link bez `href` i `onClick`; podkreślenie w kolorze disabled | 4 testy jednostkowe; E2E koloru podkreślenia |
| 9 | Rating: pusta gwiazdka 1,48:1 | prawda (para wyłączona z testu) | podpis wyniku zawsze dla ocen < 5 (po decyzji z 4.12 `showLabel` go nie ukrywa); wyjątek w teście jawny i wygasa | testy jednostkowe `Rating`; test wyjątku |
| 10 | `className(state)` jest pomijany | prawda (`cn` zwracał string) | `cn` zwraca funkcję, gdy któreś wejście jest funkcją | 2 testy `cn` i `Button`; TypeScript wykrył `AccordionContent` |
| 11 | Lokalne przepełnienie okazów | prawda, cztery przypadki: długie słowo w `Card` (błąd komponentu), układ okazów `Badge` i szerokość okazów `Card` (artefakty podglądu), długi `Badge` (B31, znany) | `wrap-anywhere` w `Card`; poprawione układy okazów; wyjątek B31 wygasa po naprawie | E2E przy 390–1440 px |
| 12 | Dialog i Sheet: długa treść | prawda: panel się nie przewijał | `max-h` i `overflow-y-auto` | E2E przy wysokości okna 480 px |
| 13 | Kontrast tylko w trybie Mobile i zaokrąglony | prawda | parser trybów tokenów, wynik bez zaokrąglania | 3 testy parsera; 174 przypadki |
| 14 | Spójność dokumentacji | prawda (legenda Select, `rounded-3xl`, dwie reguły CTA) | poprawione w planie i specu | `check_docs.py` |
| B32 | odroczenie linków disabled niezasadne | prawda | patrz 8 | — |
| B35 | nazwa zgody na `/kontakt` | prawda (HTML z serwera) | `aria-labelledby` | test na `renderToString` |
| B33 | kryterium etapów 4 i 9 | przyjęte | zapis w B33 | — |

**Rozstrzygnięte 4.12 (dwie decyzje właściciela):** (1) `Rating`: ocena < 5 zawsze pokazuje wynik jako tekst; publiczne API nie pozwala na ocenę bez czytelnej informacji zastępczej (B40). Po decyzji `showLabel={false}` nie ukrywa wyniku, a porównanie z Figmą kadruje grupę gwiazdek. (2) `Select`: D1 zostaje, widoczny fokus klawiatury sprawdza test E2E, położenie listy bez zmian (B39); wariant `open` w Figmie zostaje propozycją w backlogu.

### Porównanie z Figmą (Visual QA)

Narzędzie: `app/tests/visual/run.mjs` (logika w `compare.mjs`, testowana jednostkowo). Okaz z `/ui-preview` (1440 px, skala 1) jest fotografowany na tle ramki zestawu z Figmy i zestawiany z wycinkiem renderu 1:1 tego wariantu (`design/references/figma-ui/`). Od audytu Codexa przebieg jest **bramką**: kod wyjścia 1, gdy wpis nie daje się wykonać (brak okazu, pliku Figmy lub wycinka), porównanie wychodzi poza tolerancje (wysokość ±1 px, szerokość ±2 px: metryki tekstu Inter, co najmniej 90% powierzchni obrazu Figmy w kolorach znalezionych w aplikacji), okaz podglądu nie ma ani wpisu w manifeście, ani powodu w `not-compared.json` (33 okazy: nakładki bez zestawu Figmy, przypadki brzegowe i kompozycje, przyciski z ikonami), albo wyjątek jest nieaktualny. Zaakceptowane odstępstwa są jawne i sprawdzane (`accept` z powodem; trzyma się tylko, gdy zmierzone odchylenie to zadeklarowane ±1 px): 4 wpisy wyzwalacza `Select` (D1: 40 zamiast 32 px; nieaktywny także w kolorze). Udział różnych pikseli to informacja (inne silniki renderowania tekstu). Metryka kolorów widzi wypełnienia i duże powierzchnie; szczegóły poniżej 2% powierzchni (znacznik `Checkbox`, podkreślenie 2 px, cień 10%, krycie małej kontrolki) są poza jej zasięgiem i żadna z trzech sprawdzonych metryk pikselowych nie odróżniła ich od szumu tekstu (kalibracja na 216 parach), więc te stany mają asercje stylów obliczonych w E2E. Przebieg pełny na buildzie produkcyjnym, powtórzony dwa razy: wyniki identyczne; względem przebiegu sprzed audytu zmieniły się tylko wpisy, które miały się zmienić (5 wyłączonych `Checkbox` i `Radio`, 4 wyłączone `Link`). Każdą grupę obejrzałem też na zestawieniu obok siebie (Figma po lewej, aplikacja po prawej).

Razem: **220 porównań ze wzorcem z Figmy, 6 wpisów bez wzorca**. Wysokości: 216/220 w granicach 1 px (4 wyjątki: wyzwalacz `Select`, 40 zamiast 32 px wg D1). Szerokości: wszystkie w granicach 2 px (183 w granicach 1 px; różnica to metryki tekstu Inter: „Button” 1,7 px węższy niż w Figmie). Kolory (udział powierzchni obrazu Figmy mający odpowiednik w aplikacji ≥ 90%): 219/220 (wyjątek: nieaktywny wyzwalacz `Select` wg D1: wypełnienie `bg/muted` w Figmie, 50% krycia pola w kodzie). Wyniki: 216 w tolerancji, 4 zaakceptowane wyjątki, 0 niepowodzeń.

| Grupa (zestaw Figmy) | Wariantów w Figmie | Porównanych | default | hover | focus | active | disabled | open | Wymiary i kolory | Uwagi |
|---|---|---|---|---|---|---|---|---|---|---|
| Button | 30 | 30 | 6 | 6 | 6 | 6 | 6 | n/d | 30/30 | szerokość −1,7 px (font) |
| Button Icon | 30 | 30 | 6 | 6 | 6 | 6 | 6 | n/d | 30/30 | — |
| Badge | 66 | 66 | 66 | n/d | n/d | n/d | n/d | n/d | 66/66 | `info/default`: tekst `info/on-accent` (świadome odstępstwo, spec rozdz. 9 pkt 9) |
| Card | 3 | 3 | 3 | n/d | n/d | n/d | n/d | n/d | 3/3 | glif `globe` z Figmy nie istnieje w projekcie: `school` |
| Input, Textarea | 8 | 8 | 5 | 1 | brak wzorca | n/d | 2 | n/d | 8/8 | hover i fokus Input bez wzorca (wg D1 z `border-hover` i pierścienia Button) |
| Select: wyzwalacz | 6 | 4 | 2 | 1 | wariant sprzed D1 (nie porównywany) | n/d | 1 | bez porównania pikseli (B39) | wysokość +8 px: wyjątek D1 (4 wpisy), kolory 4/4 (nieaktywny: wyjątek D1) | focus i open to w Figmie wygląd sprzed D1 (obrys i halo 3 px); lista zakrywa trigger na desktopie |
| **Select: lista** (`Select / Content`, `Select / Item`) | 1 + 4 | 5 | 1 | 1 (highlighted) | brak wzorca | n/d | 1 | 2 (kontener, selected) | 5/5 | kontener i cztery stany opcji; nowe w poprawkach |
| Checkbox, Radio | 25 | 25 | 10 (5 default + 5 invalid) | 5 | 5 | n/d | 5 | n/d | 25/25 | komplet; 11 kombinacji dołożone w poprawkach |
| Accordion / Item | 8 | 8 | 4 | 4 | brak wzorca | n/d | n/d | n/d | 8/8 | fokus: właściciel „focus nie jest ważny” (26.11) |
| Tabs | 8 | 6 | 6 (`active=1…6`) | n/d | brak wzorca | n/d | n/d | n/d | 6/6 (806 zamiast 807 px) | dwa warianty mobile (lista rozwijana) niezbudowane: B28, sekcje etapów 6 i 8 |
| Breadcrumb | 1 + 6 | 1 | 1 | liczbowo | n/d | n/d | niezbud. | n/d | 1/1 (443,6 zamiast 445) | hover: E2E na kolorze |
| Link | 28 | 20 | 4 | 4 | 4 | 4 | 4 | n/d | 20/20 | `open` i `closed` ×4 (8 wariantów) to menu nagłówka: B29, etap 4; ciemny wariant porównany na ciemnym tle |
| List | 8 | 4 | 4 | n/d | n/d | n/d | n/d | n/d | 4/4 | poziomy dot i check dodane w poprawkach; soft i solid niezbudowane (0 użyć) |
| Link List | 2 | 2 | 2 | n/d | n/d | n/d | n/d | n/d | 2/2 | light 185 × 162 i dark 183 × 162 px; dodane po audycie Codexa |
| Separator | 2 | 2 | 2 | n/d | n/d | n/d | n/d | n/d | 2/2 | pozioma 320 × 1 i pionowa 1 × 48 px; dodane po audycie Codexa |
| Rating | 6 | 6 | 6 | n/d | n/d | n/d | n/d | n/d | 6/6 | kadr = grupa gwiazdek (ocena < 5 pokazuje też wynik); 0–0,1% różnic |
| Dialog, Sheet, NavigationMenu | 0 | 0 | — | — | — | — | — | — | — | brak zestawów w Figmie; wygląd w etapach 4 i 9 |

„n/d” = Figma nie ma takiego stanu w tym zestawie; „brak wzorca” = stan istnieje w kodzie, a Figma go nie definiuje (**Input hover, Input focus, Accordion focus, Tabs focus**; kod bierze je z `border-hover`, pierścienia Button (D1) i `color/ring`). Dwa stany `Select` Figma definiuje, ale w wersji sprzed D1 (obrys `color/ring` 1 px i halo 3 px): **focus** zastąpił pierścień z Button, a **open** też nie ma porównania pikseli (lista zakrywa trigger na desktopie; B39). W raporcie to wpisy bez wzorca albo z notatką; łącznie 6 wpisów `figma: null`.

Przebieg mobilny: padding `Accordion` przy 390 i 768 px sprawdzony wartością obliczoną względem tokenów Mobile z Figmy (16 × 24), nie zrzutem.

### Stare strony (porównanie z poprzednią implementacją, nie z Figmą)

`/`, `/kontakt`, `/kurs/grafika-3d`, `/jak-sie-zapisac` przy 390 i 1440 px względem etapu 1: zmieniły się wysokości (np. `/jak-sie-zapisac` 1440: 2560 → 2821 px; `/` 1440: 5018 → 5167 px). Przyczyny: przyciski 48 px i `secondary` z konturem magenty (Figma), pola 40/48 px (D1), elementy akordeonu jako karty z Figmy, ikony Material zamiast lucide. Wyłączenie palety Tailwinda: zbudowany CSS bajtowo identyczny, strony i podgląd bez zmiany piksela.

Względem stanu sprzed poprawek z przeglądu: desktop `/` i `/jak-sie-zapisac` bez zmian (0,00%); `/kurs/grafika-3d` zmienia sekcja końcowa (14,9% przy 1440, 11,9% przy 390: ciemne tło zamiast magenty); przy 390 niższe o 48 px (`/`, 3 elementy akordeonu) i 64 px (`/jak-sie-zapisac`, 4 elementy) przez padding akordeonu z tokenów; `/kontakt` 0,05–0,10% (puste pola bez placeholdera już nie wyglądają na wypełnione).

### Decyzje i rekomendacje spoza Figmy (do właściciela, wdrożone tylko minimum)

1. **Obrys fokusu na opcji `Select`** (F4): Figma definiuje tylko `highlighted` = `bg/muted` (#f5f5f5 na białym, 1,09:1, WCAG 2.4.7 i 1.4.11). Dodałem obrys 2 px `color/ring` wyłącznie dla klawiatury (`:focus-visible`; myszka tylko podświetla). Cofnięcie: jedna klasa w `select.tsx`. Propozycja do Figmy: spec rozdz. 9, pkt 18 (backlog B37). **Zaakceptowane przez właściciela 3.12.**
2. **Cień `Select / Content`**: `0 8 24 −4` przy 10% to wartość własna komponentu, niepodpięta pod żaden styl efektów (`shadow/*`); kod ma ją dosłownie (jedna klasa). Propozycja: pkt 17 (backlog B36). **Zaakceptowane przez właściciela 3.12** (cień zgodny z Figmą, docelowo token).
3. **Kolor końcowej sekcji strony kursu** (F1): ciemne tło jak na stronie głównej zamiast magenty; strona i tak jest przebudowywana w etapie 8. **Zaakceptowane przez właściciela 3.12 jako tymczasowe.**
4. **Impeccable**: detektor na `/ui-preview` (390 i 1440 px) wskazał kafelek ikony nad tytułem w `Card` i Inter na 100% tekstu; oba wynikają z Figmy, więc zostają.
5. **Kontrast** (`tests/unit/ui/contrast.test.ts`, 57 par w każdym z trzech trybów tokenów: Mobile, ≥ 48rem, ≥ 64rem; 174 przypadki): wszystkie pary tekstu ≥ 4,5:1 i grafiki ≥ 3:1, poza pustą gwiazdką `Rating` (1,48:1; wyjątek jawny w teście i wygasa, gdy token osiągnie 3:1): propozycja w specu, rozdz. 9, pkt 11; ocena < 5 zawsze pokazuje wynik jako tekst (decyzja 4.12, B40).
6. Pozostałe propozycje do Figmy: spec, rozdz. 9, pkt 9–19; backlog B26–B34.

## Odbiór (4.12)

Właściciel zaakceptował etap 2 razem z poprawkami z niezależnych audytów Opusa i Codexa; decyzje są w [decisions.md](../decisions.md) (3 wiersze z 4.12).

- **Zaakceptowane:** zakres etapu 2 i poprawki z audytów; `Rating`: ocena < 5 zawsze z widocznym wynikiem, bo publiczne API nie może pozwalać na ocenę bez czytelnej informacji zastępczej (B40); `Select`: D1 zostaje, widoczny fokus klawiatury sprawdza test E2E, położenie listy bez zmian (B39); propozycje zmian Figmy zostają w backlogu (B26, B36–B39), Figma bez zmian.
- **Wdrożone po akceptacji:** `Rating` bez możliwości ukrycia wyniku oceny < 5 (kadr porównania z Figmą to grupa gwiazdek); test E2E fokusu klawiatury D1 w `Input`, `Textarea` i `Select`, sprawdzony mutacją (zepsuty kolor fokusu oblewa test).
- **Odświeżona weryfikacja przed commitami** (tabela „Weryfikacja techniczna”). Przy tym wykryłem i naprawiłem wyścig w teście E2E koloru w trybie ciemnym: dwa zrzuty DOM ścigały się z hydratacją (`next-route-announcer`), na buildzie z większą ilością kodu klienta padało 22 ze 100 powtórzeń; po poprawce 100 ze 100.
- **Zakres plików:** wszystkie zmienione i nowe pliki sprawdzone względem zaakceptowanego zakresu (grupy 0–10): 0 plików spoza zakresu, 0 artefaktów (logi, cache, wyniki testów), 0 wzorców sekretów w dodanych liniach. W `package.json` tylko skrypty, `@testing-library/user-event` (decyzja 3) i usunięcie `lucide-react`.
- **Odłożone:** B26–B40 w [backlogu](../backlog.md): propozycje zmian Figmy, B31 (`Badge` nie zawija), B33 (kryterium etapów 4 i 9), B34 (niezbudowane stany i zestawy), B35 (`RadioGroupItem`).

### Commity i tag

Dwanaście commitów w kolejności zależności. Każdy sprawdzony osobno w czystym klonie: `npm ci` z jego lockfile (commity 1 i 6), typecheck, lint i testy jednostkowe (od 51 testów w commicie 1 do 299 w commicie 11); ostatni także `check_docs.py`. Wszystkie przechodzą. Odstępstwa od numeracji grup z tabeli „Zakres” wynikają z zależności, które wykryła ta kontrola (bez nich typecheck padał w commitach 2–6):

1. **Pakiety.** `@testing-library/user-event` i skrypty są w commicie 1, a `lucide-react` znika w commicie 6, razem z ostatnim plikiem, który go importował (`accordion.tsx`).
2. **Commit 2 (Button)** zabiera stare strony, formularz kontaktowy, nagłówek, stopkę, karuzelę i ikonę `arrow_right_alt`: stare warianty i rozmiary przycisku (`outline`, `lg`, `icon-sm`) znikają razem z nim, a strona kontaktu używa nowej ikony.
3. **Commit 1** zawiera `cn` przekazujący funkcje stanu Base UI oraz pośrednią wersję `accordion.tsx` z samą poprawką typu (`AccordionContent` przekazywał funkcję do `div`); commit 6 zastępuje ją wersją końcową.
4. **Strona podglądu, testy E2E i manifest Visual QA** (część grupy 0) są po grupach komponentów (commit 10), bo importują ich okazy.
5. **Reszta grupy 9** (wyłączenie palety, reguły źródeł, `Icon`, testy kontrastu) jest w commicie 11.

Lista:

1. `chore(app): add preview flag, test tooling and Figma comparison gate` (grupa 0)
2. `feat(ui): build Button and ButtonLink and move their consumers` (grupa 1 i stare strony)
3. `feat(ui): build Badge from the Figma set` (grupa 2)
4. `feat(ui): build Card from the Figma set` (grupa 3)
5. `feat(ui): build form controls from the Figma sets` (grupa 4)
6. `feat(ui): build Accordion and Tabs from the Figma sets` (grupa 5, usunięcie `lucide-react`)
7. `feat(ui): build Breadcrumb, TextLink, List, LinkList and Separator` (grupa 6)
8. `feat(ui): build Rating` (grupa 7)
9. `feat(ui): add Dialog, Sheet and NavigationMenu primitives` (grupa 8)
10. `test(ui-preview): add preview page, e2e tests and Figma manifest` (grupa 0, podgląd)
11. `refactor: switch off the default palette and add source rules` (grupa 9)
12. `docs: close stage 2 (plan, spec, decisions, backlog, changelog)` (grupa 10)

Tag lokalny `fe-stage-2` (opisany) na commicie 12; bez push i merge.
