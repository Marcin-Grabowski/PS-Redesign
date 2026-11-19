# Porządkowanie stron komponentów

Type: living
Status: in review

Plik: [PS-Lo-Fi](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi). Kolejność według listy stron. Alerty (`Alert`) zostawione na koniec.

## Akordeon (Accordion) — 03.11.2026

**Stan wyjściowy:**
- Kolory były w porządku: tylko tokeny `color/border/subtle` i `color/text/primary`, wszystkie teksty ze stylami.
- Kłopot sprawiały nazwy, nieużywane właściwości i zdublowana warstwa.

| Co | Było | Jest |
|---|---|---|
| Wariant akordeonu | `State=1-Expanded … 7-Expanded` | `Open item=1 … 7` |
| Widoczność elementów 3–7 | `Accordion 3 … Accordion 7` | `Show item 3 … Show item 7` |
| Nazwa elementu | `Accordion-item` | `Accordion / Item` (w panelu zasobów pod „Accordion”) |
| Właściwości elementu | `Text`, `Right icon` (do niczego niepodpięte), `Show Link` | usunięte; `Show link` |
| Opis w elemencie | dwie identyczne warstwy `Description` | jedna, sterowana `Show description` |
| Warstwy listy | `lista`, `fearures-item`, `Title` (drugi o tej samej nazwie) | `list`, `feature-item`, `list-title` |
| Opisy komponentów | brak | dodane w obu |
| Sekcja na stronie | `Accordion` | `Akordeon` |

**Świadomie zostawione:**
- **7 wariantów `Open item`:** to celowy wzorzec prototypu, kliknięcie elementu przełącza wariant, więc otwarty jest zawsze jeden. Wszystkie interakcje wskazują na istniejące warianty.
- **Druga warstwa `Description`:** w żadnej ze 133 instancji elementu na ekranach nie była widoczna, więc jej usunięcie niczego nie zmieniło.

**Wynik:** 152 instancje akordeonu i elementów na ekranach mają komponent główny.

**Do decyzji:**
- **Stany hover i focus:** element ma tylko `Default` i `Active`. Tokeny `component/accordion/default` i `hover` istnieją, ale nie są użyte.
- **Odstęp w nagłówku:** `Heading` ma odstęp 56, poza skalą odstępów (najbliższe to `gap/12` = 48 i `gap/16` = 64).

## Menu kotwic (Anchor Nav) — 03.11.2026

Pierwsza strona porządkowana według konwencji shadcn/Tailwind: nazwy komponentów jak w shadcn, właściwości i wartości małymi literami, jak propsy w kodzie.

| Co | Było | Jest |
|---|---|---|
| Link | `AnchorNav-link`, `Property 1=Default…` + `Type=Default/Desktop` (bez znaczenia) | `Anchor Nav / Link`, `state=default / hover / active / disabled` |
| Kolory linku | tokeny okruszków `component/breadcrumb/*` | własne `component/anchor-nav/{default,hover,active,disabled}`, ustawione tak, by wygląd się nie zmienił; `disabled` nowy |
| Menu | `AnchorNav` | `Anchor Nav`, 9 linków wystawionych do panelu właściwości |
| Sekcja na ekranach | `Section / Anchor nav`, `Property 1=Default / Variant3` | `variant=default`; nieużywany `Variant3` usunięty |
| Stare duplikaty | `Scrollspy` i `AnchorLink` (strona „Komponenty robocze”) | usunięte, 0 użyć |
| Sekcja na stronie | `anchor-nav` | `Menu kotwic` |

**Wynik:** 76 instancji menu i linków na ekranach ma komponent główny. Wygląd stanów się nie zmienił.

**Do decyzji:**
- **Stan focus:** brak, podobnie jak w innych komponentach. Zrobimy go razem z tokenem `ring`.
- **Etykieta linku:** nie ma właściwości `label`. Dodanie jej mogłoby zresetować teksty wpisane w 76 instancjach, więc zostawione do osobnego kroku.

## Okruszki (Breadcrumb) — 03.11.2026

| Co | Było | Jest |
|---|---|---|
| Nazwy | `breadcrumb`, `breadcrumb-item` | `Breadcrumb`, `Breadcrumb / Item` |
| Stany elementu | `Property 1=Default / Hover / Active / Disabled` | `state=default / hover / current / disabled` (`current` = bieżąca strona, shadcn `BreadcrumbPage`) |
| Separator i ikona domu | warianty linku `Type=Icon-chevron_right / Icon-home` | `Type` usunięte. Separator to ikona `chevron_right` w `Breadcrumb`, podmieniana właściwością `separator`. Ikona domu jest w elemencie: `show-icon`, `show-label`. |
| Hover | pogrubienie do semibold, które przesuwało sąsiednie elementy | ta sama grubość, kolor z tokenu `component/breadcrumb/hover` (wcześniej nieużywanego) |
| Poziomy | zawsze 3, martwa właściwość `First Link` | 2–4 poziomy: `show-item-2`, `show-item-3`; ostatni zawsze `current` |
| Pierwszy poziom | — | `item-1` wystawiony do panelu: `show-icon` i `show-label` (np. sama ikona domu na mobile) |
| Token | `component/breadcrumb/active` | `component/breadcrumb/current` |
| Teksty w komponencie | „Home”, „Application” | „Strona główna”, „Kursy”, „Grafika 3D”; w wariantach „Link” / „Bieżąca strona” |
| Opisy | brak | dodane w obu komponentach |
| Strona „Okruszki – stare” | kit Preline, 28 wariantów, 0 użyć | usunięta |

**Ekrany (25 okruszków):**
- 8 okruszków udawało 2 poziomy ukrytą warstwą; separator zostawał podwójny („› ›”). Teraz mają `show-item-2 = false`.
- 2 miały ukryty ostatni poziom („Rekrutacja ›”, „Dofinansowania ›”). Ostatni poziom dostał tę nazwę, a środkowy jest wyłączony.
- O szkole pokazywało tekst zastępczy, teraz jest „Strona główna › O szkole”.
- Literówki: „Rektruacja” → „Rekrutacja”, „Arykuł” → „Artykuł”, „Blog lista” → „Blog”.

**Treść:**
- Blog <lista>: było „Blog › Jak zbudować pierwsze portfolio UX”, jest „Strona główna › Blog”.
- Drugie okruszki na ekranach Artykuł na bloga, Galeria i Lista kursów krótkich są ukryte, więc ich nie widać. Zostawione bez zmian.

**Do decyzji:** stan focus razem z tokenem `ring`.

## Przyciski (Button) — kolory w stylu Apple, 03.11.2026

Nazwy i właściwości zostały takie, jak ustawił projektant. Ta runda dotyczyła kolorów.

**Nowe tokeny:**
- `color/ring` = `teal/600` (3,3:1 na białym) — obwódka focus na jasnym tle;
- `color/ring-inverse` = biały — obwódka focus na ciemnym tle;
- `color/ring-offset` (biały) i `color/ring-offset-inverse` (`neutral/950`) — odstęp między przyciskiem a obwódką;
- `color/white-alpha/{10,15,25,40}` (Primitive) — biel z przezroczystością dla „szkła”;
- `component/button/secondary-inverse/bg/{default,active,disabled}`.

**Focus:** obwódka 2 px z odstępem 2 px, zrobiona z dwóch cieni z rozproszeniem (`spread`). Wymaga `clip content` na wariancie focus. Wcześniej była ramka 1 px w `teal/500` z kontrastem 2,6:1.

**Jasne tło:**
- `primary/bg/active` → `magenta/700`, więc wciśnięcie jest ciemniejsze niż hover;
- `secondary/active` → `magenta/600`;
- focus wygląda jak `default` plus obwódka;
- naprawiony uszkodzony `primary/bg/disabled` → `neutral/200`.

**Ciemne tło (`Surface=dark`), wersja A:**

| | default | hover | active | disabled |
|---|---|---|---|---|
| primary | biała pigułka, tekst `color/text/primary` (17,9:1) | `neutral/100` | `neutral/200` | biel 10%, tekst biel 40% |
| secondary („szkło”) | biel 15%, biały tekst, bez ramki | biel 25% | biel 10% | biel 10%, tekst biel 40% |

