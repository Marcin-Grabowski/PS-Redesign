# Design system — zmienne, kolory, typografia

Type: living
Status: in review

Projekt: PS-Lo-Fi
Notes: częściowo wdrożone w Figmie (2026-11-16): zaokrąglenia, odstępy i zmienne. Szczegóły w rozdz. 14. Reszta planu pozostaje dokumentacją.
Relacja do [wersji 4](../archive/2026-11-16-body-colors-v4.md): wersja 5 przyjmuje jej założenia (białe tło, jedna szarość, jeden styl gradientu) i dodaje to, czego tam brakowało: strukturę kolekcji, regułę dla kart i innych elementów, typografię oraz pomiar obecnego stanu.

Pomiar: 11 ekranów hi-fi (sekcja „Makeita hi-fi”), 6908 widocznych warstw.

## Zmiany po Twoich decyzjach

| Decyzja | Ustalenie | Co zmieniłem w planie |
|---|---|---|
| Karty | Szare tło, bez ramki i cienia | Bez zmian, reguła z rozdz. 5 obowiązuje |
| Gradient | Ciemne sekcje z istniejącym gradientem zostają | Wycofałem „jedną sekcję na stronę”. Doszła reguła kart na gradiencie i lista sekcji (rozdz. 5) |
| Tryb ciemny | Nie projektujemy | Bez zmian |
| `shadcn` | Nie będzie eksportowana do kodu | Kolekcja do usunięcia po przepięciu (rozdz. 3 i 8) |
| Karta na gradiencie | Półprzezroczysta biała 15%, biały tekst | Reguła z rozdz. 5 obowiązuje |
| Kolory | Tylko Twoja paleta. Kolory z `shadcn` mają być Twoimi | Każde użycie `shadcn` przechodzi na `Semantic`, surowy #868686 znika (rozdz. 3, 5, 8) |
| Zewnętrzna biblioteka i `shadcn` | Zewnętrzne zmienne przechodzą na lokalne, `shadcn` jest zastąpiona | Potwierdzone. Rozdz. 12 |
| Gwiazdki oceny | Złote, kontrast co najmniej 4:1 | amber/600 (rozdz. 12) |
| Header | Na czas projektu ignoruje auto layout | Nie ruszam tego. Wysokość headera jest wliczona w górny padding hero (rozdz. 11) |

**Odpowiedź na pytanie „z których kart zniknie gradient”:** z żadnej. Gradient nie leży na kartach, tylko na sekcjach (lista w rozdz. 5). Zmienia się wygląd kart leżących na gradiencie: 32 białe karty dostają to samo półprzezroczyste tło, które mają już karty w sekcji Dofinansowanie i pozycje akordeonu.

---

## 1. Rekomendacja w skrócie