Kontrast szkła z białym tekstem: 6,0:1 na gradiencie CTA (#7C2D65), ≥ 12:1 na ciemnym. Na najjaśniejszym miejscu banera (#B04090) tylko 4,0:1, więc tam lepiej użyć przycisku `primary`.

**Ikony w przyciskach:** kolor ikon idzie z prostokąta w grupie ikony (maska), teraz przepięty na token tekstu.

**Do sprzątnięcia po skanie wszystkich stron:** nieużywane już w Buttonie
- `component/button/{primary,secondary,ghost}/focus-ring`;
- `secondary-inverse/border/default`;
- `secondary-inverse/text/hover`.

**Kontrola na ekranach (88 przycisków `Surface=dark`, w tym 54 zakładki):**
- **CTA final** (15 ekranów): biała pigułka i szkło wyglądają poprawnie.
- **Zakładki w `Section / Tabbed panel`** (dofinansowanie):
  - zakładki to przyciski. Nieaktywne były białe, a aktywna szara (`active`), więc wyglądała na wyłączoną;
  - we wszystkich 6 wariantach panelu jako aktywna była oznaczona „Urząd pracy”.
  - Teraz aktywna zakładka to `primary` (biała), pozostałe to `secondary` (szkło), zgodnie z właściwością `Active tab`.
  - Na ekranie Dofinansowanie 6 zakładek miało ręcznie nadpisane wypełnienie; nadpisania zresetowane, teksty bez zmian.
- **Do decyzji:** w CTA przyciski pokazują ikony strzałek po obu stronach etykiety („‹ Zadaj pytanie ›”). Lewa strzałka wygląda na pozostałość: `show-left-icon` jest domyślnie włączone.

**Ikony w przyciskach (zamknięcie strony):**
- `show left icon` i `show right icon` są domyślnie wyłączone. Wcześniej były włączone, więc każdy przycisk miał „‹ … ›”.
- Domyślna ikona lewego slotu to `add_2` zamiast `chevron_left`. Po włączeniu widać, że to zaślepka do podmiany.
- Na ekranach (549 instancji z zagnieżdżonymi):
  - 19 przycisków z samą prawą ikoną ustawioną ręcznie zachowało ją;
  - 21 przycisków nawigacyjnych („Zobacz…”, „Sprawdź…”, „Pokaż wszystkich…”, „Znajdź…”) dostało prawą ikonę `chevron_right`;
  - reszta jest bez ikon.
- Literówka „Zadaj ptanie” → „Zadaj pytanie” (3×).

**Usunięte tokeny** (0 wiązań na stronach Przyciski i Ekrany, 0 aliasów):
- `component/button/{primary,secondary,ghost}/focus-ring`;
- `ghost/{default,hover,active,disabled}`;
- `secondary-inverse/border/default`;
- `secondary-inverse/text/hover`.

**Zostawione do decyzji:**
- nazwy według shadcn (`Button`, `surface`, `show-left-icon`…) — projektant zostawił obecne;
- luźne elementy na stronie: instancja `button`, 2 ramki „Button With Text & Icon”, 2 puste teksty;
- `Tabs` i `Link` wciąż leżą na stronie Przyciski;
- etykieta „Pokaż kolejne kursy” na listach bloga, nauczycieli i galerii.

**Poprawka: `Section / CTA final`, `variant=dark`.**
- Przyciski miały `Surface=light`, czyli magentę na ciemnym gradiencie:
  - kontur i tekst przycisku secondary miały 2,1–3,3:1, poniżej normy;
  - przycisk primary odcinał się od tła tylko na 2,1–3,0:1.
- Przełączone na `Surface=dark`: biała pigułka i szkło. Zmiana objęła 15 instancji na ekranach, wszystkie dziedziczą z komponentu.

**Zmiana: drugi przycisk na ciemnym tle to biały kontur zamiast szkła.**
Szkło miało tylko 4,0:1 na jasnym punkcie banera i słabo odcinało się na zdjęciach. Biały kontur ma co najmniej 5,3:1 na każdym tle i odpowiada jasnemu wariantowi secondary (też kontur).

| stan | wypełnienie | ramka | tekst |
|---|---|---|---|
| default | brak | biała 1 px (`secondary-inverse/border/default`) | `color/text/inverse` |
| hover | biel 15% (`bg/hover`) | biała | biały |
| active | biel 10% (`bg/active`) | biała | biały |
| focus | biel 10% (cień obwódki wymaga wypełnienia) + `color/ring-inverse` | biała | biały |
| disabled | brak | biel 40% (`border/disabled`) | biel 40% |

Usunięte tokeny: `secondary-inverse/bg/default`, `secondary-inverse/bg/disabled`.
Na ekranach: zakładki dofinansowania (nieaktywne to kontury, aktywna to biała pigułka) i drugie przyciski w CTA final.

## Porządek stron: Przyciski, Linki, Zakładki — 03.11.2026

- **Przyciski (Button):**
  - sekcja nazywa się „Przyciski” (było „Button - Link”);
  - usunięte resztki: 2 ramki „Button With Text & Icon” i 3 puste teksty.
- **Linki (Link):** `Link` przeniesiony z Przycisków na swoją stronę (była „· pusta”). Strona stoi zaraz po Przyciskach.
- **Zakładki (Tabs):** nowa strona po Linkach, `Tabs` przeniesiony z Przycisków. Na ekranach jest 39 instancji.

## Linki (Link) — 03.11.2026

**Czy Link to duplikat Buttona?** Częściowo. Link to przycisk bez tła i paddingu, jak `variant="link"` w shadcn. Nie scaliłem ich w jeden komponent: Link ma 636 instancji, a podmiana na Button zgubiłaby wpisane teksty i ustawienia. Zamiast tego Link dostał **to samo API co Button**, więc projektant obsługuje oba tak samo.

| Co | Było | Jest |
|---|---|---|
| Właściwości | `Placeholder`, `Show left icon`, `Show right icon` i drugi `show right icon` (tylko w Nav-link) | `label`, `show left icon`, `show right icon` (jedna para, jak w Button) |
| Warianty | `State=Default…`, `Type=Primary / Secondary / Nav-link` | `state=default / hover / active / focus / disabled`, `variant=primary / secondary / nav`, `Surface` |
| Ikony w stanie Active | strzałki na sztywno, niepodpięte do przełączników | podpięte do `show left icon` / `show right icon` |
| Ikony domyślnie | włączone | wyłączone. Wszystkie 636 instancji ma ustawione dokładnie to, co pokazywało wcześniej. |
| Focus | brak | 4 nowe warianty, obwódka 2 px `color/ring` (`ring-inverse` na ciemnym) |
| Secondary | kolory z tokenów `nav-link` | własne `component/link/secondary/*`; hover i active = `color/text/link-hover` |
| Etykieta | tekst miał wewnętrznie kolor `disabled` (szary) we wszystkich 16 wariantach, mimo że wiązanie wskazywało właściwy token | naprawione, linki na ekranach znów mają swój kolor (np. magentę w kartach kursów) |
| Śmieci | ukryta instancja „Header / Mega menu – kursy” w wariancie Nav-link Disabled | usunięta |
| Promień | 50 | 4 (dla obwódki focus) |

**Pomyłka naprawiona w trakcie:**
- przy tworzeniu tokenów nadpisałem istniejące `component/link/secondary/{hover,active}` na `neutral/950`;
- przywrócone na `color/text/link-hover`, według changelogu z etapu 1;
- `secondary/default` (840 warstw tekstu na ekranach) ma niezmienioną wartość `neutral/950`.

**Do decyzji:**
- `variant=nav` to w praktyce osobny komponent menu (123 instancje); warto go przenieść do nagłówka i stopki;
- duplikat tokenów `component/nav-link/text/*` i `component/link/nav/*`.

## Nav Link — wydzielony z Link, 03.11.2026

Standard (shadcn `NavigationMenuLink`, Primer `NavList.Item`, Atlassian): element nawigacji jest osobnym komponentem, bo ma stan bieżącej strony. Pasuje do istniejącej rodziny `Breadcrumb / Item` i `Anchor Nav / Link`.

- **`Nav Link`** (strona Linki, sekcja „Nav Link”):
  - `state=default / hover / current / focus / disabled`;
  - `label`;
  - `show left icon` + `left icon` (wymiana instancji, domyślnie `home`);
  - `show right icon` + `right icon` (domyślnie `keyboard_arrow_down`).
- **Tokeny:**
  - `component/nav-link/{default, hover, current, disabled}`; `nav-link/text/*` zmienione na `nav-link/*`, wiązania zostały;
  - `current` = `color/text/link-hover` + podkreślenie;
  - focus = `color/ring`.
- **Podmiana:** 126 instancji w `Section / Header` (24 w komponencie, 102 zagnieżdżone poszły za nim). Wszystkie etykiety i ikony zgodne ze stanem sprzed zmiany.
- **Strzałki rozwijanego menu były odwrócone** (zamknięte ˄, otwarte ˅). Teraz zamknięta pozycja ma `keyboard_arrow_down`, a otwarta (stan hover z rozwiniętym menu) `keyboard_arrow_up`.
- **Link:**
  - usunięty wariant `variant=nav` (5 wariantów, 0 użyć);
  - zostają `primary` i `secondary`; stopka używa `secondary`.
- **Usunięte tokeny:** `component/link/nav/*` (5) i `component/nav-link/text/focus-ring`. Nie było aliasów ani wiązań na stronie Linki ani na ekranach (ekrany sprawdzone wcześniej dla `link/nav/*`).

## Tabs — 03.11.2026

- **Nazwa strony:** „Tabs” (było „Zakładki (Tabs)”), sekcja „Tabs”. Polska nazwa „zakładki” była niezrozumiała, więc strona ma nazwę angielską, jak „Anchor Nav”.
- **Budowa:** rząd przycisków `Button`, jak segmentowy przełącznik. Używany w 39 miejscach: dofinansowanie, zapisy, galeria, listy kursów, nauczycieli i bloga.
- **Właściwości:**
  - `Active` → `active` (1–6);
  - nowe `show-tab-7`, `show-tab-8`: dwie ukryte zakładki przeniesione na koniec i podpięte pod przełączniki.
- **Wybrana zakładka:**
  - było: `Button state=active` (stan wciśnięcia), teraz `variant=primary` (wypełniona), pozostałe `secondary` (kontur);
  - na ciemnym tle to samo, z `Surface=dark`: biała pigułka i biały kontur;
  - na ekranach 3 zakładki zaznaczone starym sposobem przestawione;
  - każda z 39 instancji ma dokładnie jedną wybraną zakładkę.
- **Warstwy:** `button` → `tab-1 … tab-8`.
- **Opis:** dodany, z odpowiednikiem w kodzie (shadcn `Tabs`, `role="tablist"`).

**`Surface` w Tabs:**
- nowa oś `Surface=light | dark`, 12 wariantów;
- na ciemnym: wybrana zakładka to biała pigułka, pozostałe to biały kontur;
- 9 instancji, które miały ręcznie przestawione przyciski na ciemne (panel dofinansowania), ma teraz `Surface=dark` na poziomie Tabs; 6 przełączonych, 3 dziedziczą;
- we wszystkich 39 instancjach `Surface` przycisków zgadza się z `Surface` Tabs;
- stare nadpisania na przyciskach w panelu zostały, bo ich reset skasowałby wpisane etykiety. Mają tę samą wartość, więc nic nie zmieniają.

## Przyciski z ikoną (Button Icon) — 04.11.2026

To samo API i te same tokeny co `Button`.

| Co | Było | Jest |
|---|---|---|
| Oś wariantu | `Primary=primary / secondary / Ghost` | `variant=primary / secondary / ghost` |
| Stany | `State=Default / Hover / Active / Disabled` | `state=default / hover / active / focus / disabled` |
| Focus | brak | obwódka 2 px z odstępem (`color/ring`, na ciemnym `ring-inverse`); ghost: ramka 2 px |
| Ciemne tło | brak | `Surface=light / dark`: primary = biała pigułka, secondary = biały kontur, ghost = biała ikona; hover i active na ciemnym = biel 15% / 10% |
| Ikona | `Instance` | `icon` |
| Geometria | hover secondary i ghost miał promień 24 i padding 16 (przycisk „skakał”) | wszędzie 48×48, padding 12, pełne zaokrąglenie |
| Kolory | stare kolory przycisków | tokeny Button: active `magenta/700`, disabled `neutral/200`; ghost: `color/text/primary` → hover `color/icon/brand` |
| Opis | brak | z zasadą `aria-label` i odpowiednikiem `Button size="icon"` |

Razem 30 wariantów (3 × 5 × 2). Instancje w lightboxie galerii, karuzelach i na ekranach nadal wskazują na swoje warianty (sprawdzone na komponencie Lightbox). Ikony zostały, bo właściwość zmieniła tylko nazwę.

## Karty (Card) — rozdzielenie, 04.11.2026

`Card` był jednym komponentem z 8 różnymi kartami (`Type=…`). Po walidacji użycia na ekranach i w kodzie strony (`prototype/build.py`) jest 7 osobnych komponentów, każdy w swojej sekcji:

| Komponent | Z czego | Instancje | Kod strony |
|---|---|---|---|
| `Card / Course` (`state=default / hover`) | `Type=kurs` | 710 | `course_card` |
| `Card / Step` | `Type=number` | 182 | `steps_section` |
| `Card / Highlight` | `Type=social-proof` | 78 | `stats` |
| `Card / Review` | `Type=opinia` | 42 | `reviews` |
| `Card / Teacher` | `Type=teacher` (projektant podpiął karty z Kadry) | 42 | `person_card` |
| `Card / Feature` | `Type=info` | 36 | `info_card` |
| `Card / Gallery` (`state=default / hover / open`) | `Gallery / Card` + `open` z Card | 96 | — |

**Jak:** warianty zostały przeniesione, a nie skopiowane. Instancje wskazują na te same komponenty, więc wpisane teksty zostały; sprawdzone na próbce przed i po przeniesieniu. Liczby instancji przed i po się zgadzają.

**Usunięte:**
- `Type=kontakt` (duplikat social-proof, 0 użyć) i drugi pusty wariant social-proof;
- `Type=gallery` Default/Hover: używane tylko w dwóch usuniętych zestawach „Galeria prac” (komponenty bez strony, 0 użyć);
- `Card primary` (0 użyć); `Card/new/Default` usunął już projektant;
- pusty zestaw `Card` i jego sekcja.

**Właściwości:**
- usunięte przełączniki, które w danej karcie niczego nie sterowały (np. `Show media` w Step, Review, Feature);
- pozostałe zmienione na kebab-case: `show-media`, `show-cta`, `show-meta`, `show-stroke` (Course) oraz `show-cta`, `show-tag` (Teacher).

**Poprawki:**
- „Fetured” → „Featured” (2×);
- opis w Review: surowy #677489 → `color/text/muted`;
- każda karta ma opis z odpowiednikiem w kodzie.

**Na później (projektant):** `Blog list / Article row`, karta cennika (price).

**Uwaga:** Button i Link mają właściwości ze spacjami (`show left icon`), reszta komponentów używa kebab-case (`show-media`). Do ujednolicenia przy następnym przeglądzie.

## Ujednolicenie nazw właściwości — 04.11.2026

Zasada: wszystkie właściwości i osie wariantów w **kebab-case po angielsku**, np. `show-left-icon`, `surface`, `state`. Wartości wariantów zostały bez zmian. Zmiana nazwy nie rusza instancji ani ich ustawień.

| Gdzie | Zmiany |
|---|---|
| Button | `show left icon` → `show-left-icon`, `show right icon` → `show-right-icon`, `Left icon` → `left-icon`, `right icon` → `right-icon`, `Surface` → `surface` |
| Link | `show-left-icon`, `show-right-icon`, `surface` |
| Nav Link | `show-left-icon`, `show-right-icon`, `left-icon`, `right-icon` |
| Tabs, Button Icon, Section / Text + accordion | `Surface` → `surface` |
| Accordion | `Open item` → `open-item`, `Show item 3…7` → `show-item-3…7` |
| Accordion / Item | `show-link`, `show-description`, `state` |
| Card / Gallery | uszkodzona nazwa wariantu `open` naprawiona (`state=open`) |
| Header / Menu item | `showDescription` → `show-description`, `Instance` → `icon`, `show-icon`, `state`, `type` |
| Header / Mega menu – kursy | `show-cta`, `type` |
| Section / Header | `show-breadcrumb` |
| Section / Media split | `Instance` → `media` |
| Section / Tabbed panel | `show-tabs`, `section`, `active-tab` |
| Section / Cards | `Nagłówek` → `heading`, `Przycisk` → `show-button`, `Nadtytuł` → `show-eyebrow`, `Pokaż lead` → `show-lead`, `Ekran` → `breakpoint` |
| Cards / Card list | `Typ` → `type`, `Układ` → `layout`, `Karty` → `cards`, `Ekran` → `breakpoint` |
| Gallery / Grid | `Property 1` → `image` |
| Section (stopka) | `Property 1` → `variant` |
| Section / Gallery, Section / Course list, List kursów, lista nauczycieli | `filter`, `cards` |
| Blog list / Article row, Gallery / Lightbox | `photo` |
| Lists, switch (stary) | `state` |
| Alert, Pagination, Radio, Checkbox, Switch, Input (kit Preline) | wszystkie nazwy w kebab-case, np. `leading-icon`, `secondary-label`, `on-label`, `size` |

**Do poprawy przy przeglądzie tych stron:**
- `Input`: oś `property-1` (bez znaczenia);
- wartości w `Cards / Card list` po polsku („Kroki”, „3 kolumny”);
- komponent `Section` (stopka) z wariantem `Variant2`;
- nazwy komponentów pisane małą literą (`button`, `switch`, `_pagination`).

## Carousel — 04.11.2026

- **Strony:**
  - „Slider i karuzela (Slider)” → „Carousel”, na miejscu dawnej pustej strony „Karuzela (Carousel)”, która została usunięta;
  - ramka „Carusel” → „Carousel”.
- **Karuzela opinii:** `carousel` → `Carousel / Reviews`, `variant=testimonials / testimonials-slide-2…4` → `slide=1…4`.
- **Lightbox galerii:**
  - `Gallery / Lightbox` → `Carousel / Lightbox`, `photo=One…Six / seven` → `slide=1…7`;
  - karta slajdu: `Gallery / Lightbox image` → `Carousel / Lightbox image`.
- **Błąd w kartach lightboxa (zgłoszony przez projektanta), poprawiony:**
  - `body` karty nie przycinał zawartości: obraz wystawał poza zaokrąglenie 24 px, więc 5 z 6 kart miało kwadratowe dolne rogi;
  - karty stały przy górnej krawędzi pola 860 px, a strzałki na środku, czyli 70 px niżej niż środek karty. Karty są teraz wyśrodkowane;
  - slajdy 1–2 miały 1224 px szerokości, a 3–7 1280 px, przez co strzałki i × skakały przy przełączaniu. Wszystkie mają 1280 px;
  - usunięty ukryty, luźny przycisk w karcie;
  - wszystkie karty mają 1080×720.
- **Prototyp:** przejścia zostały, bo zmieniły się tylko nazwy wariantów.
- **Opisy:** dodane w obu karuzelach.

## Tabs — zakładki z ikoną, 04.11.2026

- **Nowa oś `content=button | button-icon`:** zakładka to `Button` (tekst) albo `Button Icon` (sama ikona). Razem 24 warianty: 6 × `active`, 2 × `surface`, 2 × `content`.
- **Wystawione zakładki:** `tab-1 … tab-8` są wystawione do panelu, więc etykietę i ikonę każdej zakładki zmienia się bez wchodzenia w instancję:
  - Button: `show-left-icon` + `left-icon`, czyli ikona obok tekstu;
  - Button Icon: `icon`.
- **Usunięta właściwość `Instance`** (wymiana instancji Button / Button Icon dodana przez projektanta):
  - jedna wymiana ustawia ten sam komponent we wszystkich zakładkach naraz;
  - we wszystkich 12 wariantach zniknęła wybrana zakładka i ciemne tło (wszystkie zakładki były `secondary`, `surface=light`);
  - wybrana zakładka (`primary`) i `surface` są odtworzone według `active` i `surface`;
  - na ekranach każda z 40 instancji ma dokładnie jedną wybraną zakładkę.

## Tabs — cofnięcie osi `content`, 04.11.2026

Na prośbę projektanta Tabs wrócił do 12 wariantów (`active` × `surface`). Usunięte: oś `content`, warianty z Button Icon, wystawienie zakładek do panelu. Właściwość `Instance` (wymiana Button / Button Icon) nie została przywrócona, bo zdejmowała wyróżnienie wybranej zakładki. Każda z 40 instancji ma jedną wybraną zakładkę.

## Carousel / Pagination i lightbox — 04.11.2026

- **Nowy komponent `Carousel / Pagination`** (strona Carousel, sekcja o tej samej nazwie):
  - układ: ‹ `Button Icon` · licznik „1 / 16” · `Button Icon` ›, przyciski `secondary`;
  - `position=first` (‹ wyłączony) · `middle` · `last` (› wyłączony);
  - `surface=light | dark`;
  - tekst `counter`.
- **Lightbox (`Carousel / Lightbox`):**
  - boczne strzałki zastąpione paginacją pod zdjęciem (`1 / 7` … `7 / 7`);
  - przejścia prototypu przeniesione na ‹ i ›: klik → poprzedni / następny slajd, hover → `Button Icon` secondary hover;
  - karuzela się zapętla (z 1 wstecz na 7), więc wszystkie slajdy mają `position=middle`, bez wyłączonych strzałek;
  - slajd ma 1200×860 i przycina zawartość, więc widać tylko bieżącą kartę;
  - × w prawym górnym rogu nad kartą.

## Separator i zmienne shadcn — 04.11.2026

**Nowa kolekcja zmiennych `shadcn`** z trybami `Light` i `Dark`, z nazwami i code syntax jak w `app/app/globals.css` (`var(--border)` itd.):

| Zmienna | Light | Dark |
|---|---|---|
| `background` / `foreground` | `base/white` / `neutral/900` | `neutral/950` / `neutral/50` |
| `card`, `popover` (+ `-foreground`) | `base/white` / `neutral/950` | `neutral/900` / `neutral/50` |
| `primary` / `primary-foreground` | `magenta/500` / `neutral/50` | `magenta/400` / `neutral/950` |
| `secondary`, `muted` | `neutral/100` | `neutral/800` |
| `secondary-foreground` | `neutral/900` | `neutral/50` |
| `muted-foreground` | `neutral/600` | `neutral/400` |
| `accent` / `accent-foreground` | `magenta/50` / `magenta/600` | `neutral/800` / `neutral/50` |
| `destructive` | `red/600` | `red/400` |
| `border` | `neutral/200` | biel 10% |
| `input` | #868686 | biel 15% |
| `ring` | `magenta/500` | `magenta/400` |

Tryb `Dark` włącza się na ramce sekcji albo na samym elemencie. Wtedy wszystko, co korzysta z kolekcji `shadcn`, przełącza się bez osobnych wariantów `surface`.

**Rozbieżności z kodem — rozstrzygnięte na korzyść kodu (04.11.2026):**
- `border` (Light) → `neutral/200` = `oklch(0.922 0 0)`. Linie w kartach kursów są teraz jaśniejsze, jak na stronie.
- `ring` → `magenta/500` (Light) i `magenta/400` (Dark), jak `--ring` w kodzie.
- `color/ring` (obwódka focus we wszystkich przyciskach, linkach i zakładkach) → `magenta/500`, 5,3:1 na białym. `color/ring-inverse` zostaje biały.
- `input` (Light) → #868686 = `oklch(0.62 0 0)`. Brak prymitywu o tej jasności, więc wartość jest wpisana wprost.

**Komponent `Separator`** (strona „Separator (Divider)”):
- `orientation=horizontal | vertical`, 1 px, kolor `border`;
- przykład w trybie Dark;
- dokumentacja Preline i pusta ramka „safa” usunięte.

**Podmienione ręcznie rysowane linie** (330 instancji `Separator` w pliku):
- `Card / Course`: 2 linie w komponencie, czyli wszystkie karty kursów;
- stopka `Section` (Footer, Variant2): 2 linie miały #FFFFFF na jasnym tle, więc były niewidoczne. Teraz to Separator, ukryty jak wcześniej;
- 2 luźne linie na ekranach;
- 4 pionowe linie ze zmiennymi Preline (`Theme/Border/Border 2`) → `orientation=vertical`.

## Ikony (Icon) — 04.11.2026

**Art-icon (ikona w kafelku):** 7 osobnych zestawów o tej samej nazwie scalonych w jeden. Warianty zostały przeniesione, więc 87 instancji zostało podpiętych.

| type | color | tło / ramka | ikona |
|---|---|---|---|
| soft | brand | `color/icon/bg-brand` | `color/icon/brand` |
| soft | neutral | `color/icon/bg-muted` | `color/icon/primary` |
| solid | brand | `color/brand/primary` | `color/text/on-brand` |
| solid | secondary | `color/brand/secondary` (teal) | `teal/950` (5,2:1; biały miałby 2,6:1) |
| outline | brand | ramka `color/brand/primary` | `color/icon/brand` |
| base | brand / neutral | — | `color/icon/brand` / `color/icon/primary` |

- **`size=lg / md / sm`:** kafelek 72 / 56 / 48 px z ikoną 48 / 32 / 24. Dla `base` sama ikona 48 / 32 / 24 (wcześniej md i sm miały po 32).
- **Właściwości:** `Size / Fill / Color` → `type / color / size`; `Icon 48px` / `Icon 24px` → `icon-48` / `icon-24`.
- **Kolory ikon:**
  - w soft brand rozmiar md miał czarną ikonę, a lg i sm magentową; teraz wszystkie są magentowe;
  - w solid ikonę kolorowała biała warstwa-maska, teraz kolor idzie z tokenu;
  - usunięty pusty wariant „Size=L, Fill=No, Color=Brand” z zestawu Gray.

**Ikony 24 i 48 px:**
- wszystkie 69 ikon 48 px nazywało się „48px”; teraz `48/<nazwa>` (np. `48/home`), a 24 px `24/<nazwa>`. W panelu zasobów są dwie grupy;
- 70 wektorów z #1C1B1F wpisanym na sztywno → `color/icon/primary`.

**Porządki:**
- `Numbers`: `Type` → `number`, dodany opis;
- ramka „inne” → „Art-icon i cyfry”;
- usunięta notatka „Material Icons - poprawie”.

**Usunięte na prośbę projektanta:** obrazy „Printing”, „image 1”, „image 2” oraz strona „Styl ikon (Icon style)” (miała tylko luźną instancję „kikon”).

## Listy (List) — 04.11.2026

**Walidacja:** komponent `Lists` z kitu Preline miał 99 instancji, ale wszystkie w przykładach na jego stronie (0 na ekranach). Strona „Grupa listy” miała tylko przykłady Preline. Na ekranach lista to ręcznie rysowany wiersz `feature-item` (✓ + tekst) w 8 sekcjach, ponad 300 wierszy.

**Nowy komponent `List / Item`** (wzór: listy funkcji Stripe):

| type | znacznik | kolor |
|---|---|---|
| default | kropka 6 px | `foreground` |
| check | ✓ 24 px | `primary` |
| soft | ✓ 16 px w kółku 24 px | kółko `color/icon/bg-brand`, ✓ `primary` |
| solid | ✓ 16 px w pełnym kółku 24 px | kółko `primary`, ✓ `primary-foreground` |

- Właściwości:
  - `label`: tekst `text-base/normal`, zawija się, a wysokość wiersza dopasowuje się do treści;
  - `icon`: podmiana ikony, domyślnie `24/check`.
- Odstęp ikona–tekst: 12 px. Znacznik jest wyrównany do pierwszej linii.
- Kolory ze zmiennych shadcn. W trybie `Dark` tekst robi się jasny, a primary jaśniejszy (przykład na stronie).

**Porządki:**
- usunięte przykłady Preline i komponent `Lists` (0 użyć poza przykładami);
- usunięta strona „Grupa listy (List Group)”;
- strona „Listy (List)” bez dopisku „do zrobienia”.

**Na później:** ręczne wiersze `feature-item` podmieniać na `List / Item` przy przeglądzie każdej sekcji, z zapamiętaniem i przywróceniem tekstów z ekranów.

**Linia w `List / Item` (zmiana projektanta) i nowy `List` — 04.11.2026:**
- Projektant dodał do `List / Item` górną ramkę (stroke) i padding 12 px. Ramki nie da się podpiąć pod przełącznik, więc zastąpiłem ją instancją `Separator` u góry elementu (pozycja absolutna, rozciągnięta na szerokość) z właściwością **`show-divider`** (domyślnie włączona, czyli wygląd jak u projektanta).
- Jak samemu podpiąć widoczność pod przełącznik: zaznacz warstwę (lub kilka) → panel **Layer** → ikona **Apply boolean property** obok oka.
- **Nowy `List`** (z „Frame 1” projektanta):
  - `type=default / check / soft / solid`, czyli znacznik wszystkich elementów;
  - `show-item-5`, `show-item-6` (domyślnie 4 elementy);
  - elementy `item-1…6` są wystawione do panelu, więc tekst i `show-divider` każdego zmienia się bez wchodzenia w instancję;
  - odstęp między elementami 0, bo odstępy daje padding elementu.
- **Do decyzji:** rząd „meta” (kalendarz / czas / miejsce w poziomie) leży luzem na stronie. Może zostać wariantem `List` w poziomie (`direction=horizontal`).

**`List` — kierunek poziomy, 04.11.2026:**
- Nowa oś `direction=vertical | horizontal`, razem 8 wariantów (4 typy × 2 kierunki).
- W poziomie:
  - elementy obok siebie, odstęp 24 px;
  - szerokość dopasowana do tekstu;
  - bez linii (`show-divider` wyłączone) i bez paddingu w pionie.
- Przykład „meta kursu” odtworzony z luźnego rzędu „meta”: `type=check, direction=horizontal` z ikonami `24/calendar_month`, `24/schedule`, `24/location_on` i tekstami „12–14 marca”, „3 dni / 24 godz.”, „Online lub Kraków”. Luźny rząd został wcześniej usunięty ze strony.
- Podgląd strony po zmianie nie został sprawdzony: połączenie z Figmą zrywało się przy zrzucie ekranu.

**`List` — separatory całej listy, paddingi, responsywność (04.11.2026):**
- **`show-dividers`** (domyślnie włączone) steruje separatorami między wszystkimi elementami listy:
  - w pionie `Separator` poziomy;
  - w poziomie pionowe kreski 24 px.
- Elementy w liście mają `show-divider` (linia w samym elemencie) wyłączone, żeby linie się nie dublowały.
- Element 5 i 6 jest w wierszu razem ze swoim separatorem (`row-5`, `row-6`): wiersz steruje `show-item-5` / `show-item-6`, a separator `show-dividers`.
- **Paddingi (sprawdzone na wymiarach):**
  - element: 12 px góra i dół, 0 po bokach; znacznik 24 px; odstęp znacznik–tekst 8 px (ustawiony przez projektanta);
  - lista pionowa: odstęp 0, czyli między tekstami 12 + 1 + 12 px; 4 elementy = 4 × 48 + 3 × 1 = 195 px;
  - lista pozioma: odstęp 24 px, elementy bez paddingu, wysokość 24 px.
- **Responsywność:**
  - pion: szerokość listy dowolna, elementy wypełniają, tekst się zawija. Przy 343 px (mobile) lista ma 387 px wysokości, bo tekst przechodzi do 2–3 linii;
  - poziom: zawijanie (`wrap`), odstęp między rzędami 12 px. Przykład meta przy 343 px przechodzi do 2 rzędów (60 px).
- Przykłady mobile 343 px dodane na stronie.
- Podglądu (zrzutu ekranu) nie udało się wykonać: połączenie z Figmą zrywało się.

**`List` — liczba elementów i układ poziomy (04.11.2026):**
- `show-item-3`, `show-item-4` (domyślnie włączone) oraz `show-item-5`, `show-item-6` (domyślnie wyłączone): lista ma od 2 do 6 elementów.
  - W pionie element 3–6 jest w wierszu razem ze swoim separatorem (`row-3…row-6`), więc ukrycie elementu chowa też jego linię.
- **Poziom, według projektanta:**
  - bez separatorów między elementami;
  - jedna linia u góry na całą szerokość (`show-dividers`), potem 32 px (2 rem) odstępu i rząd elementów;
  - rząd zawija się przy wąskiej szerokości (odstęp 24 px w poziomie, 12 px między rzędami);
  - wysokość: 1 + 32 + 24 = 57 px; przy 343 px przykład „meta” ma 93 px, czyli 2 rzędy.
- W wariancie poziomym `default` była ręczna ramka „Frame 1” z elementami 1–4 i luźny separator. Struktura odtworzona tak samo jak w pozostałych wariantach.
- Przykłady „meta kursu” ukrywają 4. element przez `show-item-4 = false`, a nie przez ukrycie warstwy.
- Podglądu (zrzutu ekranu) nie udało się wykonać, bo połączenie z Figmą się zrywało. Sprawdzone tylko na wymiarach.

**Ikony 20 px i znaczniki list (04.11.2026):**
- Nowa sekcja `20px` na stronie Ikony: `20/check_small`, `20/close_small` (Material Symbols Outlined, rozmiar optyczny 20 px, grubsza linia niż pomniejszona ikona 24 px). Kolor `color/icon/primary`. Pliki SVG w `design/icons/material-symbols/20/`.
- `List / Item`, typy `soft` i `solid`: ikona `24/check` w rozmiarze 16 px zastąpiona przez `20/check_small` (20 px w znaczniku 24 px). Kolory jak wcześniej: soft `primary`, solid `primary-foreground`.
- Zmiany projektanta zostawione: znaczniki soft i solid jako zaokrąglone kwadraty, `check` w kolorze tekstu.
- Ikony do treści list (do podmiany przez `icon`):
  - korzyści: `check`, `check_small`;
  - ograniczenia: `close`, `close_small`;
  - kroki: `arrow_forward`, `chevron_right`;
  - meta: `calendar_month`, `schedule`, `location_on`;
  - forma: `laptop_mac`, `apartment`;
  - certyfikat: `workspace_premium`;
  - płatności: `payments`, `savings`.

## Rating (gwiazdki) — 04.11.2026

- **Ikony 20 px** (sekcja `20px`, Material Symbols, rozmiar optyczny 20):
  - `20/star` (pełna), `20/star_half`, `20/star_border` (pusta);
  - SVG w `design/icons/material-symbols/20/`.
- **Tokeny:**
  - `color/rating/fill` = `amber/500` (najbliższy dawnemu #FFA100);
  - `color/rating/empty` = `neutral/300`.
- **Komponent `Rating`** (strona Card, sekcja „Rating”):
  - `value=5 / 4.5 / 4`;
  - `size=sm` (16 px) / `md` (20 px);
  - `show-label` + `label` (np. „4,9 / 5,0 (ponad 280 opinii)”);
  - odstęp między gwiazdkami 2 px.
- **Podmiana ręcznych gwiazdek** (ramki z wektorem w #FFA100):
  - `Card / Review` → `Rating` sm (karty opinii przejmują zmianę z komponentu);
  - `Carousel / Reviews`, nagłówek w 4 slajdach → `Rating` md. Tekst „4.9 / 5.0 …” zostaje osobnym tekstem obok.
- **Usunięta strona „Oceny (Rating)”** (tylko dokumentacja Preline). Oceny występują wyłącznie w opiniach, więc komponent leży obok kart.
- Podgląd karty opinii po podmianie nie został sprawdzony: zrzut ekranu zwracał błąd serwera. Sam komponent `Rating` sprawdzony.

## Link — poprawki kolorów (04.11.2026)

| Błąd | Poprawka |
|---|---|
| `secondary`, `active`: ikony na tokenie menu `component/nav-link/default` | ikony mają ten sam token co tekst linku, we wszystkich 16 wariantach (sprawdzone na danych) |
| Ikona zmieniała się ze stanem: `chevron` w default / focus / disabled, `arrow_*_alt` w hover / active | wszędzie `24/chevron_left` / `24/chevron_right` (12 podmian) |
| `component/link/primary/active` → prymityw `magenta/800` | → nowa rola `color/text/link-active` = `magenta/700` |
| `component/link/secondary/default` → prymityw `neutral/950` (inny niż tekst strony) | → `color/text/primary` (`neutral/900`) |
| `secondary/active` = ten sam kolor co hover | → `color/text/link-active`, czyli wciśnięcie ciemniejsze niż hover |

Skala stanów linku: default `magenta/500` → hover `magenta/600` → active `magenta/700`. Secondary: tekst → hover `magenta/600` → active `magenta/700`.

Na stronie Linki dodany rząd „Przykłady z ikonami” (default / hover / active, primary i secondary). Podglądu nie udało się zrobić, bo zrzut ekranu zwracał błąd serwera.

Zostawione: `secondary-inverse` (ciemne tło) wskazuje wprost na `magenta/200`, `magenta/100` i `neutral/500`. To prymitywy bez roli tekstu na ciemne tło.

**Link secondary — ikony w kolorze teal (04.11.2026, prośba projektanta):**
- Nowe role ikon:
  - `color/icon/secondary` = `teal/600` (3,3:1 na białym);
  - `color/icon/secondary-hover` = `teal/700` (4,5:1);
  - `color/icon/secondary-inverse` = `teal/300` (na ciemnym tle).
- `variant=secondary`:
  - ikony default i focus → `secondary`, hover i active → `secondary-hover`;
  - na ciemnym tle → `secondary-inverse`;
  - disabled bez zmian (kolor tekstu wyłączonego);
  - tekst linku bez zmian.
- Teal marki (`teal/500`) ma na białym tylko 2,6:1, czyli za mało dla ikony (min. 3:1), dlatego `teal/600`.
- Podgląd nie sprawdzony (błąd zrzutu ekranu).

## Link List (04.11.2026)

Listy linków przygotowane przez użytkownika (domyślna i do stopki) leżały jako warianty w zestawie `List`: jedna dublowała nazwę `type=default, direction=vertical`, druga miała nazwę `footer` bez właściwości. Wydzielone do osobnego zestawu na stronie List, sekcja „Link List” (6250:38273).

- Zestaw `Link List` (6250:38274): `surface=light` (6248:62722, linki primary), `surface=dark` (6248:65899, linki secondary/dark, do stopki).
- Właściwości: `title` (tekst, domyślnie „Kursy”), `show-title`, `show-link-3` … `show-link-6`. Usunięte odziedziczone po List `show-item-*` i `show-dividers`.
- Odstępy: tytuł–linki i między linkami `gap/2` (8 px), wcześniej 4 px (`padding/1` / `gap/1`). Szerokość dopasowana do treści.
- Warstwy: `links`, `link-1` … `link-6`. Ikony linków bez zmian (decyzja: na razie zostają).
- Tło pod `surface=dark`: prostokąt `tło dla surface=dark` z `color/bg/inverse` (zamiast testowego szarego #8F8F8F).
- Usunięte śmieci ze strony: ukryte instancje `item-5`, `item-6` i testowy „Rectangle 1”.
- Zestaw `List` ma znów 8 poprawnych wariantów.
- Stopka (`surface=dark`) uzupełniona treścią kolumny „Kursy” z `app/lib/contact.ts` (`LINKS.footer.Kursy`): Grafika 3D, Web designer UI/UX, Grafika DTP, Grafik reklamy, Kursy krótkie. `show-link-6` domyślnie wyłączony (kolumna w kodzie ma 5 linków).
- Oba warianty mają domyślnie kolumnę „Kursy”. Pod zestawem dwa przykłady stopki z instancji (`Przykład: stopka, surface=light` 6252:39815 i `surface=dark` 6252:40128): kolumny Kursy (5), Rekrutacja (2: Jak się zapisać, Dofinansowanie kursów), O nas (4: O szkole, Prace absolwentów, Blog, Kontakt) — treść z `LINKS.footer`. Odstęp kolumn `gap/12`, padding `padding/8`, tło `color/bg/page` / `color/bg/inverse`.

### Link: tekst nie zmieniał koloru przy zmianie stanu (04.11.2026)

- Przyczyna 1: Link nie miał właściwości tekstowej. Wpisanie własnego tekstu w instancji nadpisuje `characters` razem ze stylem zakresu tekstu (`styledTextSegments`), więc kolor z chwili edycji zostaje na stałe i nie zmienia się przy przełączaniu `state`.
- Przyczyna 2: w `state=default, surface=dark` kolor warstwy tekstu (`teal/600`) różnił się od koloru zakresu (biały); podobnie w `focus, primary`. Ujednolicone: warstwa i zakres mają ten sam token (dark default → `component/link/secondary-inverse/default`).
- Naprawa: Link ma nową właściwość `label` (TEXT, domyślnie „Link”) podpiętą we wszystkich 15 wariantach. Linki w Link List i w przykładach stopki przeniesione z nadpisanego tekstu na `label` (teksty zachowane).
- Test: każdy link w obu wariantach Link List i w przykładach zmienia kolor tekstu: light `#B04090 → #96367B → #7C2D65 → #B04090 → #A3A3A3`, dark `#FAFAFA → #54BED6 → #7DCEE1 → #FAFAFA → #737373` (default → hover → active → focus → disabled).
- Uwaga: instancje Linku w innych miejscach pliku z ręcznie wpisanym tekstem mają ten sam problem, dopóki tekst nie zostanie przeniesiony do `label`.
- Migracja całego pliku na `label` (04.11.2026): sprawdzone wszystkie instancje Linku — Ekrany i sekcje (698), Listy (48), Link, Akordeon, Card. Właściwość `label` przejęła istniejące teksty automatycznie; zablokowany styl tekstu miało 5 linków w dwóch instancjach Link List na ekranach (Kadra, Blog, O szkole, Jak się zapisać, Formularz zapisu) — wyczyszczone. Po migracji 0 instancji z nadpisanym kolorem tekstu; test stanów na naprawionym linku: `#B04090 → #96367B → #7C2D65`. 18 instancji API zwraca bez strony (poza drzewem stron) — niezweryfikowane.

## Zadania 1–3 planu dokończenia (05.11.2026)

### 1. Link — kolory i nowy wariant tertiary
- `secondary` (jasne tło): tekst, ikona i podkreślenie `teal/800` (5,8:1 na #F5F5F5), hover/active `teal/900`.
- `secondary` / `surface=dark`: tekst i ikona białe we wszystkich stanach (`color/text/inverse`); stan pokazuje podkreślenie. Disabled `neutral/500`. Obwódka focus `color/ring-inverse` (biała).
- Nowy `variant=tertiary` (5 stanów, jasne tło): tekst `color/text/primary`, ikona i podkreślenie `color/icon/secondary` (teal/700) → hover `color/icon/secondary-hover` (teal/800) → active teal/900.
- Focus wszystkich jasnych wariantów: `color/ring` (magenta/500).
- Nowe tokeny: `component/link/tertiary/*`, `component/link/secondary-inverse/focus`.
- Przykład z ikonami: podmieniona instancja z zablokowanym kolorem („Livnk”).

### 2. Tokeny
- Statusy: `color/bg/{error,success,warning,info}` (odcień 50), `color/border/{…}` (600, teal/700 dla info — ≥ 3:1 dla pól formularzy), `color/border/{…}-subtle` (200, dekoracyjne). Tekst na tle statusu 5,9–6,4:1.
- Info = teal (marka): `color/text/info` → teal/800.
- `color/icon/secondary` → teal/700, `-hover` → teal/800 (wcześniej teal/600 = 2,99:1 na muted).
- Tokeny component → semantic tam, gdzie jest odpowiednik o tej samej roli (10 szt., m.in. `button/primary/bg/default` → `color/brand/primary`). Pozostałe stany hover/active zostają na prymitywach.
- Usunięte nieużywane: `String`, `_deprecated/body-s`, `_deprecated/body-large-5`. `prototype/*` i rozmiary `typography/h*` zostają.

### 3. Typografia bez Preline
- 45 stylów `text-*` przepiętych na lokalne `typography/*` (rodzina, rozmiar, interlinia, grubość, tracking). 0 odwołań do zdalnych zmiennych.
- Nowe zmienne: `typography/weight/light` (300), `typography/tracking/normal` (0).
- Nazwy ujednolicone: `2xl/…` → `text-2xl/…` (do 6xl).
- Nowe style ról: `heading/h1…h4` (48/36/30/24, Semi Bold), `body/lg|md|sm` (18/16/14), `label` (12 Medium), `caption` (12).

## Zadanie 4 planu: Przełącznik, Paginacja, Alerty, Akordeon (05.11.2026)

- **Link tertiary (poprawka):** tekst, ikona i podkreślenie mają ten sam kolor: default `color/text/primary` → hover/active/focus teal/800 → disabled `color/text/disabled`. Tokeny `tertiary/icon*` aliasują tokeny tekstu.
- **Switch** (strona „Przełącznik (Switch)”, zestaw 6269:38899): nowy komponent wg shadcn. `checked=false|true` × `state=default|hover|focus|disabled`; `label-start`, `label-end`, `show-label-start`, `show-label-end`. Tor 42×24: wył. shadcn `input`, wł. shadcn `primary`; hover neutral/500 / button primary hover; focus obwódka `color/ring` 2 px z odstępem 2 px; disabled 50% krycia. Aktywna etykieta `color/text/primary`, druga `color/text/muted`. 6 instancji w Cenniku podmienione (etykiety „Raty 0%” / „Jednorazowo za rok” zachowane). Stary komponent Preline usunięty.
- **Pagination** (zestaw `Pagination / Item` 6269:41706, `Pagination / Ellipsis`, `Pagination`): numer strony 48×48 jak Button Icon; `state=default|hover|current|focus|disabled`, właściwość `label`; current = `color/brand/primary` + `color/text/on-brand`; poprzednia/następna = Button Icon ghost z chevronami. Stare ramki Preline (Pagination, Pagination Examples) usunięte — nie były używane poza stroną.
- **Alert** (zestaw 6269:42930): `variant=default|info|success|warning|error`; `title`, `description`, `show-title`, `show-description`, `show-icon`. Tło `color/bg/<status>`, ramka `color/border/<status>-subtle`, ikona i tytuł `color/text/<status>`, opis `color/text/primary`, padding `padding/4`, promień `radius/lg`. Ikony: info, check_circle oraz nowe `24/warning` i `24/error` (Material Symbols, pliki w `design/icons/material-symbols/24/`). Ikona zależy od wariantu (bez INSTANCE_SWAP — właściwość podmiany była wspólna dla wszystkich wariantów). Stary Alert Preline usunięty (0 instancji poza stroną).
- **Accordion / Item:** oś `state=Default|Active` zamieniona na `open=false|true` + `state=default|hover|focus` (6 wariantów). Hover: podkreślenie tytułu. Focus: obwódka `color/ring` 2 px wokół nagłówka. Nowa właściwość `title` (TEXT) — istniejące tytuły zachowane.

## Zadanie 5 planu: formularze bez Preline (05.11.2026)

Zakres wg kodu (`app/components/ui`: input, textarea, select, checkbox, field, label) + Radio; nieużywane strony Preline usunięte.

- **Tokeny `component/input/*`:** `border` (shadcn `input`), `border-hover` (neutral/500), `border-focus` (`color/ring`), `border-invalid` (`color/border/error`), `bg`, `bg-disabled`, `text`, `placeholder`, `text-disabled`, `control-checked` (shadcn `primary`).
- **Input** (5979:45920, przebudowa w miejscu — 76 instancji na ekranach zachowanych): oś `property-1` → `state=default|hover|focus|invalid|disabled` („nie wiem” → focus, „error” → invalid). Focus: ramka ring + poświata 3 px ring/50; invalid: ramka error + poświata error/20. Nowa właściwość `placeholder`.
- **Textarea** (6274:38878): stany jak Input, 120 px.
- **Field** (5981:45989, dawny drugi „Input”): `control=input|textarea`, etykieta `text-sm/medium`, `description` / `show-description`, `error` / `show-error`; kontrolka jako wyeksponowana instancja (stan wybierany z poziomu Field).
- **Checkbox** (6274:40240) i **Radio** (6274:41354): `checked=false|true` × `state=default|hover|focus|invalid|disabled`, 20×20, `label`, `show-label`, `description`, `show-description`. Stare zestawy Preline (64 i 56 wariantów) usunięte.
- **Select** (6274:42782): przycisk 44 px, `state=default|hover|focus|open|invalid|disabled`, `value`; **Select / Item** (default, highlighted, selected z ikoną check, disabled); **Select / Content** (lista z cieniem). Strona przemianowana na „Lista wyboru (Select)”.
- **Usunięte strony** (0 instancji poza nimi): Grupa pól (Input Group), Pole pliku (File Input), drugi Przełącznik (Switch, Preline), Pole liczbowe (Input Number), Menu rozwijane (Dropdown).
- Kontrola: 0 zdalnych zmiennych na stronie Input; instancja pola na ekranie („Imię i nazwisko”) bez zmian treści.

## Checkbox / Icon i zadanie 6 (część 1) (05.11.2026)

- **Checkbox / Icon** (6278:38940): `type=check|indeterminate` (check_small 20 px, nowy `check_indeterminate_small` z Material Symbols), kolor `color/text/on-brand`. Checkbox używa go w polu zaznaczenia; dodane warianty `checked=indeterminate` (5 stanów) — razem 15 wariantów.
- **Gołe kolory w sekcjach → tokeny** (strona Ekrany i sekcje, komponenty sekcji):
  - teksty `#000000` / `#111B29` w Section / Pricing, Hero, Hero – obraz, Text + accordion, Header / Mega menu → `color/text/primary`;
  - wektory dekoracyjne w CTA final: `#B04090` → `color/brand/primary`, `#00B7CC` → `color/brand/secondary`;
  - tło zakładek `#E5E5E5` (30%) w Tabbed panel, Gallery, List kursów, lista nauczycieli → `color/neutral/200` (krycie zachowane);
  - czarne obrysy w Mega menu → `color/border/strong`.
  Pozostałe „gołe” kolory to tylko domyślna fioletowa ramka zestawów komponentów Figmy (#9747FF).
- **Stopka:** kolumny linków już korzystają z `Link List` (3 instancje) — bez zmian.
- **Do zrobienia:** 226 ręcznych ramek `feature-item` (112 na ekranach, reszta w sekcjach Media split, Pricing, Tabbed panel, Hero, Blog list, lista nauczycieli) — zamiana na `List / Item`.

## Zadanie 6 (część 2): feature-item → List / Item (05.11.2026)

Ręczne ramki `feature-item` (ikona ✓ + tekst) zastąpione instancjami `List / Item` (`type=check`, `show-divider=false`) w komponentach źródłowych; teksty nadpisane w instancjach przeniesione do właściwości `label`, ukrycia zachowane.

| Źródło | Ramki | Kopie w instancjach | Przeniesione teksty |
|---|---|---|---|
| Blog list / Article row | 4 | – | – |
| Section / Media split | 26 | 76 | 47 |
| Section / Hero | 6 | 30 | 0 |
| Section / Pricing | 18 | 30 | 6 |
| Section / Tabbed panel | 24 | 12 | 6 |
| Card / Teacher (strona Card) | 2 | 84 | 0 |
| Accordion / Item (strona Akordeon) | 15 | 775 | 162 |
| Ekran „Dla firm” (bezpośrednio) | 5 | – | – |

- Tabbed panel (ciemny gradient): instancje List / Item w trybie shadcn **Dark**.
- `List / Item` `type=check`: znacznik ✓ przepięty z `color/icon/primary` na shadcn `foreground`, żeby działał w trybie Dark.
- Zostało 8 kopii z węzłów 5242:81002…81011, których komponent źródłowy nie istnieje w pliku (prawdopodobnie odpięte) — do ręcznej decyzji.

## Focus ring = teal marki (05.11.2026)

- `color/ring` → teal/700 (4,45:1 na bieli, 4,08:1 na #F5F5F5), `color/ring-inverse` → teal/200 (≥ 3,5:1 na każdym ciemnym tle, także #B04090). shadcn `ring`: Light teal/700, Dark teal/200.
- Poświaty focus/open zapisane jako efekty (Switch, Input, Textarea, Radio, Checkbox, Select — 11 węzłów) przekolorowane z magenty na teal/700.
- 16 obrysów podpiętych pod tokeny ring/focus odświeżonych (Link, Pagination, Accordion, Anchor Nav, Button, Tabs…).
- Kod: `--ring` w `globals.css` do zmiany w zadaniu 8.

## Zadanie 8 (część 1): tokeny Figma → kod (05.11.2026)

- `app/app/globals.css`: `:root` i `.dark` zsynchronizowane z kolekcją Figma **shadcn** (Light/Dark) — m.in. `--ring` #008493 / #A1DDEC (teal), `--primary` #B04090 / #C55EA7, `--input` #868686, `--destructive` #AE2222 / #DF5757, `--border`, `--muted-foreground`, `--accent`.
- `--cat-*` zaktualizowane do `color/category/*` (3D, DTP, Web, Marketing — bg i fg).
- Kontrola: `npm run build` przechodzi; w przeglądarce `getComputedStyle` zwraca nowe wartości, strona główna renderuje się poprawnie.
- Niezsynchronizowane świadomie: wysokość i promień pól formularzy (Figma 44 px / 16 px, kod shadcn `h-8` / `rounded-lg`) — do decyzji.
- Code Connect — nie wykonano (następny krok).
- **Rozmiar pól = kod (decyzja 05.11):** Input i Select 32 px (`h-8`), Textarea min. 64 px (`min-h-16`), padding poziomy 10 px (`px-2.5`), promień `radius/lg` (8 px; w kodzie `rounded-lg` = `--radius` 10 px — różnica 2 px do ujednolicenia przy skali promieni). Select / Item 32 px, promień 6. Field z textarea zostawia wysokość 120 px w instancji (dłuższe wiadomości). 76 pól na ekranach zmniejszyło się automatycznie.

## Zadanie 8 (część 2): powiązanie Figma ↔ kod (05.11.2026)

- **Code Connect niedostępne:** Figma zwraca „Code connections can only be made in libraries that are in Organization or Enterprise plans”. Wymaga zmiany planu.
- **Zamiast tego:** w opisie 17 komponentów dopisana linia `Kod: app/components/ui/<plik> — <JSX>` (widoczna w panelu Figmy i w Dev Mode, czytana przez agentów MCP):

| Figma | Kod |
|---|---|
| button, Button Icon | `button.tsx` — `<Button variant size>` / `size="icon"` |
| Badge | `badge.tsx` |
| Accordion, Accordion / Item | `accordion.tsx` |
| Separator | `separator.tsx` |
| Input, Textarea, Select, Select / Item, Checkbox | `input.tsx`, `textarea.tsx`, `select.tsx`, `checkbox.tsx` |
| Field | `field.tsx` + `label.tsx` |
| Carousel / Reviews, Carousel / Lightbox | `carousel.tsx` |
| Card / Feature, Card / Course, Card / Review | `card.tsx` (+ `avatar.tsx`) |

- Brak w kodzie (do zbudowania przy wdrożeniu): Switch, Radio, Alert, Pagination, Link (dziś klasy w `page.tsx`), Tabs, Link List.

## Ikony 20 px jako komponenty (05.11.2026)

- Grupy przygotowane przez użytkownika w sekcji „20px” zamienione na komponenty `20/<nazwa>`: calendar_month, alarm, location_on, keyboard_arrow_down, keyboard_arrow_up, chevron_right, check, paid, close_small (wektor wyśrodkowany w 20×20, kolor jak w ikonach 24 px).
- Wszystkie ikony 24 px wyświetlane w 12–20 px podmienione na wersje 20 px: check 2404, calendar_month / alarm / location_on po 285, keyboard_arrow_down 129, chevron_right 26, keyboard_arrow_up 4. Usunięty wcześniej `20/check_small` → `20/check`.
- Po podmianie przywrócone kolory znacznika: Checkbox / Icon (`color/text/on-brand`), List / Item check (`foreground`), soft (`primary`), solid (`primary-foreground`), Select / Item (`color/text/brand`); nadpisania ikon w instancjach wyczyszczone (≈3500 instancji odświeżonych), żeby dziedziczyły kolor i tryb Dark.
- Brak wersji 20 px: `home` (Breadcrumb, Nav Link) — nadal pomniejszona 24 px.

## Button Icon = Button (05.11.2026)

Porównanie 30 wariantów Button Icon z Button (te same `variant`/`state`/`surface`): wymiary, promień 24, tła i obrysy były zgodne. Poprawione różnice:
- ikona miała zawsze `color/icon/primary` (czarna także na magencie) → kolor ikony = kolor tekstu odpowiadającego wariantu Button (np. primary biała, secondary hover/active `color/text/on-brand`, disabled tokeny disabled);
- cienie i focus skopiowane z Button (focus: poświata ring teal + odstęp);
- `ghost`: ikona `color/text/primary` / `color/text/inverse`, hover `color/bg/muted`, active `color/neutral/200` (jasne tło), focus jak pozostałe (poświata zamiast obrysu);
- właściwość `Icon` → `icon`.
- **Button `variant=ghost`** (10 wariantów, jasne i ciemne tło) — style jak Button Icon ghost: tekst i ikony `color/text/primary` / `color/text/inverse`, hover `color/bg/muted` (ciemne: biel 15%), active `color/neutral/200` (ciemne: biel 10%), focus poświata ring teal. Siatka zestawu rozszerzona do 6 rzędów (primary, secondary, ghost × light, dark). W stanie focus bez tła dodane prawie przezroczyste wypełnienie (0,1%), żeby poświata się renderowała — także w Button Icon ghost.

## Card / Body — jeden zestaw kart (05.11.2026)

- Zestaw `Card / Body` (6308:40701): osie `type` = course | gallery | teacher | feature | step | highlight | review, `state` = default | hover; właściwości TEXT: `title`, `subtitle`, `description`, `meta`, `value`, `label`, `role`, `initials`. Wysokość kart HUG.
- Przepięto 535 instancji najwyższego poziomu (Course 266, Gallery 84, Step 63, Teacher 30, Review 24, Highlight 18) i 70 zagnieżdżonych podmian (Feature 36, new 4, Step 30); własne teksty zachowane, domyślne teksty starych kart Step i Review przywrócone.
- Usunięte: `Card / Course`, `Card / Gallery`, `Card / Teacher`, `Card / Feature`, `Card / new`, `Card / Step`, `Card / Highlight`, `Card` (Review).
- Do zrobienia: styl `feature / hover` (obecnie = default), stany hover/open galerii (stara karta miała je, ale nie były używane).

## Karty = ramka + Card / Body (05.11.2026, korekta)

- Układ docelowy (decyzja użytkownika): osobne komponenty kart z zagnieżdżonym, wystawionym `Card / Body` — `Card / Course`, `Card / Gallery`, `Card / Feature` (state: default | hover), `Card / Review` (state), `Card / Teacher`, `Card / Step`, `Card / Highlight`. Ramka: bez tła i paddingu, stała szerokość, body FILL.
- `Card / Body` odzyskał właściwości TEXT (zniknęły przy przywracaniu wersji).
- Ekrany przepięte z `Card / Body` na karty: 485 instancji najwyższego poziomu + zagnieżdżone; teksty, widoczność i podmiany ikon zachowane (0 strat w weryfikacji). Bezpośrednich instancji `Card / Body` poza kartami: 0.
- Poprzedni wpis (usunięcie starych kart) cofnięty przez użytkownika z historii wersji.

## Badge white — tokeny (06.11.2026)

- Nowe: `component/badge/white/{accent, on-accent, bg, fg, border}` → white, neutral/900, neutral/200, white, white (aliasy, scope i code syntax jak w `neutral`).
- Default/secondary: tekst `on-accent` (17,9 / 14,2:1). Outline/ghost: tekst `fg` (biel) — tylko na ciemnym tle; na teal/700 4,45:1 (poniżej AA), na #B04090 5,3:1.

## Badge — rozmiary (06.11.2026)

- Nowa oś `size=sm | default` (66 wariantów). Typografia na skali Tailwinda (`text-xs/medium` 12/16).
- `sm`: 20 px, px-2 py-0.5 (`padding/2`, `size/0-5`), gap 1 — jak `badge.tsx` (shadcn). `default`: 24 px, px-2 py-1 (`padding/1`) — Tailwind Plus.
- 199 istniejących instancji → `size=sm` (wcześniej 36 px, text-sm regular). Kolory i tokeny bez zmian.
- Kod: dopisać `size` w `badgeVariants` (`sm`: obecne klasy, `default`: `py-1 h-6`).

## Cienie i siatki — bez Preline (06.11.2026)

- Style `shadow/2xs … shadow/2xl` = skala Tailwind v4 (shadcn), dwuwarstwowe jak w CSS; zmienne Primitive `shadow/{offset-y,blur,spread}/<rozmiar>` + `-2` dla drugiej warstwy. Nowy `shadow/2xs`; nazwy stylów małymi literami.
- 44 węzły z cieniem podpiętym wprost pod zmienne → style. Button, Button Icon, Paginacja → `shadow/xs` (jak shadcn); karty, zakładki, akordeon → `sm`; panele → `md`; menu/nakładki → `lg`.
- Strona Cienie: nowa plansza „Cienie (Shadow)”; dokumentacja Preline ukryta jako `_archiwum / Preline shadows` (nieusunięta). Strona „Inne” nadal ma 130 stylów Preline (archiwum).
- Siatki wg Tailwinda: mobile < md (768), `grid/tablet-768` md 768–1023 (było tablet-1024, próg 1199), desktop ≥ lg (1024; było 1200).

## Semantic: magenta + neutral + statusy (10.11.2026, A-Design-system)

- Teal zostaje wyłącznie w focus: `color/ring`, `color/ring-inverse`, shadcn `ring`, `component/*/focus`, `component/input/border-focus`.
- Przepięte (19): `brand/secondary` → neutral/900; info (`text`, `bg`, `border`, `border-subtle`) → neutral/700, 100, 500, 300; `badge/info` → neutral/100, 800, 800, white; link secondary → neutral/700, hover/active magenta/600; link tertiary hover/active + ikony → magenta/600; `icon/secondary` → neutral/700, hover magenta/600, inverse neutral/300.
- `color/brand/tertiary` (olive) bez zmian — nieużywany, do porządków.
- Nadpisania koloru w instancjach ikon (14) przepięte ze zdalnych na lokalne tokeny.
- Do zrobienia: `globals.css` (info, link secondary) i PS-Lo-Fi po przepięciu biblioteki.

## A-Design-system — porządki przed zamknięciem (10.11.2026)

- Decyzja A: biblioteka = komponenty. Sekcje → PS-Lo-Fi (tam są ich oryginały na stronie „Deskotop”). Strona sekcji w bibliotece zarchiwizowana jako `_archiwum (Sekcje → PS-Lo-Fi)`, komponenty z prefiksem `_` (poza publikacją, nic nie usunięte). `Section / Contact` (zbudowany wyłącznie z komponentów systemu) przeniesiony na nową stronę „Wzorce (Patterns)”.
- Nazwy właściwości: Tabs `direction=Default` → `horizontal`; Body / Course `show email` → `show-email`; Textarea `show button` → `show-button`; Gallery / Grid `image=One…image8` → `1…8`; Carousel `Property 1` → `slide=1|2|3`; Numbers — usunięta oś `Property=Defloult`.
- Opisy 162 ikon (nazwa Material Symbol, rozmiar, użycie, kod).
- Usunięte palety Primitive `orange` i `yellow` (22 zmienne, 0 użyć).

## Spis treści biblioteki i strona Sections w PS-Lo-Fi (10.11.2026)

- A-Design-system: strony po angielsku w działach — 📘 Cover, 📖 Getting started, FOUNDATIONS (Colors, Typography, Spacing & Radius, Shadows, Grids, Icons), COMPONENTS (Accordion … Tabs), FORMS (Input & Textarea, Checkbox & Radio, Select, Switch), NAVIGATION (Anchor nav, Pagination), PATTERNS (Patterns), ARCHIVE (_archive). Nowe strony Cover, Getting started, Colors, Typography, Spacing & Radius, Grids — puste, do wypełnienia w Etapie 6.
- PS-Lo-Fi: 30 komponentów sekcji przeniesionych z „Deskotop” na nową stronę „Sections”, w 14 grupach w kolejności strony WWW (Header → Footer). Instancje na ekranach zachowane.