1. **Jedno źródło prawdy:** projektant podpina wyłącznie zmienne z kolekcji `Semantic`. `Primitive` znika z selektorów, a kolekcje `shadcn` i `Buttons` oraz zewnętrzna biblioteka wypadają. Zostają dwie kolekcje.
2. **Trzy tła sekcji:** `bg/body` (biały), `bg/alternate` (#F5F5F5), `bg/gradient` (istniejący ciemny gradient, w wybranych sekcjach).
3. **Karty bez ramki i bez cienia:** na jasnej sekcji karta ma tło przeciwne do sekcji, na gradiencie półprzezroczyste białe. Cień pojawia się tylko po najechaniu.
4. **Cztery kolory tekstu:** primary, secondary, brand, inverse.
5. **Typografia:** 13 stylów zamiast 30, jeden H1 na stronę, zero tekstów bez stylu.
6. **Odstępy sekcji:** 4 wzory paddingu zamiast 10, sterowane 7 zmiennymi z wartościami Desktop i Mobile.
7. **Kolory są rozstrzygnięte do końca:** pełna lista 107 zmiennych, mapowanie każdej zmiennej `shadcn` i wszystkie kontrasty są w rozdz. 12.
8. **Co jeszcze poprawić poza kolorami, typografią i odstępami:** 18 punktów w rozdz. 13.

---

## 2. Stan obecny

### Kolekcje

| Kolekcja | Zmienne | Tryby | Problem |
|---|---:|---|---|
| Primitive | 337 | px | Podpinana bezpośrednio do warstw (369 razy) |
| Semantic | 221 | Desktop / Mobile | Właściwa warstwa, ale omijana |
| shadcn | 18 | Light / Dark | Drugi, równoległy zestaw ról (109 użyć). Zawiera surowy kolor #868686 |
| Buttons | 2 | Value | Osobna kolekcja dla 2 surowych wartości |
| Biblioteka zewnętrzna | — | — | Zmienne o tych samych nazwach co lokalne (205 użyć) |

### Skąd pochodzą kolory na ekranach

| Źródło | Użycia | Udział |
|---|---:|---:|
| Semantic (poprawnie) | 2108 | 76% |
| Primitive bezpośrednio | 369 | 13% |
| Biblioteka zewnętrzna | 205 | 7% |
| shadcn | 109 | 4% |

Co czwarty kolor omija warstwę semantyczną. Zmiana wartości `color/text/primary` nie zmieni więc 149 tekstów podpiętych pod zewnętrzną kopię albo `shadcn/foreground`.

### Gdzie leży bałagan

| Problem | Liczba | Główne miejsca |
|---|---:|---|
| `color/base/white` jako tło | 151 | Card, HEADER, Accordion / Item, Card / Course |
| `color/magenta/*` bezpośrednio | 165 | button, Section / CTA final |
| Zmienne z zewnętrznej biblioteki | 205 | Input, Body / Step, Card, Art-icon, button, Badge |
| `shadcn/foreground`, `shadcn/primary` | 107 | List / Item, Section / School intro, ikona 20/check |
| Ramka kart: surowy kolor #E8D4E2 40% | 83 | Card, Card / Course, Card / Teacher |
| Cienie | 215 | Accordion / Item, Card, button |
| Dwa odcienie czerni tekstu | — | `text/primary` = #171717, akordeon, nawigacja i ikony = #0A0A0A |
| `text/muted` (tekst drugorzędny) | 3 | Opisy mają ten sam kolor co nagłówki |
| Karty na gradiencie w dwóch wyglądach | 32 białe, 21 półprzezroczystych | Social proof, Text + accordion, Funding overview |

---

## 3. Struktura zmiennych

| Kolekcja | Rola | Kto podpina | Zmiana |
|---|---|---|---|
| `Primitive` | Surowe wartości | Nikt. Tylko aliasy z `Semantic` | Wyłączyć widoczność w selektorach (puste scopes) |
| `Semantic` | Role: `color/*`, `component/*`, `typography/*`, `size/*` | Projektant | Uporządkować grupy (rozdz. 4–6) |
| `shadcn` | — | — | Przepiąć 109 użyć i 2 aliasy na `Semantic`, potem usunąć kolekcję (18 zmiennych, razem z wartościami Dark) |
| `Buttons` | — | — | 2 zmienne przenieść do `Semantic`, pustą kolekcję usunąć po akceptacji |
| Biblioteka zewnętrzna | — | — | Przepiąć na lokalne zmienne o tych samych nazwach |

**Dlaczego nie rozdzielam kolorów i typografii na osobne kolekcje:** Figma nie pozwala przenieść zmiennej między kolekcjami. Trzeba by ją utworzyć od nowa (nowe ID) i ponownie podpiąć każdą warstwę. Porządek w grupach daje ten sam efekt bez tego ryzyka.

**Nazewnictwo zmiennych:** małe litery i myślniki, `grupa/rola/nazwa`, stany `default / hover / active / disabled`. Zmienne trafiają do kodu, więc nie stosuję tu zapisu „Title case” z właściwości komponentów.

---

## 4. Kolory

### Tła

| Zmienna | Wartość | Zastosowanie | Powstaje z |
|---|---|---|---|
| `color/bg/body` | white #FFFFFF | Strona, sekcja domyślna, header, mega menu, pola formularzy | `color/bg/page` (zmiana nazwy, to samo ID) |
| `color/bg/alternate` | neutral/100 #F5F5F5 | Sekcja naprzemienna, karta na białym tle, wyłączone pole | `color/bg/muted` (zmiana nazwy, to samo ID) |
| `bg/gradient` (styl) | magenta 700 / 900 / 950 | Ciemne sekcje wyróżnione | Istniejący styl `gradient` (zmiana nazwy) |
| `color/bg/on-gradient` | white 15% | Karta i pozycja akordeonu na gradiencie | Nowa. Zastępuje `white-alpha/15` podpinane wprost i surowy #FFFFFF 15% |
| `color/bg/on-gradient-hover` | white 25% | Najechanie na klikalny element na gradiencie | Nowa. Zastępuje `white-alpha/25` podpinane wprost |

Stopy gradientu dostają trzy zmienne `color/gradient/start | middle | end`, tak jak w wersji 4. Geometria gradientu (radialny, 0% / 25% / 75%) zostaje.

### Tekst

| Zmienna | Wartość | Zastosowanie | Zmiana |
|---|---|---|---|
| `color/text/primary` | neutral/950 #0A0A0A | Nagłówki, tekst główny | Wartość z 900 na 950. Jedna czerń w całym projekcie |
| `color/text/secondary` | neutral/700 #404040 | Opisy pod nagłówkami, opisy w kartach, metadane, placeholder | Zmiana nazwy z `text/muted` |
| `color/text/brand` | magenta/500 #B04090 | Nadtytuł sekcji, krótkie akcenty. Nie do akapitów | Bez zmian |
| `color/text/inverse` | white #FFFFFF | Tekst na gradiencie | Wartość z #FAFAFA na white |

Różnica wobec wersji 4: zamiast `text/secondary/neutral` i `text/secondary/brand` proponuję `text/secondary` i `text/brand`. `text/brand` już istnieje (31 użyć), a nazwy są o poziom krótsze.

Tokeny stanów (error, success, warning, info), kategorii kursów i badge'y zostają bez zmian. Zmienne przycisków, linków i pól formularza opisuje rozdz. 5. `text/on-brand` jest wycofana, jej miejsce zajmuje `text/inverse` (rozdz. 12).

### Obramowania

| Zmienna | Teraz | Docelowo | Zastosowanie |
|---|---|---|---|
| `color/border/default` | neutral/600, 60% | neutral/200 #E5E5E5 | Separator, linia pod headerem (dekoracja) |
| `color/border/strong` | neutral/950, 60% | Wycofana | Krawędź pól opisuje `component/input/border` |
| `color/border/subtle` | neutral/500, 60% | Alias `border/default`, wycofana | — |

`component/input/border` wskazuje dziś na `shadcn/input` z surowym #868686 spoza palety. Po zmianie wskazuje na neutral/500 #737373 (rozdz. 5, „Zmienne pól formularza”).

### Cienie

| Styl | Zastosowanie |
|---|---|
| `shadow/md` | Karta klikalna po najechaniu |
| `shadow/lg` | Elementy pływające: mega menu, lista rozwijana |
| Pozostałe 5 | Zostają w pliku, nieużywane |

---

## 5. Karty i inne elementy

### Reguła kart

**Bez ramki, bez cienia. Tło karty wynika z tła sekcji.**

| Sekcja | Tło karty | Tekst w karcie | Ramka | Cień |
|---|---|---|---|---|
| `bg/body` (biała) | `bg/alternate` | `text/primary`, `text/secondary` | brak | brak |
| `bg/alternate` (szara) | `bg/body` | `text/primary`, `text/secondary` | brak | brak |
| `bg/gradient` (ciemna) | `bg/on-gradient` | `text/inverse` | brak | brak |

- **Stany na jasnym tle:** hover = `shadow/md`, bez zmiany koloru. Focus = `color/ring` 2 px z odstępem 2 px.
- **Stany na gradiencie:** hover = `bg/on-gradient-hover` (cień jest na ciemnym tle niewidoczny). Focus = `color/ring-inverse`.
- **Komponent:** `Card` dostaje właściwość `Background = Grey | White | On gradient`.
- **Stałe:** zaokrąglenie 16, padding 24 (dziś Card / Teacher i Card „Highlight” mają 16).
- **Dostępność:** krawędź jasnej karty ma kontrast 1,09:1 i nie jest widoczna dla każdego. Dlatego karta klikalna musi mieć widoczny tekst linku („Zobacz program”) i pierścień focus.

### Gradient

**Gradient zostaje we wszystkich sekcjach, w których jest dziś.** Żadna sekcja go nie traci. Jeden styl `bg/gradient`, ta sama geometria.

Gdzie jest gradient (27 użyć na 11 ekranach):

| Sekcja | Ekrany | Karty na gradiencie dziś | Po zmianie |
|---|---:|---|---|
| Social proof, typ „Highlights on dark” (pasek pod hero) | 6 | 24 białe karty | Tło `bg/on-gradient`, tekst `text/inverse` |
| Text + accordion, motyw Dark | 4 | 8 białych kart + 13 pozycji akordeonu (białe 15%) | Wszystko na `bg/on-gradient` |
| Funding overview | 2 | 8 kart, surowy biały 15% | Podpięcie pod `bg/on-gradient`, wygląd bez zmian |
| CTA final, typ Dark (box) | 8 | Brak kart | Bez zmian |
| CTA final, typ Business banner | 6 | Brak kart | Bez zmian |
| Ramka „Section / Funding” na O szkole (Galeria projektów) | 1 | Brak kart | Bez zmian wyglądu. To luźna ramka, nie komponent |

Co się faktycznie zmienia w wyglądzie:
- **32 białe karty na gradiencie** (pasek pod hero i dwie małe karty w Text + accordion) stają się półprzezroczyste z białym tekstem. Dziś sekcja Text + accordion miesza oba typy kart obok siebie.
- **Reszta** zmienia tylko źródło koloru (zmienna zamiast surowej wartości).

Zasady na gradiencie:
- **Tekst:** wyłącznie `text/inverse`. Hierarchię buduje rozmiar i waga.
- **Przyciski:** tylko wersje inverse. Magentowy przycisk ma tam kontrast 1,65–3,28:1 względem tła.
- **Dekoracja `decoration-top`:** dziś `color/magenta/500` wprost, docelowo `color/brand/primary`.

Liczba sekcji z gradientem na ekranie: Home 4, O szkole 4, Lista kursów krótkich 3, Kurs krótki 3, Jak się zapisać 3, Dofinansowanie 3, Oferta dla firm 2, Kurs roczny 2, Kadra 1, Kontakt 1, Galeria 1.

Uwaga do rozważenia, poza zakresem tego planu: na 5 ekranach (Home, Lista kursów krótkich, Jak się zapisać, Dofinansowanie, O szkole) CTA Dark i Business banner stoją bezpośrednio po sobie, czyli dwa ciemne bloki jeden pod drugim.

### Pozostałe elementy

| Element | Tło | Ramka | Cień |
|---|---|---|---|
| Header | `bg/body` | Linia dolna `border/default` | brak |
| Mega menu, lista rozwijana | `bg/body` | brak | `shadow/lg` |
| Input, Textarea, Select | `bg/body` | `component/input/border` 1 px | brak |
| Accordion / Item | Jak karta | brak | brak (dziś `shadow/md` 36 razy) |
| Przycisk | Tokeny przycisku | Tokeny przycisku | brak (dziś `shadow/sm` 24 razy) |
| Zdjęcie | — | brak | brak, zaokrąglenie 16 |
| Kafelek ikony, badge, kategorie | Istniejące tokeny | — | brak |
| Separator | — | `border/default` 1 px | — |

### Zmienne przycisków

Komponent `button` ma 30 wariantów (primary / secondary / ghost, jasne i ciemne tło, 5 stanów). Dziś 28 z nich bierze kolory wprost z `Primitive`, a 2 z kolekcji `Buttons`. Istniejące 23 zmienne `component/button/*` mają inne wartości niż komponent i nie są przez niego używane.

Docelowo 25 zmiennych o jednym schemacie nazwy: `component/button/<typ>/<część>/<stan>`. Wartości pochodzą z obecnego komponentu, więc wygląd się nie zmienia (jeden wyjątek pod tabelą).

**Na jasnym tle**

| Zmienna | Wartość | Źródło |
|---|---|---|
| `primary/bg/default` | magenta/500 (`color/brand/primary`) | Istnieje |
| `primary/bg/hover` | magenta/600 | Istnieje, wartość z 700 na 600 |
| `primary/bg/active` | magenta/700 | Istnieje, wartość z 800 na 700 |
| `primary/text/default` | white (`color/text/inverse`) | Istnieje |
| `secondary/border/default` | magenta/500 | Nowa |
| `secondary/text/default` | magenta/500 | Istnieje jako `secondary/default`, zmiana nazwy |
| `secondary/text/hover` | white | Nowa. Tekst w stanie hover i active |
| `secondary/bg/hover` | magenta/500 | Istnieje jako `secondary/hover`, zmiana nazwy |
| `secondary/bg/active` | magenta/700 | Istnieje jako `secondary/active`, wartość z 600 na 700 |
| `ghost/text/default` | magenta/500 | Nowa |
| `ghost/text/active` | magenta/700 | Nowa |
| `ghost/bg/hover` | magenta/50 | Nowa |
| `ghost/bg/active` | magenta/100 | Nowa |

**Na gradiencie (inverse)**

| Zmienna | Wartość | Źródło |
|---|---|---|
| `primary-inverse/bg/default` | magenta/50 | Istnieje, wartość z white |
| `primary-inverse/bg/hover` | white | Istnieje, wartość z neutral/100 |
| `primary-inverse/bg/active` | magenta/100 | Istnieje, wartość z neutral/200 |
| `primary-inverse/text/default` | magenta/900 | Istnieje, wartość z neutral/900 |
| `secondary-inverse/border/default` | magenta/100 | Istnieje, wartość z white |
| `secondary-inverse/text/default` | magenta/100 | Istnieje, wartość z neutral/50 |
| `secondary-inverse/text/hover` | magenta/900 | Nowa. Tekst w stanie hover i active |
| `secondary-inverse/bg/hover` | magenta/50 | Istnieje, wartość z white 15% |
| `secondary-inverse/bg/active` | magenta/100 | Istnieje, wartość z white 10% |
| `ghost-inverse/text/default` | magenta/100 | Nowa |
| `ghost-inverse/bg/hover` | magenta/100, 10% | Przeniesiona z kolekcji `Buttons` (nowe ID) |
| `ghost-inverse/bg/active` | magenta/100, 14% | Przeniesiona z kolekcji `Buttons` (nowe ID). Krycie z 18% na 14% |

- **Bilans:** 15 istniejących zmiennych zachowuje ID, 10 jest nowych.
- **Ramka secondary w stanie hover i active:** podpięta pod tę samą zmienną co tło (`bg/hover`, `bg/active`).
- **Ikona w przycisku:** ta sama zmienna co tekst.
- **Disabled:** przezroczystość 40% całego przycisku, bez osobnych zmiennych. Osiem istniejących zmiennych `…/disabled` oraz `secondary/bg` zostaje wycofanych.
- **Focus:** `color/ring` na jasnym tle, `color/ring-inverse` na gradiencie.
- **Jedyna zmiana wyglądu:** etykieta ghost w stanie domyślnym przechodzi z magenta/600 na magenta/500. Dziś jej ikona i pozostałe stany mają już 500.
- **Stare użycia:** warstwy podpięte dziś pod istniejące zmienne przycisków (kilkanaście na ekranach) przyjmą wygląd obecnego komponentu.

Kontrast przycisków:

| Para | Kontrast | Próg |
|---|---:|---:|
| Primary: biały tekst na magenta/500 / 600 / 700 | 5,27 / 6,75 / 8,68 | 4,5 |
| Secondary i ghost: magenta/500 na białym / szarym tle | 5,27 / 4,84 | 4,5 |
| Ghost hover: magenta/500 na magenta/50 | 4,91 | 4,5 |
| Ghost active: magenta/700 na magenta/100 | 6,18 | 4,5 |
| Primary inverse: magenta/900 na magenta/50 / white / magenta/100 | 13,24 / 14,21 / 10,11 | 4,5 |
| Secondary i ghost inverse: magenta/100 na gradiencie | 6,18 / 10,11 / 12,30 | 4,5 |
| Ghost inverse hover (10%) na gradiencie | 5,05 / 7,97 / 9,80 | 4,5 |
| Ghost inverse active (14%) na gradiencie | 4,69 / 7,11 / 8,79 | 4,5 |

Ghost inverse w stanie active miał przy kryciu 18% kontrast 4,31:1 w najjaśniejszym punkcie gradientu. Rozstrzygnięte: krycie 14%, kontrast 4,69:1.

### Zmienne linków i nawigacji

Dziś 35 zmiennych: `component/link` 23, `nav-link` 4, `breadcrumb` 4, `anchor-nav` 4. Każda jest tylko aliasem jednej z kilku wspólnych ról albo jej duplikatem (osobne `focus`, `disabled` i `icon` dla każdego typu linku).

Docelowo 0 własnych zmiennych. Warstwy podpinam wprost pod wspólne role, które już istnieją:

| Stan | Link brandowy (primary) | Link neutralny (tertiary), nawigacja, breadcrumb, menu kotwic | Link na gradiencie |
|---|---|---|---|
| Domyślny | `color/text/link` magenta/500 | `color/text/primary` | `color/text/inverse` |
| Hover, bieżąca strona | `color/text/link-hover` magenta/600 | `color/text/link-hover` | `color/text/inverse` + podkreślenie |
| Active | `color/text/link-active` magenta/700 | `color/text/link-active` | `color/text/inverse` + podkreślenie |
| Disabled | `color/text/disabled` | `color/text/disabled` | Przezroczystość 40% |
| Focus | `color/ring` | `color/ring` | `color/ring-inverse` |

- **Ikona w linku:** ta sama zmienna co tekst.
- **Wariant secondary (turkusowy):** 0 użyć na ekranach. Oznaczam „(old)”, nie usuwam.
- **Link neutralny w akapicie:** musi mieć podkreślenie, bo kolorem nie różni się od tekstu.

Zmiany wyglądu (tylko w stanach hover i active):

| Element | Dziś | Docelowo |
|---|---|---|
| Ikona linku neutralnego w hover | teal/800 | magenta/600, jak tekst |
| Link neutralny w active | magenta/600 | magenta/700 |
| Nav Link w hover | magenta/500 | magenta/600, jak breadcrumb i menu kotwic |

Tytuł akordeonu (`component/accordion`, 2 zmienne) działa według tego samego wzoru i może dołączyć: domyślny `text/primary`, hover `text/link-hover` (dziś magenta/500).

### Zmienne pól formularza

Dziś 10 zmiennych `component/input/*`. Siedem z nich to aliasy wspólnych ról.

| Część pola | Dziś | Docelowo |
|---|---|---|
| Krawędź | `input/border` (#868686 przez `shadcn`) | **`component/input/border`** neutral/500. Zostaje |
| Krawędź w hover i w polu wypełnionym | `input/border-hover` neutral/500 | **`component/input/border-hover`** neutral/700. Zostaje, zmiana wartości |
| Krawędź w focus | `input/border-focus` | `color/ring` |
| Krawędź błędu | `input/border-invalid` | `color/border/error` |
| Tło | `input/bg` | `color/bg/body` |
| Tło wyłączonego | `input/bg-disabled` | `color/bg/alternate` |
| Tekst wpisany | `input/text` | `color/text/primary` |
| Placeholder, tekst pomocniczy | `input/placeholder` | `color/text/secondary` |
| Tekst wyłączonego | `input/text-disabled` | `color/text/disabled` |
| Zaznaczony checkbox, radio, przełącznik | `input/control-checked` (przez `shadcn`) | **`component/input/control-checked`** magenta/500. Zostaje, alias `color/brand/primary` |
| Zaznaczony w hover | Tylko w zewnętrznej bibliotece | **`component/input/control-checked-hover`** magenta/600. Nowa |

- **Bilans:** z 10 zmiennych zostają 3 i dochodzi 1 nowa. Krawędź hover ciemnieje z neutral/500 na 700, bo nowa krawędź domyślna ma już neutral/500.
- **Etykieta pola:** `color/text/primary`. Komunikat błędu: `color/text/error`.
- **Wyłączone pole:** tło `bg/alternate` i tekst `text/disabled`. Drugi zestaw Input stosuje dziś przezroczystość 50%.
- **Duplikaty komponentów:** na stronie pól są dwa zestawy `Input` i dwa `Textarea`. Ekrany hi-fi używają tych, które biorą kolory z zewnętrznej biblioteki (56 użyć). Trzeba zostawić po jednym.
- **Checkbox, Radio, Select, Switch:** sprawdzone, szczegóły w rozdz. 12. Korzystają z tych samych 4 zmiennych.

### Bilans zmiennych komponentów

| Grupa | Dziś | Docelowo |
|---|---:|---:|
| Przyciski | 25 | 25 |
| Linki i nawigacja | 35 | 0 |
| Pola formularza | 10 | 4 |
| Razem | 70 | 29 |

### Przykładowy rytm strony Home

Hero (body) · Statystyki (gradient, karty półprzezroczyste) · Kursy roczne (body, szare karty) · Kursy krótkie (alternate, białe karty) · O szkole (body) · Dofinansowanie (gradient, karty półprzezroczyste) · Opinie (body, szare karty) · CTA (gradient) · Baner dla firm (gradient) · Stopka (body).

---

## 6. Typografia

### Stan obecny (1233 teksty)

| Stan | Liczba | Udział |
|---|---:|---:|
| Lokalny styl | 1029 | 83% |
| Bez stylu | 132 | 11% |
| Styl z zewnętrznej biblioteki | 69 | 6% |
| Mieszany | 3 | — |

- **30 stylów, 14 w użyciu.** Osiem stylów obsługuje 98% tekstów z lokalnym stylem.
- **`heading/h3`:** 0 użyć.
- **`heading/h1`:** 3 użycia. Tytuły hero na 9 ekranach mają styl H2.
- **Font spoza systemu:** Plus Jakarta Sans Bold 11 (12 tekstów).

### Docelowo: 13 stylów

| Styl | Desktop | Mobile | Waga | Zastosowanie |
|---|---|---|---|---|
| `heading/h1` | 48 / 56 | 36 / 44 | Semibold | Tytuł hero. Jeden na stronę |
| `heading/h2` | 40 / 48 | 30 / 36 | Semibold | Tytuł sekcji |
| `heading/h3` | 30 / 36 | 24 / 32 | Semibold | Podsekcja, tytuł w sekcji dwukolumnowej |
| `heading/h4` | 24 / 32 | 20 / 28 | Semibold | Tytuł dużej karty |
| `subtitle/regular` | 20 / 28 | 18 / 28 | Regular | Akapit wprowadzający pod H1 i H2 |
| `subtitle/semibold` | 20 / 28 | 18 / 28 | Semibold | Tytuł małej karty |
| `body/md/regular` | 16 / 24 | 16 / 24 | Regular | Tekst podstawowy |
| `body/md/medium` | 16 / 24 | 16 / 24 | Medium | Linki, nawigacja, przyciski |
| `body/md/semibold` | 16 / 24 | 16 / 24 | Semibold | Wyróżnienie w tekście |
| `body/sm/regular` | 14 / 20 | 14 / 20 | Regular | Metadane, tekst pomocniczy |
| `body/sm/medium` | 14 / 20 | 14 / 20 | Medium | Etykiety pól, małe przyciski |
| `caption/regular` | 12 / 16 | 12 / 16 | Regular | Podpisy |
| `caption/medium` | 12 / 16 | 12 / 16 | Medium | Nadtytuł sekcji, badge |

- **Nagłówki:** tylko Semibold. Nazwa skraca się z `heading/h1/semibold` do `heading/h1` (to samo ID).
- **17 pozostałych stylów:** trafia do folderu `_deprecated/`. Usunięcie dopiero po Twojej akceptacji.
- **Skala i zmienne typografii:** bez zmian. Rozmiary Desktop / Mobile zostają w `Semantic`.

### Pary styl + kolor

| Treść | Styl | Kolor |
|---|---|---|
| Nadtytuł sekcji | `caption/medium` | `text/brand` |
| Tytuł | `heading/*` | `text/primary` |
| Opis pod tytułem | `subtitle/regular` lub `body/md/regular` | `text/secondary` |
| Tytuł karty | `heading/h4` lub `subtitle/semibold` | `text/primary` |
| Opis w karcie | `body/md/regular` | `text/secondary` |
| Metadane | `body/sm/regular` | `text/secondary` |

To jest główna zmiana wizualna w typografii: dziś opisy mają kolor nagłówków, więc hierarchię buduje wyłącznie rozmiar.

### Teksty do przepięcia

| Teraz | Liczba | Docelowo |
|---|---:|---|
| Zewn. `text-base/normal` | 26 | `body/md/regular` |
| Zewn. `text-sm/normal` | 17 | `body/sm/regular` |
| Zewn. `Body Medium/Medium`, `text-base/medium` | 14 | `body/md/medium` |
| Zewn. `text-2xl/semibold` | 8 | `heading/h4` |
| Zewn. `text-4xl/semibold` | 4 | `heading/h2` |
| Bez stylu: Inter Regular 14 | 35 | `body/sm/regular` |
| Bez stylu: Inter Regular 16 | 32 | `body/md/regular` |
| Bez stylu: Inter Medium 12, Light 12 | 28 | `caption/medium`, `caption/regular` |
| Bez stylu: Inter Semi Bold 18 | 20 | `subtitle/semibold` |
| Bez stylu: Inter Semi Bold 48 | 3 | `heading/h1` |
| Bez stylu: Inter Semi Bold 14 | 2 | `body/sm/medium` |
| Plus Jakarta Sans Bold 11 | 12 | `caption/medium` albo potwierdzić, że to element grafiki |

---

## 7. Kontrast WCAG 2.2 AA

Wartości przeliczone na faktycznych kolorach projektu.

| Para | Na `bg/body` | Na `bg/alternate` | Próg |
|---|---:|---:|---:|
| `text/primary` neutral/950 | 19,80 | 18,16 | 4,5 |
| `text/secondary` neutral/700 | 10,37 | 9,51 | 4,5 |
| `text/brand` i link, magenta/500 | 5,27 | 4,84 | 4,5 |
| Link hover, magenta/600 | 6,75 | 6,19 | 4,5 |
| `component/input/border` neutral/500 | 4,74 | 4,35 | 3,0 |
| `component/input/border-hover` neutral/700 | 10,37 | 9,51 | 3,0 |
| Obecna ramka pól #868686 | 3,64 | 3,34 | 3,0 |
| Pierścień focus, teal/700 | 4,45 | 4,08 | 3,0 |
| Biały tekst na przycisku magenta/500 | 5,27 | — | 4,5 |

| Na gradiencie (stopy 700 / 900 / 950) | Kontrast | Próg |
|---|---:|---:|
| `text/inverse` white | 8,68 / 14,21 / 17,29 | 4,5 |
| `text/inverse` na karcie `bg/on-gradient` | 5,98 / 8,99 / 10,98 | 4,5 |
| Pierścień focus inverse, teal/200 | 5,81 / 9,52 / 11,58 | 3,0 |
| Przycisk magenta/500 względem tła | 1,65 / 2,69 / 3,28 | 3,0 — nie spełnia |

- **Najmniejszy zapas:** `text/brand` na szarym tle (4,84). Nie używać go na tle ciemniejszym niż `bg/alternate`.
- **Gradient:** po wdrożeniu trzeba sprawdzić cały obszar pod tekstem, nie tylko stopy.

---

## 8. Mapowanie istniejących zmiennych

Wszystkie pozycje zachowują swoje ID, chyba że zaznaczono inaczej.

| Teraz | Docelowo |
|---|---|
| `color/bg/page` | Zmiana nazwy na `color/bg/body` |
| `color/bg/muted` | Zmiana nazwy na `color/bg/alternate` |
| `color/bg/surface` | Alias `bg/body`, wycofana, ukryta |
| `color/bg/subtle` | Alias `bg/alternate`, wycofana, ukryta |
| `color/bg/brand` | Wycofana (0 użyć w całym pliku) |
| `color/bg/inverse`, `color/bg/brand-subtle` | Zostają (rozdz. 12) |
| `component/card/bg`, `component/card/hover` | Wycofane. Karta bierze tło wprost z `bg/alternate`, `bg/body` albo `bg/on-gradient` |
| `color/text/muted` | Zmiana nazwy na `color/text/secondary` |
| `color/text/on-brand` | Wycofana. 2 warstwy i 12 aliasów przechodzi na `text/inverse` |
| `component/input/border` (alias `shadcn/input`) | neutral/500 |
| `component/input/control-checked` (alias `shadcn/primary`) | Zostaje, alias `color/brand/primary` |
| 8 zmiennych `component/input/*` i 35 zmiennych linków i nawigacji | Wycofane po przepięciu warstw (rozdz. 5) |
| Kolekcja `shadcn`, 18 zmiennych | Usunięcie po przepięciu warstw (tabela niżej). ID znikają |
| `Buttons: ghost-inverse/bg/hover`, `active` | Nowe zmienne w `Semantic` (nowe ID), magenta/100 10% i 14% |

Warstwy do przepięcia w komponentach źródłowych:

| Teraz | Docelowo | Komponenty |
|---|---|---|
| `color/base/white` jako tło | `bg/body` albo reguła kart | Card, HEADER, Accordion / Item |
| `color/magenta/*` | `component/button/*` | button, Button Icon |
| `shadcn/foreground` (65) | `text/primary` | List / Item, Section / School intro, Card / Course, Section / Hero |
| `shadcn/primary` (42) | `color/icon/brand` | 20/check |
| `shadcn/border` (2) | `color/border/default` | Section / Contact |
| Zmienne zewnętrzne | Lokalne o tej samej nazwie | Input, Card, button, Badge |
| Komponenty zewnętrzne | Lokalne odpowiedniki | Body / Step, Art-icon, 24/chevron_right |
| Surowa ramka #E8D4E2 40% | Usunąć | Card, Card / Course, Card / Teacher |
| `color/white-alpha/15`, `/25` wprost, surowy #FFFFFF 15% | `bg/on-gradient`, `bg/on-gradient-hover` | Accordion / Item (motyw Dark), karty w Funding overview |
| `color/base/white` na kartach leżących na gradiencie | `bg/on-gradient` | Card w Social proof i Text + accordion |
| `color/magenta/500` w dekoracji sekcji | `color/brand/primary` | `decoration-top` w 5 sekcjach z gradientem |

Logo i ikony aplikacji Adobe zachowują własne kolory.

---

## 9. Kolejność wdrożenia

1. **Kopia:** nazwana wersja w historii pliku.
2. **Zmienne:** nazwy, wartości i aliasy z rozdz. 8. Żadna warstwa nie jest ruszana.
3. **Komponenty źródłowe:** przepięcie kolorów na `Semantic`.
4. **Karty:** tło według reguły, usunięcie ramki i cienia, właściwość `Background`.
5. **Sekcje:** `body` / `alternate` na jasnych sekcjach. Sekcje z gradientem zostają, ich karty przechodzą na `bg/on-gradient`.
6. **Typografia:** 13 stylów, przepięcie tekstów, H1 w hero.
6a. **Odstępy sekcji:** zmienne `spacing/*`, padding w komponentach sekcji, usunięcie nadpisań na ekranach (rozdz. 11).
7. **Nadpisania na ekranach hi-fi.**
8. **Kontrola:** ponowny pomiar (cel: 0 Primitive poza logo, 0 zewnętrznych, 0 shadcn, 0 tekstów bez stylu), kontrast, liczba interakcji prototypu bez zmian (623).
9. **Usunięcia, po Twojej akceptacji listy:** kolekcje `shadcn` i `Buttons`, wycofane zmienne i style.

Przy okazji kroku 4 trzeba uporządkować same komponenty kart: istnieją dwa zestawy o nazwie `Card` (`Property 1 = 1 / Variant2 / Highlight`), `Card/gallery` obok `Card / Gallery`, a Card / Course ma warianty `state4`, `state3`, `wersj = dwa / jeden`.

---

## 10. Decyzje

Wszystkie ustalone. Brak otwartych pytań.

| # | Pytanie | Ustalenie |
|---|---|---|
| 1 | Jak wygląda karta? | Szare tło, bez ramki i cienia |
| 2 | Ile gradientu? | Ciemne sekcje z istniejącym gradientem zostają |
| 3 | Czy `shadcn` jest eksportowana do kodu? | Nie. Kolekcja do usunięcia po przepięciu |
| 4 | Czy projektujemy tryb ciemny? | Nie |
| 5 | Jak wygląda karta na gradiencie? | Półprzezroczysta biała 15% z białym tekstem |

---

## 11. Odstępy sekcji (padding)

### Stan obecny (93 sekcje na 11 ekranach)

Padding boczny jest spójny: 80 px, kontener 1280. Problem leży w pionie.

| Padding góra / dół | Sekcje | Gdzie |
|---|---:|---|
| 64 / 64 | 39 | Social proof, Funding overview, opinie, baner, część School intro i CTA |
| 96 / 96 | 11 | Text + accordion, Contact |
| 64 / 96 | 11 | Section / List, CTA Dark (6 z 8 ekranów), School intro (2 z 9) |
| 96 / 64 | 6 | Career paths, Section / Cards |
| 64 / 0 | 11 | Stopka |
| 80 / 96 | 5 | Hero: Course, Contact, Kadra |
| 80 / 128 | 5 | Hero: Centered |
| 160 / 96 | 1 | Hero: Home |
| 160 / 64 | 3 | Sekcja pod menu kotwic |
| 64 / 32 | 1 | Pricing |

- **10 kombinacji bez reguły.** Odległość między treścią sąsiednich sekcji waha się od 128 do 192 px.
- **Ten sam komponent, różny padding:** CTA Dark ma 64/64 na 2 ekranach i 64/96 na 6. School intro 64/64 na 7 i 64/96 na 2.
- **Hero pod headerem:** header (80 px) leży nad hero i nie zajmuje miejsca w układzie. Hero Home rezerwuje 160 (80 na header + 80 odstępu). Pozostałe hero rezerwują tylko 80, a odstęp udaje wewnętrzny padding breadcrumba 30 px, którego nie ma w skali.
- **Zmienne z niewłaściwej grupy:** 5 sekcji ma padding podpięty pod `size/*`, 7 pod zewnętrzną bibliotekę, część nie ma zmiennej.
- **Szerokości:** 12 sekcji ma 1438 lub 1436 zamiast 1440. Instancja headera ma 1920 px na 9 z 11 ekranów.

### Zasada

> **Zmiana 30.11.2026:** dwie białe sekcje jedna pod drugą mają razem 96 px (48 + 48), a nie 96 + 96. Przy gradiencie biała sekcja ma 96. Wartości w rozdz. 14.17.

Trzy poziomy odstępu, każdy co najmniej dwa razy większy od poprzedniego: 16 wewnątrz bloku nagłówka, 48 między nagłówkiem a treścią sekcji, 96 na krawędzi sekcji. Padding sekcji jest symetryczny (góra = dół), bo sekcje mają teraz różne tła i każda jest osobnym pasem.

### Zmienne

Nowa grupa `spacing/*` w kolekcji `Semantic`. Wartości to aliasy istniejących `Primitive: padding/*` i `gap/*`.

| Zmienna | Desktop | Mobile | Zastosowanie |
|---|---:|---:|---|
| `spacing/section/x` | 80 | 16 | Padding boczny każdej sekcji |
| `spacing/section/y` | 96 | 64 | Padding góra i dół sekcji standardowej |
| `spacing/section/y-compact` | 64 | 48 | Padding góra i dół wąskiego pasa |
| `spacing/section/gap` | 48 | 32 | Nagłówek sekcji do treści |
| `spacing/hero/top` | 160 | 112 | Góra hero bez breadcrumba (header + odstęp) |
| `spacing/header-offset` | 80 | 64 | Góra hero z breadcrumbem: samo miejsce na header. Odstęp daje padding breadcrumba (28) |
| `spacing/section/y-under-nav` | 160 | 128 | Góra sekcji leżącej pod menu kotwic |

- **Szerokość treści:** 1280 px (1440 minus dwa razy 80), na szerszych ekranach wyśrodkowana.
- **Wartości Mobile:** propozycja, bo makiet mobilnych jeszcze nie ma. Zakładam header 64 px.

### Header poza auto layoutem

Header zostaje tak, jak jest: 80 px, nad treścią, bez miejsca w układzie. Dlatego pierwsza sekcja każdej strony sama rezerwuje jego wysokość.

| Hero | Góra dziś | Góra docelowo | Z czego się składa |
|---|---:|---:|---|
| Home (bez breadcrumba) | 160 | `spacing/hero/top` 160 | Header 80 + odstęp 80 |
| Centered, Course, Contact (z breadcrumbem) | 80 + padding breadcrumba | `spacing/header-offset` 80 | Header 80. Breadcrumb zachowuje własny padding 28, który jest już w skali |

- **Wygląd:** bez zmian. W trakcie prac padding breadcrumba został już ustawiony na 28, więc nie trzeba go ruszać.

**Minimalna wysokość hero (2026-12-03).** Hero bez zdjęcia (`Type=Centered proof`, desktop) ma co najmniej 640 px: zmienna `component/hero/min-height` (Desktop 640, Mobile 0, czyli bez minimum), w kodzie `min-h-160`. Okruszki zostają tuż pod headerem, a treść jest wyśrodkowana w pionie w pozostałej przestrzeni. Hero ze zdjęciem (Home, Course, Profile, Dla firm) mają 676–735 px dzięki zdjęciu i nie mają minimum.
- **Dół każdego hero:** `spacing/section/y` 96. Hero Centered schodzi ze 128 na 96.
- **Menu kotwic:** ten sam wzór. Leży nad treścią, więc sekcja pod nim ma górę 160. Wartość zostaje, dostaje zmienną.
- **Szerokość instancji headera:** 1440 z przypięciem do lewej i prawej krawędzi ekranu (dziś 1920 na 9 ekranach).

### Padding według sekcji

| Sekcja | Dziś góra / dół | Docelowo | Wzór |
|---|---|---|---|
| Hero Home | 160 / 96 | 160 / 96 | Hero |
| Hero Centered | 80 / 128 | 112 / 96 | Hero z breadcrumbem |
| Hero Course, Contact | 80 / 96 | 112 / 96 | Hero z breadcrumbem |
| Social proof (wszystkie typy) | 64 / 64 | 64 / 64 | Wąski pas |
| CTA final, Business banner | 64 / 64 | 64 / 64 | Wąski pas |
| Section / Cards | 96 / 64, 64 / 64 | 96 / 96 | Standard |
| School intro | 64 / 64, 64 / 96 | 96 / 96 | Standard |
| Media split, Instructor | 64 / 64 | 96 / 96 | Standard |
| Career paths | 96 / 64 | 96 / 96 | Standard |
| Funding overview | 64 / 64 | 96 / 96 | Standard |
| Section / List | 64 / 96 | 96 / 96 | Standard |
| Carousel / Reviews | 64 / 64 | 96 / 96 | Standard |
| CTA final, Dark (box) | 64 / 64, 64 / 96 | 96 / 96 | Standard |
| Text + accordion | 96 / 96 | 96 / 96 | Standard |
| Contact | 96 / 96 | 96 / 96 | Standard |
| Pricing | 64 / 32, boki 160 | 96 / 96, boki 80, treść 1120 wyśrodkowana | Standard |
| Sekcja pod menu kotwic | 160 / 64 | 160 / 96 | Pod menu |
| Stopka | 64 / 0 | 64 / 0 | Bez zmian |

- **Wzory po zmianie:** hero, standard, wąski pas, stopka.
- **Wysokość stron:** Home rośnie o 320 px (z 5416 na 5736, około 6%). Pozostałe ekrany rosną mniej, np. Kurs roczny o około 256 px, Kadra o około 64 px.
- **Bez wyjątków na ekranach:** padding ustawia komponent sekcji. Nadpisania na ekranach (np. CTA 64/96) znikają.

### Wewnątrz sekcji

| Odstęp | Wartość | Dziś |
|---|---:|---|
| Nadtytuł do tytułu | 8 | 8 |
| Tytuł do opisu | 16 | 16 |
| Nagłówek sekcji do treści | `spacing/section/gap` 48 | 32 albo 48 |
| Między kartami w siatce | 32 | 32 |

Odstęp między kolumnami w sekcjach dwukolumnowych ma dziś 32, 80 i 128. Zostawiam go poza tym krokiem, bo zależy od proporcji kolumn w każdej sekcji.

### Kolejność

1. Zmienne `spacing/*` w `Semantic`.
2. Padding w komponentach źródłowych sekcji (strona Sections).
3. Luźne ramki na ekranach (Section / Cards, audience, Pricing, school-details): ten sam padding. Docelowo powinny stać się komponentami.
4. Usunięcie nadpisań paddingu na ekranach, szerokość sekcji 1440.
5. Kontrola: każda sekcja pasuje do jednego z 4 wzorów, interakcje prototypu bez zmian.

---

## 12. Kolory — rozstrzygnięcia końcowe

Ten rozdział zamyka wszystkie otwarte kwestie kolorów. Tam, gdzie różni się od rozdz. 4, 5 i 8, obowiązuje ten rozdział (wcześniejsze rozdziały są już poprawione).

Podstawa: odczyt wszystkich 39 stron pliku, komponentów źródłowych i 11 ekranów hi-fi. Figmy nie zmieniono.

### Co było niepewne i jak to rozstrzygnąłem

| Kwestia | Rozstrzygnięcie |
|---|---|
| Co znaczy „kolory shadcn mają być moimi” | Każda z 18 zmiennych `shadcn` ma przypisany Twój kolor (tabela niżej). Warstwy przechodzą na `Semantic`, kolekcja znika na końcu |
| Checkbox, Radio, Select, Switch | Sprawdzone. Pola formularza mają 4 własne zmienne, nie 2 |
| Button icon | Sprawdzony. Ten sam układ wariantów co `button`, te same 25 zmiennych |
| Strona „Brand Buttons — zatwierdzony wzorzec” | Zgodna z komponentem `button`. Potwierdza: disabled 40%, focus turkusowy, brak cienia |
| Etykieta ghost 600 czy 500 | 500. Wzorzec sam mówi „ten sam kolor tekstu i ikon”, a ikona ma 500 |
| Ghost inverse active poniżej progu | Krycie 14% zamiast 18%. Kontrast 4,69:1 |
| Gradient: kontrast na całym obszarze | Spełniony wszędzie. Najsłabszy punkt to rozmyta dekoracja w rogu: 7,84:1 dla tekstu, 5,50:1 na karcie półprzezroczystej |
| Hover na gradiencie (białe 25%) | Kontrast białego tekstu 4,61 / 6,46 / 7,75. Spełnia |
| Badge i kategorie kursów (36 zmiennych) | Wszystkie pary spełniają próg (4,74–17,93). Bez zmian |
| Kolory stanów (Alert) | Wszystkie pary spełniają próg (5,92–9,21). Bez zmian |
| Gwiazdki oceny | Złote z kontrastem co najmniej 4:1: amber/600 #B85F02 zamiast amber/500. Na białym 4,49:1, na szarym 4,12:1 (szczegóły niżej) |
| Ikona w kafelku | magenta/500 na magenta/100: 3,75:1. Spełnia próg 3:1 dla grafiki |
| Focus turkusowy przy magentowym przycisku | Pierścień jest oddzielony odstępem 2 px, więc liczy się kontrast z tłem: 4,45:1 na białym, 5,81:1 lub więcej na gradiencie |
| `bg/inverse`, `bg/brand-subtle` | Zostają. Mają realne użycia (niżej) |
| Turkus i oliwka z logo | `brand/secondary` zostaje dla dekoracji i ikon w kafelkach (7 użyć). `brand/tertiary` zostaje jako kolor marki, dziś bez użyć. Żaden nie służy do tekstu, linków ani przycisków |
| Dwa style „magenta-glow” | Wycofane. Jeden ma 0 użyć, drugi tylko w nieaktywnym Tabbed panel, starym wariancie stopki i na stronie Stare |
| Surowe kolory na ekranach | Rozpisane niżej. Do poprawy są 3 rzeczy, reszta to logo i maski ikon |
| Zewnętrzne biblioteki | Są dwie. Biblioteka z Twoimi nazwami: przepiąć na lokalne. Zestaw Preline: tylko na stronach archiwalnych, poza zakresem |
| Zakładki (Tabs) | Kolory pokrywają się z przyciskiem: aktywna jak primary, pozostałe jak ghost. Podpinam je pod zmienne przycisku, bez własnych |

### Pełna lista zmiennych kolorów po zmianach

Dziś poza `Primitive` jest 181 zmiennych kolorów (161 w `Semantic`, 18 w `shadcn`, 2 w `Buttons`). Docelowo 107, wszystkie w `Semantic`.

**Tła (10) i gradient (3)**

| Zmienna | Wartość | Status |
|---|---|---|
| `color/bg/body` | white | Zmiana nazwy z `bg/page` |
| `color/bg/alternate` | neutral/100 | Zmiana nazwy z `bg/muted` |
| `color/bg/on-gradient` | white 15% | Nowa |
| `color/bg/on-gradient-hover` | white 25% | Nowa |
| `color/bg/inverse` | neutral/950 | Zostaje. Małe ciemne elementy: aktywna kropka paginacji, ciemny kafelek ikony. Nie tło sekcji |
| `color/bg/brand-subtle` | magenta/50 | Zostaje. Hover checkboxa i przycisku ghost |
| `color/bg/error`, `success`, `warning`, `info` | odcień 50 | Zostają (Alert) |
| `color/gradient/start`, `middle`, `end` | magenta/700, 900, 950 | Nowe. Stopy stylu `bg/gradient` |

**Tekst (12)**

| Zmienna | Wartość | Status |
|---|---|---|
| `color/text/primary` | neutral/950 | Wartość z 900 |
| `color/text/secondary` | neutral/700 | Zmiana nazwy z `text/muted` |
| `color/text/brand` | magenta/500 | Zostaje |
| `color/text/inverse` | white | Wartość z neutral/50 |
| `color/text/disabled` | neutral/400 | Zostaje |
| `color/text/link`, `link-hover`, `link-active` | magenta/500, 600, 700 | Zostają |
| `color/text/error`, `success`, `warning`, `info` | red/700, green/600, amber/700, teal/800 | Zostają |

**Obramowania (6), ikony (4), marka (3), focus (2), ocena (2), kategorie (16)**

| Zmienna | Wartość | Status |
|---|---|---|
| `color/border/default` | neutral/200 | Wartość z neutral/600 60%. Jedyna linia dekoracyjna |
| `color/border/error` | red/600 | Zostaje. Krawędź błędnego pola (6,88:1) |
| `color/border/error-subtle`, `success-subtle`, `warning-subtle`, `info-subtle` | odcień 200 | Zostają (Alert) |
| `color/icon/primary` | neutral/950 | Zostaje |
| `color/icon/brand` | magenta/500 | Zostaje |
| `color/icon/inverse` | white | Wartość z neutral/50 |
| `color/icon/bg-brand` | magenta/100 | Zostaje. Tło kafelka ikony |
| `color/brand/primary`, `secondary`, `tertiary` | magenta/500, teal/500, olive/500 | Zostają |
| `color/ring`, `color/ring-inverse` | teal/700, teal/200 | Zostają |
| `color/rating/fill` | amber/600 | Wartość z amber/500 |
| `color/rating/empty` | neutral/300 | Zostaje |
| `color/category/*` (4 kategorie × 4) | bez zmian | Zostają |

**Komponenty (49)**

| Grupa | Liczba | Status |
|---|---:|---|
| `component/button/*` | 25 | Rozdz. 5. 15 zachowuje ID, 10 nowych |
| `component/input/*` | 4 | `border`, `border-hover`, `control-checked`, `control-checked-hover` (nowa) |
| `component/badge/*` | 20 | Bez zmian |

### Zmienne wycofane (70)

Wycofana znaczy: nic jej nie używa po przepięciu. Usunięcie dopiero po Twojej akceptacji listy.

| Grupa | Zmienne | Powód |
|---|---|---|
| Tła (3) | `bg/surface`, `bg/subtle`, `bg/brand` | Duplikat `bg/body`; dwie ostatnie mają 0 użyć w pliku |
| Tekst (1) | `text/on-brand` | To samo co `text/inverse` |
| Obramowania (5) | `border/strong`, `border/subtle`, `border/info`, `border/success`, `border/warning` | Jedna linia `border/default`; trzy ostatnie mają 0 użyć |
| Ikony (5) | `icon/bg-muted`, `icon/disabled`, `icon/secondary`, `secondary-hover`, `secondary-inverse` | 0 użyć poza stroną Icony |
| Focus (2) | `ring-offset`, `ring-offset-inverse` | 0 użyć. Odstęp pierścienia to przerwa, nie kolor |
| Linki i nawigacja (35) | `component/link/*`, `nav-link/*`, `breadcrumb/*`, `anchor-nav/*` | Rozdz. 5 |
| Akordeon (2), karta (2) | `component/accordion/*`, `component/card/*` | Wspólne role |
| Pola (7) | `input/bg`, `bg-disabled`, `border-focus`, `border-invalid`, `placeholder`, `text`, `text-disabled` | Wspólne role |
| Przyciski (8) | wszystkie `…/disabled` oraz `secondary/bg` | Disabled to przezroczystość 40% |

Do tego kolekcje `shadcn` (18) i `Buttons` (2).

### Gwiazdki oceny

Jasne złoto nie osiągnie 4:1 na białym tle: żółty jest z natury jasny, więc próg spełnia dopiero ciemniejszy odcień. Wybrałem najbardziej złoty kolor z Twojej palety, który przekracza 4:1 na obu jasnych tłach.

| Kolor z palety | Na białym | Na szarym | Ocena |
|---|---:|---:|---|
| yellow/400 #FBBF24 | 1,67 | 1,53 | Za jasny |
| amber/500 #D97706 (dziś) | 3,19 | 2,92 | Poniżej 4 |
| **amber/600 #B85F02** | **4,49** | **4,12** | **Wybrany.** Ten sam odcień co dziś, ciemniejszy |
| yellow/700 #B45309 | 5,02 | 4,61 | Spełnia, ale bardziej pomarańczowy |
| olive/700 #80830E | 4,06 | 3,73 | Zielonkawy, na szarym poniżej 4 |

- **Pusta gwiazdka:** `rating/empty` neutral/300. Od wypełnionej różni się kontrastem 3,03:1.
- **Na gradiencie:** dziś gwiazdek tam nie ma. Gdyby się pojawiły, właściwy jest yellow/400 (5,20:1 lub więcej).
- **Jaśniejsze złoto:** możliwe tylko z ciemnym konturem gwiazdki (wypełnienie yellow/400, kontur amber/700). Nie proponuję tego, bo dodaje kontur w systemie bez konturów.

### Każda zmienna shadcn i Twój kolor

W odczycie całego pliku `shadcn` ma 353 podpięcia. Trzynaście zmiennych nie jest używanych wcale.

| Zmienna shadcn | Podpięcia | Twoja zmienna | Wartość |
|---|---:|---|---|
| `foreground` | 185 | `color/text/primary` | neutral/950 |
| `primary` | 98 | `color/icon/brand` (ikony i znaczniki list), `component/input/control-checked` (Switch) | magenta/500 |
| `border` | 64 | `color/border/default` | neutral/200 |
| `input` | 4 | `component/input/border` | neutral/500 zamiast #868686 |
| `background` | 2 | `color/bg/body` | white |
| `card`, `secondary`, `muted` | 0 | `color/bg/alternate` | neutral/100 |
| `popover` | 0 | `color/bg/body` | white |
| `card-foreground`, `popover-foreground`, `secondary-foreground` | 0 | `color/text/primary` | neutral/950 |
| `muted-foreground` | 0 | `color/text/secondary` | neutral/700 |
| `primary-foreground` | 0 | `color/text/inverse` | white |
| `accent` | 0 | `color/bg/brand-subtle` | magenta/50 |
| `accent-foreground` | 0 | `color/text/link-hover` | magenta/600 |
| `destructive` | 0 | `color/border/error` | red/600 |
| `ring` | 0 | `color/ring` | teal/700 |

Po przepięciu w pliku nie zostaje żaden kolor spoza Twojej palety `Primitive`.

### Pola formularza po sprawdzeniu

| Komponent | Dziś | Docelowo |
|---|---|---|
| Input, Textarea (zestawy używane na ekranach) | Wszystko z zewnętrznej biblioteki | Lokalne zmienne. Zostaje po jednym zestawie Input i Textarea |
| Checkbox, `_Checkbox base` | Wszystko z zewnętrznej biblioteki, w tym `control-checked-hover`, którego lokalnie nie ma | Lokalne zmienne. Podświetlenie tła `bg/brand-subtle`. Znak błędu `border/error` zamiast red/600 wprost |
| Radio | Lokalne `component/input/*` | Tło `bg/body`, tekst `text/primary`, zaznaczenie `control-checked` |
| Select | Lokalne `component/input/*` | Jak Input. Lista: tło `bg/body`, cień `shadow/lg`, podświetlona pozycja `bg/alternate` |
| Switch | `shadcn/input`, `shadcn/primary`, biały i neutral/500 wprost, hover z tokenu przycisku | Tor wyłączony `component/input/border`, włączony `control-checked`, hover `control-checked-hover`, gałka `bg/body` |

Kontrast: tor wyłączonego przełącznika względem białej gałki 4,74:1, zaznaczenie magenta/500 na białym 5,27:1 i na szarym 4,84:1.

### Co omija Semantic w komponentach źródłowych

Liczby obejmują własne warstwy komponentów (bez zagnieżdżonych instancji), aktywnych i nieaktywnych razem, bez stron archiwalnych. Dlatego są niższe niż w odczycie całego pliku.

| Źródło | Podpięcia |
|---|---:|
| `Primitive` wprost | 508 |
| Zewnętrzna biblioteka | 253 |
| `shadcn` | 77 |
| Surowe wartości | 281 |

| Komponent | Dziś | Docelowo |
|---|---|---|
| Section / List / Courses, Teachers | Białe tło kart ×108, surowa ramka ×108 | Reguła kart, ramka usunięta |
| Accordion, Accordion / Item | Biały ×55, białe 15% i 25% wprost | Reguła kart, `bg/on-gradient`, `bg/on-gradient-hover` |
| button, Button Icon | Wszystkie kolory z `Primitive` | 25 zmiennych przycisków |
| Carousel / Reviews | Biały ×28, tekst #1E293B ×8, ramka magenta/500 ×8 | Reguła kart, `text/primary`, zmienne przycisku |
| Section / Hero | `shadcn` ×13, zewnętrzne ponad 20, surowa ramka ×6 | `text/primary`, `border/default`, `bg/alternate`, zmienne przycisku |
| List, List / Item, Separator | `shadcn/border` ×29, `shadcn/foreground` ×5 | `border/default`, `text/primary` |
| Card / Course, Card / Teacher, Card, Career paths, Instructor, Social proof | Biały i surowa ramka | Reguła kart |
| Card/gallery, Carousel (strona Card) | Zewnętrzne `bg/muted`, `text/primary` | `bg/alternate`, `text/primary` |
| Section / Contact, CTA final, Funding overview, Footer, Social proof | magenta/500 i magenta/50 wprost (dekoracje, akcenty) | `brand/primary`, `bg/brand-subtle` |
| Funding / Panel | magenta/50 ×6 | `bg/brand-subtle` |
| Link | magenta/600 ×5 | `text/link-hover` |
| Text + accordion (motyw Light) | Tekst wprowadzający teal/950 | `text/secondary` |
| Media split, School intro | `shadcn/foreground`, `shadcn/border`, magenta/500 w ramce | `text/primary`, `border/default`, zmienne przycisku |
| MEGA MENU | `border/strong` ×6 (linie nagłówków kolumn) | `border/default`. Linie stają się jaśniejsze |

### Surowe kolory na ekranach hi-fi

| Kolor | Liczba | Co to jest | Decyzja |
|---|---:|---|---|
| #D9D9D9 | 418 | 416 to niewidoczne maski „Bounding box” w ikonach, 2 to zaślepki zdjęć | Bez zmian |
| Czernie i szarości #000000, #000001, #4E4E4E | 92 | Wektory logo | Bez zmian |
| #FFFFFF | 15 | Ikony aplikacji Adobe | Bez zmian |
| Kolory logo (Figma, Adobe, Google, znak szkoły) | ok. 270 | Logo | Bez zmian |
| #E8D4E2 40% (ramka) | 83 | Ramka kart | Usunąć |
| #FFFFFF 15% | 8 | Karty w Funding overview | `bg/on-gradient` |
| #1E293B (tekst) | 4 | „Opinie uczestników” w karuzeli | `text/primary` |
| #000000 (tekst) | 4 | Opisy wpisane luzem na ekranie | `text/secondary` |

### Zewnętrzne biblioteki

| Biblioteka | Podpięcia w pliku | Gdzie | Decyzja |
|---|---:|---|---|
| Kopia Twojego systemu (te same nazwy zmiennych) | ok. 780 | Input, Checkbox, Hero, karty, ikony | Przepiąć na lokalne zmienne o tej samej nazwie |
| Preline (`Theme/*`, `Docs/*`, `Background/*`) | ok. 125 | Strony Inne, Cienie (archiwum), Stare | Bez zmian. Strony archiwalne, nie wchodzą do projektu |

Trzy zmienne z kopii nie mają lokalnego odpowiednika: `control-checked-hover` (powstaje lokalnie), `color/teal/500` i `color/red/600` podpięte wprost (przechodzą na `brand/secondary` i `border/error`).

### Wszystkie zmiany widoczne na ekranach

To pełna lista. Poza nią wygląd się nie zmienia, zmienia się tylko źródło koloru.

| Zmiana | Skala |
|---|---|
| Karty: szare albo białe tło zamiast białego z ramką i cieniem | Wszystkie karty |
| Karty na gradiencie: półprzezroczyste zamiast białych | 32 karty |
| Tekst główny: #0A0A0A zamiast #171717 | Cały tekst, różnica ledwo widoczna |
| Opisy i metadane: #404040 zamiast koloru nagłówków | Opisy w sekcjach i kartach |
| Tekst i ikony na ciemnym tle: czysta biel zamiast #FAFAFA | Niewidoczne |
| Krawędź pól: #737373 zamiast #868686, hover #404040 | Pola formularza |
| Linie i separatory: #E5E5E5 | Mega menu jaśniejsze, reszta bez zmian |
| Etykieta przycisku ghost: magenta/500 zamiast 600 | Stan domyślny |
| Gwiazdki oceny: ciemniejsze złoto #B85F02 zamiast #D97706 | Ocena w hero i w opiniach |
| Linki i nawigacja w hover i active | Rozdz. 5 |
| Stare przyciski podpięte pod dawne zmienne (głównie w karuzelach) | Przyjmują wygląd zatwierdzonego wzorca |

### Stan kwestii

Nie ma już otwartych pytań dotyczących kolorów. Jedyna rzecz, która wymaga Twojej akceptacji w przyszłości, to lista usunięć na końcu wdrożenia.

---

## 13. Co jeszcze poprawić w design systemie

Rozdziały 3–12 porządkują kolory, typografię i odstępy sekcji. Poniżej reszta, w kolejności od tego, co najbardziej przeszkadza w pracy. Liczby pochodzą z odczytu 71 komponentów (63 aktywne) i 94 ikon.

### Priorytet 1 — komponenty

| # | Problem | Skala | Poprawka |
|---|---|---|---|
| 1 | Duplikaty komponentów | `Card` ×2, `Carousel` ×2, `Carousel / Lightbox` ×2, `Input` ×2, `Textarea` ×2, `Card/gallery` obok `Card / Gallery` | Jeden zestaw aktywny, drugi do `_no-active` |
| 2 | Domyślne nazwy właściwości i wariantów | Card `Property 1 = 1 / Variant2`, Card `Property 1 = Highlight`, Carousel `Property 1 = 2 / 3`, Card / Course `state4 / state3` i `wersj = dwa / jeden`, Gallery uczniow `image9…image14`, HEADER `State = DEFOLR / KURSY ROCZNE / zapisy`, MEGA MENU `Property 1 = Mega menu / Variant2`, Logo `Type4` | Ten sam zapis co w sekcjach: `Type`, `State`, `Open menu`, czytelne wartości |
| 3 | Header po przebudowie | Ramki o różnych stylach nazw, ramka HEADER w komponencie HEADER, inna kolejność warstw w wariantach, brak przełączników `Show button` i `Show breadcrumb`. Komponenty leżą na stronie ekranów, a Index na stronie Sections opisuje usunięty Header | Nazwy i właściwości według propozycji z wcześniejszej walidacji. Auto layout headera na ekranach zostaje bez zmian |
| 4 | Sekcje na ekranach, które nie są instancjami | 14 z 93: Section / Cards, audience, Pricing, career-paths, school-details, Section / Funding, hero na Kadrze | Zamienić na komponenty. Inaczej zmiana w systemie do nich nie dotrze |
| 5 | Brak stanu focus | 7 komponentów: Nav Link, Breadcrumb / Item, Card / Course, Card / Review, Card / Feature, Card / Gallery, Textarea. Input używany na ekranach nie ma też hover | Dodać stan focus z `color/ring` (WCAG 2.4.7) |

### Priorytet 2 — tokeny poza kolorem

| # | Problem | Skala | Poprawka |
|---|---|---|---|
| 6 | Zaokrąglenia bez zmiennej (wykonane, rozdz. 14.1) | 754 podpięte, ok. 143 wpisane ręcznie: 4 (56 razy), 24 (26), 999 (18) i 9999 (9), 28 (12), 6 (8), 40 (6), 30 (4) | Trzy role: `radius/card` 16, `radius/control` dla pól, `radius/pill` dla przycisków i badge'y. Jedna wartość „pełnego” zaokrąglenia |
| 7 | Odstępy w komponentach poza skalą (wykonane, rozdz. 14.2) | 4455 podpiętych, 699 ręcznych. Wartość 10 występuje 252 razy, 6 (30), 60 (28), 30 (9) | Podpiąć pod `padding/*` i `gap/*`. Zdecydować, czy 10 wchodzi do skali, czy staje się 8 albo 12 |
| 8 | Cienie i rozmycia bez stylu | 55 warstw (352 mają styl) | Styl efektu albo usunięcie, zgodnie z regułą dwóch cieni |
| 9 | Zmienne bez opisu i z szerokim zakresem | 458 z 578 bez opisu. 183 widoczne w każdym selektorze. 325 z 337 zmiennych `Primitive` widocznych w selektorach | Opis roli przy każdej zmiennej `Semantic`. Zakres zawężony do właściwości, której dotyczy |
| 10 | Nieużywane palety | 4 skale bez żadnego użycia: orange, yellow, blue, navy (44 zmienne). Olive używa 1 z 11 odcieni. `yellow/600` i `amber/500` to ten sam kolor | Ukryć nieużywane skale. Usunięcie po Twojej decyzji |
| 11 | Resztki techniczne | `_deprecated/number`, tryb kolekcji `Primitive` nazwany „px”, 13 zmiennych prototypu obok tokenów | Uporządkować nazwy, zmienne prototypu ukryć przed publikacją |

### Priorytet 3 — porządek i przekazanie do wdrożenia

| # | Problem | Skala | Poprawka |
|---|---|---|---|
| 12 | Domyślne nazwy warstw w komponentach | 313: button 120, Link 64, Button Icon 48, Hero 16, Card / Review 12 | Nazwy według roli: `label`, `icon`, `focus-ring` |
| 13 | Komponenty bez opisu | 7: oba `Card`, `Card/gallery`, `Gallery uczniow`, oba `Carousel`, `Gallery / Grid` | Opis ze statusem, jak w sekcjach |
| 14 | Literówki w nazwach | Deskotop, Makeita hi-fi, DEFOLR, wersj, contaienrPanel, Tittle, Gallery uczniow | Poprawić przy okazji punktu 2 |
| 15 | Puste strony | „Siatki i layout 2” jest pusta, strony-nagłówki NAWIGACJA i NAKŁADKI nie mają zawartości | Dokumentacja siatki (kontener 1280, marginesy 80) albo usunięcie pustych stron |
| 16 | Brak makiet mobilnych | Zmienne mają tryb Mobile, ale żaden ekran go nie używa | Co najmniej Home i jeden ekran kursu w 375 px, żeby sprawdzić wartości Mobile |
| 17 | Treść i dostępność ekranów | Z ostatniej walidacji: tytuły hero w stylu H2, „Home” obok „Strona główna” w breadcrumbach, sztywne pola tekstowe na Liście kursów i w Galerii, zaślepki `<title>` i „Tittle”, karuzela bez pauzy (WCAG 2.2.2), 12 sekcji o szerokości 1438 lub 1436, header 1920 px | Poprawić przed oddaniem makiet do wprowadzania treści |
| 18 | Zewnętrzne komponenty | Ikona 24/chevron_right, Art-icon, Body / Step i część przycisków pochodzą z zewnętrznej biblioteki | Zamienić na lokalne, razem ze zmiennymi |

### Proponowana kolejność

1. Zmienne i kolory (rozdz. 3–5, 12), typografia (6), odstępy (11).
2. Duplikaty i nazwy komponentów (punkty 1, 2, 3, 14).
3. Stan focus i luźne sekcje (punkty 4, 5).
4. Zaokrąglenia i odstępy w komponentach (punkty 6, 7, 8).
5. Opisy, zakresy, nieużywane palety (punkty 9–13).
6. Makiety mobilne i poprawki treści (punkty 15–18).

---

## 14. Wdrożone w Figmie (2026-11-16)

Trzy rzeczy zostały wykonane w pliku na Twoje polecenie: zaokrąglenia, odstępy i zmienne. Interakcje prototypu policzone przed i po: 1245 na 957 warstwach, bez zmian. Nic nie zostało usunięte.

Nazwanej wersji pliku nie udało się zapisać (wtyczka nie ma do tego dostępu). Stan sprzed zmian jest w automatycznej historii wersji Figmy.

### 14.1 Zaokrąglenia

Przed zmianą obejrzałem każde zaokrąglenie w komponentach. Skala była w praktyce spójna, problemem były wartości wpisane ręcznie, trzy sposoby zapisu „pigułki” i pozostałości po skalowaniu.

| Rola | Wartość | Zmienna | Elementy |
|---|---:|---|---|
| Pigułka | pełne | `radius/full` | Przyciski, badge, zakładki, przełącznik, radio, logo w pasku, pierścień focus |
| Duży panel, zdjęcie | 24 | `radius/3xl` | CTA box, panele, karuzela, zdjęcia |
| Karta | 16 | `radius/2xl` | Karty, akordeon, karta formularza, mega menu |
| Kafelek ikony | 12 | `radius/xl` | Art-icon |
| Pole | 8 | `radius/lg` | Input, Textarea, Select, Alert |
| Drobne | 6 i 4 | `radius/md`, `radius/sm` | Znacznik listy, pozycja listy; checkbox, obrys linku |

| Zmiana | Warstwy | Widoczna? |
|---|---:|---|
| Pigułki zapisane jako 24, 16, 28, 30, 40, 999 przechodzą na `radius/full` | 191 + 34 nadpisania instancji | Nie |
| Wartości wpisane ręcznie podpięte pod zmienną o tej samej wartości | 34 | Nie |
| Zmienne z zewnętrznej biblioteki zamienione na lokalne | 22 | Nie |
| Ułamki po skalowaniu (16,16 zamiast 16) | 4 + 54 instancje kart nauczycieli | Nie |
| Input i Textarea: 6 na 8, tak jak Select i Alert | 8 | Tak, minimalnie |
| Mapa obok karty formularza: 12 na 16 | 3 | Warstwa jest dziś ukryta |
| Nadpisania instancji wyrównane do komponentu | 20 | Nie |

Nie ruszałem: wnętrza instancji, komponentów z zewnętrznej biblioteki (7 instancji), stron archiwalnych, mega menu i headera.

Zostało do decyzji: karuzela (Lightbox, Pagination) używa 28 instancji komponentu Button Icon, którego źródła nie ma już na żadnej stronie pliku. Wyglądają poprawnie, ale nie zareagują na zmiany w systemie. Trzeba je zamienić na obecny Button Icon.

### 14.2 Odstępy: plan, sprawdzenie i wykonanie

**Plan** (rozdz. 11 z jedną korektą): zmienne `spacing/*`, cztery wzory paddingu sekcji, wartości w komponentach na siatce 4 px. Korekta: hero z breadcrumbem rezerwuje samą wysokość headera (`spacing/header-offset` 80), bo breadcrumb ma już własny padding 28 ze skali.

**Sprawdzenie względem zasad ui-ux-pro-max**

| Zasada | Wymaganie | Wynik |
|---|---|---|
| `spacing-scale` | Odstępy w krokach 4 / 8 | Spełnione po zmianach. Padding sekcji: 64, 80, 96, 160. W komponentach 102 wartości „10” i 35 ułamków przeniesione na siatkę |
| `fixed-element-offset` | Stały pasek nawigacji nie może zasłaniać treści pierwszej sekcji | Spełnione. Każde hero rezerwuje co najmniej 80 px, czyli wysokość headera |
| `whitespace-balance`, `visual-hierarchy` | Odstęp grupuje i rozdziela | Spełnione. Trzy poziomy: 16 w bloku nagłówka, 48 do treści, 96 na krawędzi sekcji |
| `container-width` | Jedna szerokość treści | Spełnione. 1280 px wszędzie, 12 sekcji o szerokości 1438 lub 1436 wyrównanych do ekranu. Wyjątek: Pricing 1120 |
| `touch-spacing` | Co najmniej 8 px między celami dotyku | Spełnione dla grup przycisków i linków. Wyjątek: zakładki mają odstęp 4 px. Zostawiłem, bo to jeden segmentowany przełącznik, a każda zakładka ma 48 px wysokości |
| `touch-target-size`, `web-target-size` | 44 px dotyk, 24 px wskaźnik | Przyciski 48, linki 26. Bez zmian |
| `line-length-control` | 60–75 znaków w wierszu | Niespełnione w 12 miejscach: akapity o szerokości 733–840 px. Nie zmieniałem, bo to szerokość tekstu, nie odstęp. Poprawka: maksymalna szerokość opisu ok. 640 px |
| `breakpoint-consistency` | Stałe punkty przełamania | Zmienne mają tryb Mobile, makiet mobilnych nie ma. Wartości Mobile nieprzetestowane |
| `horizontal-scroll` | Brak treści poza ekranem | Instancja headera ma 1920 px na ekranie 1440. Nie ruszałem headera |

**Wykonanie**

| Krok | Zakres |
|---|---|
| 7 zmiennych `spacing/*` w `Semantic`, tryby Desktop i Mobile | `section/x`, `section/y`, `section/y-compact`, `section/gap`, `hero/top`, `header-offset`, `section/y-under-nav` |
| Padding w komponentach sekcji | 33 warianty podpięte, 19 ze zmianą wartości |
| Padding na ekranach hi-fi | 86 sekcji podpiętych, 23 ze zmianą wartości, w tym 12 luźnych ramek |
| Szerokość sekcji | 12 sekcji wypełnia szerokość ekranu |
| Odstępy w komponentach | 395 podpięć: 196 tej samej wartości, 102 razy „10” (odstęp na 8, padding na 12), 35 ułamków, 62 z zewnętrznej biblioteki na lokalne |

Stan po zmianie na 86 sekcjach ekranów:

| Wzór | Góra / dół | Sekcje |
|---|---|---:|
| Standard | 96 / 96 | 50 |
| Wąski pas | 64 / 64 | 12 |
| Hero z breadcrumbem | 80 / 96 | 10 |
| Hero Home | 160 / 96 | 1 |
| Pod menu kotwic | 160 / 96 | 2 |
| Stopka | 64 / 0 | 11 |

Wysokość ekranów po zmianie: Home 5739 (było 5547), Kurs roczny 8494 (8270), O szkole 4691 (4531), pozostałe o 32 do 97 px więcej.

Zmiany wartości w komponentach: Hero Centered dół 128 na 96; Media split, Instructor, Career paths, School intro, Funding overview i opinie z 64/64 na 96/96; Section / List z 32/64 na 96/96; CTA Dark z 64/96 na 96/96. Badge jest o 2 px węższy (odstęp 10 na 8). Tekst w polach formularza ma wcięcie 12 zamiast 10.

Nie ruszałem: headera i mega menu, odstępów między kolumnami w sekcjach dwukolumnowych, wartości 2 px (odstępy przy gwiazdkach i polach wyboru), wartości 56 i 60 (są na siatce 4 px, ale nie mają zmiennej). `spacing/section/gap` jest utworzona, ale nie podpiąłem jej automatycznie, bo w wielu sekcjach ten sam odstęp jest odstępem kolumn.

### 14.3 Zmienne

Wprowadzone w `Semantic`. Warstw nie przepinałem, więc wygląd zmienił się tylko tam, gdzie warstwa już korzystała ze zmiennej, której wartość się zmieniła.

| Działanie | Liczba | Co |
|---|---:|---|
| Zmiana nazwy (to samo ID) | 6 | `bg/page` na `bg/body`, `bg/muted` na `bg/alternate`, `text/muted` na `text/secondary`, trzy zmienne przycisku secondary |
| Zmiana wartości | 21 | `text/primary` neutral/950, `text/inverse` i `icon/inverse` white, `border/default` neutral/200, `rating/fill` amber/600, krawędzie pól, wartości przycisków ze wzorca |
| Nowe | 16 | `bg/on-gradient`, `bg/on-gradient-hover`, `gradient/start`, `middle`, `end`, `input/control-checked-hover`, 10 zmiennych przycisków |
| `shadcn`, tryb Light | 18 | Każda zmienna wskazuje teraz na Twoją zmienną z `Semantic` (tabela w rozdz. 12). Tryb Dark bez zmian |
| Styl gradientu | 1 | Nazwa `bg/gradient`, trzy stopy podpięte pod `color/gradient/*` |

Co zmieniło się na ekranach od razu:
- **Tekst główny:** #0A0A0A zamiast #171717, także w warstwach podpiętych pod `shadcn/foreground`.
- **Tekst i ikony na ciemnym tle:** czysta biel.
- **Gwiazdki oceny:** ciemniejsze złoto #B85F02.
- **Stare przyciski na gradiencie** (podpięte pod dawne zmienne inverse): odcień magenta/100 zamiast bieli.

Czego ten krok jeszcze nie daje:
- **Przyciski, karty, akordeon:** nadal biorą kolory wprost z `Primitive`. Nowe zmienne przycisków istnieją, ale komponent `button` nie jest pod nie podpięty.
- **Input, Checkbox i część sekcji:** nadal biorą kolory z zewnętrznej biblioteki, więc zmiana krawędzi pól nie jest tam widoczna.
- **Zmienne wycofane (70) oraz kolekcje `shadcn` i `Buttons`:** nadal istnieją. Znikną po przepięciu warstw i Twojej akceptacji listy.
- **Role zaokrągleń** (`radius/card` itd.): nie utworzyłem. Zaokrąglenia są podpięte pod `radius/*` z `Primitive`, tak jak dotąd.

W `Semantic` jest teraz 177 zmiennych kolorów. Docelowe 107 będzie po wycofaniu.

### 14.4 Następny krok

Przepięcie warstw w komponentach źródłowych na `Semantic` (rozdz. 12, tabela „Co omija Semantic”): przyciski, karty według reguły tła, pola formularza z zewnętrznej biblioteki na lokalne, `shadcn` w listach i sekcjach. Dopiero wtedy reguła kart i nowe kolory pól będą widoczne na ekranach.

### 14.5 Przepięcie warstw na zmienne i reguła kart (2026-11-17)

| Krok | Zakres |
|---|---|
| Reguła kart w komponentach | Card / Course, Card / Teacher, Card / Review, Card / Feature, Card/gallery: tło `bg/alternate`, bez ramki, cień `shadow/md` tylko w hover |
| Właściwość tła | `Card` i `Card / Highlight` (dawniej druga „Card”): `Background = Grey / White / On gradient` |
| Akordeon | Jasny: `bg/alternate`, cień tylko w hover. Ciemny: `bg/on-gradient`, hover `bg/on-gradient-hover` |
| Luźne karty | 16 ramek w sekcjach i na ekranach (karty formularzy, cen, statystyk) według reguły |
| Pasek pod hero | 4 karty z tłem `bg/on-gradient` i białym tekstem jako nadpisanie w Section / Social proof. Zmiana wariantu kasowała treść kart na ekranach, więc została cofnięta |
| Pola formularza | Input, Textarea, Checkbox, Radio, Select, Switch: 198 kolorów, 220 pól typografii, 24 kolory focusu, 24 style tekstu z zewnętrznej biblioteki na lokalne. 8 instancji zewnętrznego Checkboxa zamienionych na lokalny |
| Przyciski | `button` i `Button Icon`: 394 kolory na zmiennych `component/button/*`, focus na `color/ring` i `color/ring-inverse` |
| Komponenty źródłowe | 328 kolorów z `shadcn`, zewnętrznej biblioteki, `Primitive` i wycofanych zmiennych (linki, nawigacja, breadcrumb, karty, pola) przepiętych na role `Semantic` |
| Nadpisania na ekranach | Ok. 2700 warstw w instancjach przepiętych tak samo |

Weryfikacja: zrzuty Home, Kontakt i Kurs roczny; żadna interakcja prototypu nie wskazuje na nieistniejący element.

Zostało:
- Ok. 140 kolorów `Primitive` celowo bez zmian: logotypy (turkus w pasku logo), nieaktywne Tabbed panel i Blog list, strona dokumentacji Tabs.
- Ikony `20/check` w Checkboxie i komponenty Body / Step, Art-icon nadal pochodzą z zewnętrznej biblioteki (to komponenty, nie zmienne).
- Ghost na gradiencie wskazuje już na `Semantic`; kolekcja `Buttons` nie ma żadnych użyć.
- Usunięcie wycofanych zmiennych i kolekcji `shadcn` oraz `Buttons` czeka na akceptację listy.

### 14.6 Jeden kolor — jedna zmienna, opisy (2026-11-17)

- **Przycisk secondary:** ramka, tekst i ikona mają ten sam kolor, więc korzystają z jednej zmiennej: `component/button/secondary/content/default` (magenta/500) i `component/button/secondary-inverse/content/default` (magenta/100). Powstały ze zmiany nazwy `…/text/default` (te same ID). 52 ramki przepięte z `…/border/default`, które są teraz wycofane.
- **Opisy:** 85 zmiennych `Semantic` ma opis zastosowania (tabela zastosowań `color/*`). 18 nieużywanych zmiennych ma opis „Wycofana — nieużywana, do usunięcia po akceptacji”.
- **`text/on-brand`:** 5 aliasów (3 kolory kategorii, 2 badge'e) wskazuje teraz na `text/inverse`, więc zmienna nie ma już żadnych odwołań.

### 14.7 Usunięcia i kontrola powtórzeń (2026-11-17)

- **Usunięte kolekcje:** `shadcn` (18 zmiennych) i `Buttons` (2). Przedtem przepiąłem ostatnie odwołania: 29 warstw (Stare, Icony, Link) i 6 aliasów.
- **Usunięte zmienne `Semantic`:** 18 oznaczonych jako wycofane oraz 44 zdublowane zmienne komponentów z zerem odwołań: `component/link/primary/*`, `link/tertiary/*`, `link/secondary-inverse/*` (poza disabled), `nav-link/*`, `breadcrumb/*`, `anchor-nav/*`, `accordion/*`, `card/*`, 7 zmiennych `input/*`, `button/primary/bg/disabled`, `button/primary/text/disabled`, `button/primary-inverse/text/disabled`, `badge/white/border`.
- **Stan po usunięciu:** dwie kolekcje, `Primitive` (337) i `Semantic` (182, w tym 115 kolorów). Żadna warstwa nie wskazuje na usuniętą zmienną.
- **Badge `outline, color=white`:** ramka i tekst mają jedną zmienną `component/badge/white/fg`, tak jak przycisk secondary.
- **Zostawione, bo są w użyciu:** `component/link/secondary/*` (turkusowy wariant Link, „old”), `link/secondary-inverse/disabled`, `button/secondary/disabled`, `button/secondary/bg` (strona Stare), `button/primary-inverse/bg/disabled` (zakładki w Funding / Panel), `button/secondary-inverse/text/disabled` i `border/disabled` (strzałki karuzeli).

Kontrola „jeden kolor w dwóch zmiennych w tym samym elemencie”: zostało 6 przypadków, wszystkie celowe.
- **Input, Textarea, Select (hover i filled):** krawędź `input/border-hover` i placeholder `text/secondary` mają dziś ten sam #404040, ale to różne role. Zmiana koloru krawędzi nie może zmieniać tekstu.
- **CTA final Dark:** białe tło przycisku `bg/body` i biały tekst `text/inverse` to różne elementy.

---

## 15. Uproszczenie grupy `color/` (propozycja)

Dziś `color/` ma 42 zmienne w 8 podgrupach (bg, text, border, icon, brand, ring, rating, gradient) plus 16 kolorów kategorii. Ten sam kolor ma kilka nazw: magenta/500 to `text/brand`, `text/link`, `icon/brand` i `brand/primary`. Projektant musi wiedzieć, której użyć, choć wynik jest identyczny.

Zasada: **jeden kolor, jedna nazwa**. Grupa nazywa rolę koloru, nie miejsce użycia. Ikona bierze kolor tekstu, link bierze kolor marki.

### Docelowo: 25 zmiennych w 6 grupach

| Grupa | Zmienne | Wartość | Zastosowanie |
|---|---|---|---|
| `bg` | `body` | white | Strona, sekcja, pole, biała karta |
| | `alternate` | neutral/100 | Karta, sekcja naprzemienna |
| | `on-gradient` | white 15% | Karta na gradiencie |
| | `on-gradient-hover` | white 25% | Hover na gradiencie |
| | `inverse` | neutral/950 | Małe ciemne elementy |
| `text` | `primary` | neutral/950 | Tekst i ikony |
| | `secondary` | neutral/700 | Opisy, metadane |
| | `inverse` | white | Tekst i ikony na gradiencie |
| | `disabled` | neutral/400 | Wyłączone elementy |
| `brand` | `default` | magenta/500 | Link, akcent, ikona brandowa, zaznaczenie |
| | `hover` | magenta/600 | Hover linku, bieżąca strona |
| | `active` | magenta/700 | Link wciśnięty |
| | `subtle` | magenta/50 | Podświetlenie (hover ghost, checkbox) |
| | `muted` | magenta/100 | Tło kafelka ikony |
| | `secondary` | teal/500 | Dekoracje |
| `border` | `default` | neutral/200 | Separator, linia |
| `status` | `error` | red/700 | Tekst, ikona i krawędź błędu |
| | `success` | green/600 | Potwierdzenie |
| | `warning` | amber/700 | Ostrzeżenie |
| | `info` | teal/800 | Informacja |
| `focus` | `default` | teal/700 | Pierścień focus |
| | `inverse` | teal/200 | Focus na gradiencie |
| `gradient` | `start`, `middle`, `end` | magenta 700 / 900 / 950 | Stopy stylu `bg/gradient` |

### Co się łączy

| Teraz | Docelowo |
|---|---|
| `text/brand`, `text/link`, `icon/brand`, `brand/primary` | `brand/default` |
| `text/link-hover` | `brand/hover` |
| `text/link-active` | `brand/active` |
| `bg/brand-subtle` | `brand/subtle` |
| `icon/bg-brand` | `brand/muted` |
| `icon/primary` | `text/primary` |
| `icon/inverse` | `text/inverse` |
| `text/error` (red/700), `border/error` (red/600) | `status/error` (red/700). Krawędź błędnego pola minimalnie ciemniejsza |
| `text/success`, `warning`, `info` | `status/*` |
| `ring`, `ring-inverse` | `focus/default`, `focus/inverse` |

### Co wychodzi z `color/` do grup komponentów

| Teraz | Docelowo | Powód |
|---|---|---|
| `bg/error`, `success`, `warning`, `info`, `border/*-subtle` (8) | `component/alert/*` | Używa ich tylko Alert |
| `rating/fill`, `rating/empty` | `component/rating/*` | Używa ich tylko ocena |
| `category/*` (16) | `category/*` (osobna grupa) | Kolory kursów, nie role interfejsu |
| `brand/tertiary` | Usunięta | 0 użyć, kolor zostaje w `Primitive` |

### Wykonanie

1. Zmiany nazw z zachowaniem ID tam, gdzie zmienna przechodzi 1:1 (np. `ring` na `focus/default`).
2. Przy łączeniu warstwy przepięte na zmienną docelową, potem usunięcie zdublowanej.
3. Zmienne komponentów (`component/input/control-checked` i inne) wskazują aliasem na nowe nazwy.
4. Kontrola: zero odwołań do usuniętych zmiennych, zrzuty ekranów, interakcje prototypu.

Jedyna zmiana widoczna na ekranach to ciemniejsza o jeden odcień krawędź błędnego pola.

### 14.8 Tła według zasad shadcn (2026-11-17)

Wprowadzone w Figmie. Szczegóły i mapowanie na Tailwind: [colors-figma-tailwind.md](colors-figma-tailwind.md), rozdz. 1.
- `bg/body` na `bg/background`, `bg/alternate` na `bg/muted`, `bg/brand-subtle` na `bg/accent` (te same ID).
- Nowe `bg/card` (neutral/100) i `bg/popover` (white). Karty i akordeon na `bg/card`, mega menu i lista rozwijana na `bg/popover`.
- Tekst bez zmian. Wygląd ekranów bez zmian.

### 14.9 Bez grupy `color/brand` (2026-11-17)

Kolor marki żyje w zmiennych komponentów, więc grupa `color/brand` została usunięta (`primary`, `secondary`, `tertiary`).
- **Aliasy komponentów** wskazują wprost paletę: `button/primary/bg/default`, `button/secondary/bg/hover`, `badge/important/accent`, `input/control-checked` na magenta/500, `badge/info/accent` na teal/500.
- **Dekoracje sekcji** (19 warstw: rozmyte koła na gradiencie, wektory w CTA i Hero) mają nowe zmienne `component/decoration/primary` (magenta/500) i `component/decoration/secondary` (teal/500).
- **Ikony** (Art-icon, znacznik listy, 8 warstw) korzystają z `color/icon/brand`.
- Propozycja z rozdz. 15 (grupa `brand` z odcieniami hover i active) jest nieaktualna: stany należą do zmiennych komponentów.

### 14.10 Porządek w grupie `color/` (2026-11-17)

Zmiany nazw w Figmie, te same ID, wygląd bez zmian:
- **Alert:** `color/bg/error|success|warning|info` i `color/border/*-subtle` na `component/alert/<status>/bg` i `/border` (8).
- **Ocena:** `color/rating/*` na `component/rating/*` (2).
- **Kategorie kursów:** `color/category/*` na osobną grupę `category/*` (16).

Grupa `color/` ma teraz 30 zmiennych: `text` (12), `bg` (8), `border` (2), `icon` (4), `ring` i `ring-inverse` (2), `gradient` (3). Tekst bez zmian, zgodnie z decyzją.

### 14.11 Komponenty zdjęć bez ramki (2026-11-27)

**Wzorzec:** komponent zdjęcia to jedna warstwa. Zdjęcie jest wypełnieniem samego komponentu w trybie `Fill` (w kodzie `object-fit: cover`), bez prostokąta w środku. `Clip content` jest włączone, a narożniki podpięte pod `radius/none`. Zaokrąglenie ustawia się na instancji przez zmienną `radius/*`: zostaje przy podmianie zdjęcia we właściwości „Zdjęcie”, więc nie trzeba wariantów radius. Zdjęcie zmienia się podmianą instancji, nie wypełnieniem.

**Problem:** komponent był ramką z prostokątem `image` w środku. Radius ustawiony na instancji nie zaokrąglał zdjęcia (`clip` wyłączony), zdjęcie trzeba było wybierać w głąb, a pięć zdjęć w trybie `Crop` rozciągało się po zmianie proporcji instancji.

**Wykonane:**
- 71 komponentów spłaszczonych: 56 `media/*`, 14 `Gallery uczniow/*`, `image` (teacher). Usunięte 67 wewnętrznych prostokątów; 4 komponenty (`workspace-laptop-typing`, `workspace-hands-laptop`, `color-swatches-plans`, `3d-logo-cube`) miały już dobrą budowę.
- Usunięte niewidoczne wypełnienia pod zdjęciem (szare `#D9D9D9`, ukryte białe, zdjęcia przykryte innym zdjęciem) w 20 komponentach. Wszystkie zdjęcia to JPG bez przezroczystości, więc wygląd bez zmian.
- `color-loupe`, `print-press-roller`, `ui-design-system`, `workspace-ipad-color-theory`, `workspace-laptop-website-builder`: kadr z trybu `Crop` wypalony w nowym pliku zdjęcia, tryb `Fill`. Kadr jak wcześniej; `color-loupe` i `print-press-roller` nie są już rozciągnięte poziomo (ok. 18%).
- Instancje: 15 instancji `workspace-laptop-code` (zakładki Funding/Tabbed panel, Split old, 3 w usuniętych komponentach) miało nadpisane puste wypełnienie, które ukryłoby zdjęcie i blokowało podmianę. Nadpisania wyczyszczone, przywrócone nazwa `media`, cień `shadow/md` i szerokość Fill. `Gallery uczniow/6` na stronie Card: zaokrąglenie dolnych narożników (`radius/3xl`) przeniesione z warstwy `image` na instancję. Lista bloga (Deskotop): zdjęcie wklejone jako wypełnienie zamienione na komponent `media/ui-screens-laptop`. Strona Stare: 2 zagnieżdżone instancje w kopiach usuniętego `Section / Hero` dostały zdjęcie jawnie, bo nadpisania zagnieżdżonego nie da się wyczyścić pojedynczo.
- Kontrola: 71/71 komponentów bez warstw w środku, 197/197 instancji dziedziczy zdjęcie, zrzuty kontekstów (Hero Home, zakładki, karta galerii, lista bloga) bez zmian wyglądu.

**Otwarte:** zamknięte w 14.12 (usunięte portrety, `Aspect Ratio`, nazwy kadry i portfolio).

### 14.12 Bez `Aspect Ratio`, kadra i portfolio (2026-11-27)

**`Aspect Ratio` usunięty** (zestaw desktop/mobile i luźna instancja na stronie zasobów). W 20 miejscach zastąpiło go samo zdjęcie z blokadą proporcji 4:3: 624×468 na desktopie (6 z 12 kolumn siatki), 328×246 na mobile. Dotyczy sekcji `Section / Hero` (Home, Course), `Hero / Mobile` (Home, Course), `School intro` i `/ Mobile`, `Career paths` i `/ Mobile`, `Media split` (Learning outcomes), `Media split / Instructor` i `/ Mobile` oraz nienazwanego zestawu `Frame 1000004017` na Deskotop (6 wariantów). Każda z tych sekcji ma teraz własną właściwość „Zdjęcie” (podmiana instancji). Cień `shadow/md` w Hero Course zachowany. Na ekranach zdjęcia były domyślne poza Hero Course z `people-team-color-swatches` na jednym ekranie Deskotop (przywrócone); drugi taki ekran (`6511:53975`) zniknął z pliku w trakcie pracy.

**Kadra** (sekcja `teacher` → „Kadra”): 7 portretów `media/teacher-<imię-nazwisko>` z wymyślonymi imionami: `anna-zielinska`, `ewa-kowalczyk`, `magdalena-lis`, `karolina-mazur`, `tomasz-kaczmarek`, `piotr-wisniewski`, `jakub-nowicki`. Zastąpiły 5 usuniętych `media/people-portrait-*` (puste awatary w `Hero` → `Centered proof`, karta osoby, Instructor, 8 nadpisań na ekranach). Kadr `magdalena-lis` z trybu `Crop` wypalony w pliku.
- 36 kart w `Section / List / Teachers` (6, 12, 18) ma różne wymyślone imiona i portret zgodny z płcią roli; wcześniej wszystkie miały „Anna Zielińska” i ten sam portret mężczyzny. Pierwsze karty mają imiona zgodne z nazwami portretów, dalsze nowe imiona z powtórzonymi portretami. Ekran z `Section / List / Kadra` na Deskotop: 7 nadpisanych zdjęć dopasowanych do kart.
- Karta osoby: domyślny portret `teacher-anna-zielinska` pasuje do domyślnego podpisu „Anna Zielińska”; właściwość `Instance` nazwana „Zdjęcie”. Instructor („mgr Alina Dziura”): portret kobiety `teacher-magdalena-lis` (wcześniej mężczyzna).

**Portfolio** (sekcja `portffolio` → „Portfolio”): `Gallery uczniow/*` → `media/portfolio-<opis>`: `3d-shopping-basket`, `3d-illustrator-ui`, `abstract-pink-waves`, `3d-red-cubes`, `3d-pink-landscape`, `3d-inflatable-sofa`, `3d-cartoon-house`, `web-landing-page`, `3d-green-glass-logo`, `3d-art-lettering`, `3d-purple-sculpture`, `3d-typography-monitor`, `3d-abstract-shape`, `3d-design-monitor`.

**Lista „Zdjęcie”** w nowych właściwościach oraz w `Funding / Panel`, `Blog list / Article row` i karcie osoby: 77 zdjęć alfabetycznie (56 `media/*`, 7 `teacher`, 14 `portfolio`).

**Otwarte:**
- Właściwość nazywa się „Zdjęcie”, jak w istniejących sekcjach, a `figma/figma-nazewnictwo.md` każe nazywać właściwości po angielsku w ASCII. Do decyzji: zostawić czy zmienić wszędzie na `image`.
- Imię i nazwisko na karcie osoby to nadpisanie warstwy `title`, bez właściwości tekstowej (rola ma `role`).
- `Frame 1000004017` na Deskotop to nienazwany zestaw komponentów.

### 14.13 Listy i sekcje sterowane zmiennymi (2026-11-28)

Naprawione trzy rodziny: `List / Courses` (14 stanów), `List / Teachers` (7) i `List / Gallery` (8). Sekcje nadrzędne to `Section / List / Courses` (dotychczasowy komponent), `Section / List / Teachers` i `Section / List / Gallery`. Każda udostępnia `heading`, `description`, widoczność nagłówka/opisu oraz zagnieżdżoną listę. [Podgląd trzech sekcji](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7645-40024).

W kolekcji `Prototype`, w trybie `Default`, sześć istniejących zmiennych ma zachowane ID i uporządkowane nazwy:

| Grupa | `filter` (STRING) | `visible-count` (FLOAT) |
|---|---|---|
| `lists/courses/` | domyślnie `All` | domyślnie 6 |
| `lists/teachers/` | domyślnie `All` | domyślnie 6 |
| `lists/gallery/` | domyślnie `All` | domyślnie 6 |

`Filter` i `Cards` zagnieżdżonych instancji są podpięte do właściwej pary zmiennych. Filtr ustawia kategorię i początkową liczbę kart (maksymalnie 6); „Pokaż kolejne” przechodzi do następnej rzeczywistej liczby wyników. Na ostatnim stanie przycisk jest ukryty. Akcje zawierają też przejście do wariantu, aby działały samodzielne instancje list. Zmienne są wspólne dla instancji tej samej rodziny: kilka takich list w jednym prototypie współdzieli stan.

Poprawione liczniki, filtrowanie kategorii, zaznaczenie zakładek i trzykolumnowa siatka bez luk po ukrytych kartach. Kadra korzysta ze spójnego zestawu 18 istniejących osób; dodane cztery brakujące warianty kategorii. Galeria ma 14 prac; cztery puste karty pozostają ukryte. Na istniejących ekranach kadry i galerii podmienione źródła sekcji na odpowiednie komponenty.

Zgodnie z poleceniem właściciela niczego nie usunięto. Wszystkie 918 wcześniejszych elementów objętego naprawą obszaru nadal istnieją. Kolekcja `Prototype` zachowała 50 zmiennych; 36 dawnych booleanów kursów uporządkowano pod `legacy/Kursy/`. Trzy wcześniejsze zmienne widoczności z `Semantic` pozostają w pliku, ale nie sterują już kartami naprawionych list.

Kontrola: 29/29 stanów przełącza się po zmianie rzeczywistych zmiennych; sprawdzone 172 akcje zakładek i przycisków, liczby i treści kart, wiązania instancji oraz wygląd trzech sekcji. Po kontroli przywrócono wartości `All` i 6. Dotyczy komponentów desktopowych; wersje mobilne poza zakresem tej naprawy.

### 14.14 Galeria 6/16 i Lightbox (2026-11-29)

Aktualizacja galerii zastępuje opis jej stanów z 14.13. Zachowane źródła `List / Gallery`, `Section / List / Gallery` i `Lightbox`. `Cards=6` oznacza Collapsed, `Cards=16` Expanded; przyciski „Pokaż więcej” i „Pokaż mniej” przełączają oba stany. Auto Layout Wrap układa trzy kolumny przy szerokości sekcji 1440 px i jedną przy Mobile 360; sekcja ma wysokość Hug. Filtry zachowane, kategoria Grafika 3D rozwija się z 6 do 9 pozycji.

W galerii jest 16 różnych zasobów: 14 dotychczasowych prac oraz istniejące `media/3d-glass-cube` i `media/3d-car-render`. Dwie dodatkowe pozycje mają podpis „Materiał przykładowy”, bez przypisania wymyślonego autora.

`Lightbox` udostępnia `image` (Instance swap), `author`, `category` i `Show logo`. Istniejący zestaw `Component 1` został wykorzystany jako 16 stanów `Photo=1…16`: dodano tylko cztery brakujące warianty. Każdy korzysta z instancji `Lightbox`, `Carousel / Pagination` i `Button Icon`. Po korekcie właściciela wszystkie 16 zdjęć używa Fill; poprzednie/następne przechodzi cyklicznie przez wszystkie zdjęcia, a licznik pokazuje `n / 16`. Dawne nadmiarowe warstwy pozostają ukryte; żadnej istniejącej warstwy nie usunięto podczas przygotowania galerii. Następnie właściciel usunął przycisk zamknięcia: powrót odbywa się przez kliknięcie przyciemnionego obszaru. Backdrop ma 20% krycia we wszystkich trzech ramkach overlay.

W `Prototype` zachowane `lists/gallery/filter` i `lists/gallery/visible-count`; dodane `lists/gallery/lightbox/index` (FLOAT, 1–16) i `lists/gallery/lightbox/viewport` (STRING, Desktop/Mobile). Miniatura ustawia indeks i wykonuje Open overlay; przejścia mają Dissolve 200 ms. Kliknięcie backdropu wykonuje wyłącznie Close, bez resetowania filtra i liczby kart. Po korekcie Fill potwierdzono 48/48 powiązań zdjęć w trzech instancjach podglądu oraz brak przycisku zamknięcia.

W obszarze `7698:89511` są przepływy `Gallery — Desktop` (1440×900) i `Gallery — Mobile` (360×800), po jednej wspólnej ramce overlay dla każdego rozmiaru. Istniejący ekran „Galeria” na stronie Deskotop ma jedną lokalną ramkę overlay, ponieważ odwołania do ramek z innej strony są usuwane z odziedziczonych interakcji. Wykorzystano tokeny `Semantic`; nie zmieniano współdzielonych źródeł przycisków i ikon.

Po zgłoszeniu marginesów przy zdjęciu 14/16 wykryto dodatkową przyczynę: 12 komponentów zdjęć portfolio miało blokadę `targetAspectRatio=390:224`. Mimo wypełnienia Fill warstwa zajmowała około 1017 px z dostępnych 1080 px. Odblokowanie zagnieżdżonych instancji przez API nie nadpisywało tej wartości; blokadę zdjęto w źródłach tych 12 mediów, zachowując ich rozmiary 720×414. Kontrola 48 stanów w trzech podglądach potwierdza teraz pokrycie całej dostępnej szerokości i wysokości, nie tylko wartość Fill. Zrzut docelowego overlaya ze zdjęciem 14 potwierdza brak jasnych pasów. Usunięto też identyczne, zdublowane reakcje otwierania w instancji listy na ekranie Galeria; wszystkie 7 stanów filtrów mają po jednym otwarciu na kliknięcie miniatury.

Walidacja przez API: 16 zdjęć, liczniki i oba kierunki nawigacji na Desktop i Mobile; 7 stanów filtrów i 16 zdjęć na istniejącym ekranie Galeria; liczby 6/16, wzrost wysokości i brak poziomego przepełnienia na Mobile 360. Po kontroli przywrócono `All`, 6 i indeks 1. Zrzuty potwierdzają układ i kontrast licznika. Odtwarzacz Prototype nie został przeklikany: host dostępu do przeglądarki jest niedostępny. Natywne ustawienia tła overlaya są tylko do odczytu w Plugin API, dlatego zamykanie poza panelem realizuje osobna warstwa Backdrop z akcją Close.

### 14.15 Instancje Tabs w listach (2026-11-29)

We wszystkich 28 wariantach `List / Courses` (14), `List / Teachers` (7) i `List / Gallery` (7) ręczne ramki `Tabs` zastąpiono instancjami istniejącego zestawu `5299:117852`, wskazanego przez właściciela w obszarze `6164:43163`. Nie powstał nowy zestaw komponentów ani nowe zmienne. Dotychczasowe ramki przeniesiono do ukrytej sekcji `Archive / Tabs frames / 2026-11-29` (`7812:19750`); żadnej warstwy nie usunięto. Dofinansowanie, rekrutacja i pricing nie były zmieniane.

Właściwość `active` odpowiada filtrowi danego wariantu listy. Przeniesiono etykiety, widoczność zakładek i 154 interakcje On click: ustawienie istniejących zmiennych `Prototype/lists/*/filter`, `visible-count` i zmianę wariantu listy. Galeria zachowuje Dissolve 200 ms. Instancje Tabs mają Auto Layout Wrap, szerokość Fill i wysokość Hug, z odstępem między rzędami powiązanym z `gap/2`. Na desktopie zakładki pozostają wyśrodkowane w jednym rzędzie; w galerii Mobile 360 mieszczą się w kontenerze 328 px, w trzech rzędach o łącznej wysokości 160 px.

Kontrola zapisanych komponentów: 28/28 wariantów, 154/154 interakcje zgodne z poprzednią konfiguracją, etykiety i aktywne zakładki poprawne. Przełączenie istniejących zmiennych w 28 stanach na ekranach Desktop potwierdziło dobór właściwego wariantu listy i aktywnej zakładki; po kontroli przywrócono `All` i 6. Zrzuty potwierdzają galerię desktop/mobile oraz wybrane stany kursów i kadry. Na stronie Mobile nie znaleziono pozostałych ramek o dokładnej nazwie `Tabs`.

Przy sprawdzaniu galerii wykryto odwołania miniatur do overlayów na stronie Sections. Przywrócono otwieranie lokalnego overlaya `7730:31213` na ekranie Galeria: 44 użycia miniatur w siedmiu stanach filtrów. Cztery odziedziczone podwójne reakcje ujednolicono; ponowny odczyt potwierdził jedno otwarcie i właściwy indeks zdjęcia we wszystkich 44 użyciach. Kontrola przez API i zrzuty nie zastępuje testu kliknięć w odtwarzaczu Prototype — host przeglądarki pozostawał niedostępny.

### 14.16 Prototyp Contact form (2026-11-30)

Po akceptacji właściciela podłączono istniejące 20 wariantów `Contact form` (`7518:20900`): `general`, `course-annual`, `course-short`, `business` × `default`, `error`, `sending`, `failed`, `success`. Nie dodano pól ani wariantów komponentu. Zachowano kolejność pól, ich wymagalność, treść zgód oraz istniejące komponenty UI i kolory Semantic. Wprowadzono zaakceptowaną podpowiedź Firma, podsumowanie „Uzupełnij lub popraw: {lista pól}” i „Wyślij ponownie”. Link w zgodzie prowadzi do `https://publishingschool.pl/polityka-prywatnosci/`.

W istniejącej kolekcji `Prototype` dodano 76 zmiennych w `forms/{type}/`: wartości i stany pól, widoczność błędów wymaganych pól, stan zgody, podsumowanie i jednorazową symulację awarii `fail-next-send`. Wartości pól są wspólne dla stanów danego typu; przejścia ich nie zerują. Kliknięcie pola wstawia przykładową wartość. Submit sprawdza wymagane pola i zgodę; wybrany termin nie jest traktowany jako błąd. Po 1 s stan `sending` przechodzi do `success` lub jednorazowo do `failed`; ponowienie zachowuje dane. Zmiany stanu używają Dissolve 200 ms. `R` przywraca pusty formularz.

Na stronie Sections utworzono obszar `Contact form / Prototype review` (`7871:61172`), launcher `7871:61173` z trzema scenariuszami dla każdego typu oraz pięć podglądów z instancjami: cztery desktopowe i general Mobile 360. `Esc` z podglądu wraca do scenariuszy. Listy Termin i Temat używają istniejącego `Select / Item`; temat ma siedem opcji zgodnych z dokumentem „Dla firm”. Dwa overlaye źródłowe (`7871:61732`, `7871:61740`) i dwie lokalne kopie na Desktop (`7884:88131`, `7884:88133`) obsługują odpowiednio podglądy i użycia na stronach. Wybór ustawia wartość i zamyka listę; `Esc` również ją zamyka. W API położenie overlaya jest tylko do odczytu, dlatego listy otwierają się centralnie, a nie pod polem.

Walidacja: 137/137 kontroli zapisanych warunków i powiązań, wykonanych przez interpreter odczytanych z Figmy reakcji. Obejmują brakujące pola, zgodę, poprawianie błędów, sukces, awarię, ponowienie, zachowanie danych i reset. Sprawdzono podglądy wizualne Desktop i Mobile, poprawiono zawijanie tekstów pomocniczych. To nie jest test kliknięć w odtwarzaczu: host przeglądarki pozostaje niedostępny. Prototyp nie przyjmuje dowolnego tekstu ani nie wysyła wiadomości; realna walidacja i wysyłka należą do implementacji strony.

Końcowy odczyt potwierdził zachowanie wszystkich 20 wariantów i kolejności pól, identyczną treść 16 zgód z aktywnym linkiem oraz przywrócenie 76 wartości początkowych po testach. W 6/6 użyciach list (default/error/failed na Desktop) zapisano dokładnie jedno otwarcie właściwego lokalnego overlaya; usunięto powielone reakcje odziedziczone między stanami.

**Otwarta poprawka wymagająca odpowiedzi właściciela:** tekst błędu w źródłowym `Input / invalid` (`6726:45066`) nie ma powiązania `characters` → `helper-text#58:18`. Zmiana wariantu przywraca tekst „Podaj poprawny adres e-mail.” także dla imienia i telefonu, mimo poprawnych wartości property w formularzu. Lokalne nadpisania nie utrzymują się po zmianie stanu. Przygotowana poprawka: połączyć istniejącą właściwość i włączyć zawijanie tekstu błędu, bez nowego komponentu ani zmiany stylów. Zapytano o wyjątek od ograniczenia „nie zmieniaj komponentów i Design Systemu”; źródłowy Input pozostaje bez zmian do odpowiedzi.

### 14.17 Odstępy sekcji na desktopie (30.11.2026)

Zakres: 11 ekranów z sekcji „Desktop / 1440 px”, bez bloga i mobile. Niczego nie usunięto ani nie przeniesiono.

| Odstęp | Wartość | Zmienna |
|---|---:|---|
| Nadtytuł → tytuł → opis | 16 | `gap/4` |
| Karty, kolumny, treść → przycisk | 32 | `gap/8`, `size/8` |
| Nagłówek sekcji → treść | 48 | `padding/section/gap` (mobile 32) |
| Biała sekcja → biała sekcja | 96 | 48 + 48, `padding/12` po obu stronach |
| Biała sekcja przy gradiencie | 96 | `padding/section/y` |
| Pod menu kotwic | 160 | `padding/section/y-under-nav` |
| Ostatnia sekcja → stopka | 96 + 64 | `padding/section/y`, `padding/section/y-compact` |
| Okruszki → treść hero | 56 | bez zmiennej, celowo: 80 + 24 + 56 = 160 jak na Home |

- Wartości zależne od sąsiada (48 albo 96) są ustawione na ekranach, wartości wewnętrzne w komponentach.
- `Section / CTA final` na 6 ekranach i listy kart w krokach (Rekrutacja, Dofinansowanie) mają wysokość Hug zamiast stałej.
- O nas, Kadra i Prace: sekcja ma gap 32, a blok nagłówka dodatkowe 16 na dole, razem 48.
- Sprawdzone: 41 z 41 styków białych sekcji = 96, 22 z 24 krawędzi przy gradiencie = 96, pozostałe 2 to miejsce pod menu kotwic (160). Liczba połączeń prototypu bez zmian.

Reguła dla kodu:

```css
.section { padding-block: 96px; }
.section--white:has(+ .section--white) { padding-bottom: 48px; }
.section--white + .section--white { padding-top: 48px; }
[id] { scroll-margin-top: 152px; } /* nagłówek 80 + menu kotwic 72; bez kotwic 80 */
```
