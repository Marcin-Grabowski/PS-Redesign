# Nazewnictwo w Figmie

Type: living
Status: in review

Plik: [PS-Lo-Fi](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi). Wprowadzone 03.11.2026.

## Zasada

Polski z ogonkami tam, gdzie nazwę czyta człowiek. ASCII, zwykle po angielsku, tam, gdzie nazwa staje się identyfikatorem w kodzie.

| Co | Jak nazywać | Przykład |
|---|---|---|
| Strony pliku (od 30.11.2026) | po angielsku, sama nazwa rodzaju komponentu, bez kropki i nawiasu | `Button`, `Anchor nav` |
| Status strony | po kropce na końcu: `· nowe`, `· do poprawy`, `· do zrobienia`, `· pusta` | `•   Paginacja (Pagination) · do poprawy` |
| Grupy stron (od 30.11.2026) | po angielsku, wielkimi literami z linią | `COMPONENTS ━━━━` |
| Separatory | `———` | |
| Sekcje (`SECTION`) na płótnie | `Sekcja: polska nazwa (nazwa z kodu)` | `Sekcja: Cennik (Pricing)` |
| Ekrany (ramki 1440) | po polsku, jak tytuł strony w serwisie | `Dofinansowanie`, `Kurs roczny / Grafika 3D` |
| Komponenty, właściwości, warianty | bez zmian: ASCII, angielski albo pojęcie domenowe bez ogonków | `button`, `variant=funding`, `State=Default` |
| Zmienne i style | bez zmian: ASCII, angielski | `color/text/muted`, `component/banner/bg/magenta-glow` |
| Warstwy eksportowane do plików | ASCII, małe litery, myślniki | `media/workspace-laptop-code` |

Nazwa z kodu w nawiasie pozwala projektantowi i programiście znaleźć to samo miejsce: projektant czyta „Przyciski”, programista szuka „Button”.

## Co zmieniłem (62 nazwy)

**Strony robocze:**
- `Work` → `Ekrany i sekcje`
- `Assets` → `Zasoby (logo, zdjęcia)`
- `Components` → `Komponenty robocze (stare)`
- `Layout design` → `Siatki i layout`

**Grupy stron:**
- `Components` → `KOMPONENTY`
- `Navigation` → `NAWIGACJA`
- `BASIC FORMS` → `FORMULARZE – PODSTAWOWE`
- `ADVANCED FORMS` → `FORMULARZE – ZAAWANSOWANE`
- `OVERLAYS` → `NAKŁADKI`

**Strony komponentów:**
- polska nazwa i angielska w nawiasie, np. `Alerty (Alert)`, `Akordeon (Accordion)`, `Etykiety (Badge)`, `Okruszki (Breadcrumb)`, `Pole wyboru (Checkbox)`, `Menu rozwijane (Dropdown)`;
- `[NEW]` → `· nowe`, a `do poprawienia` → `· do poprawy`;
- dublujące się strony oznaczone `– stary`/`– stare`: `Przełącznik – stary (Switch)` i `Okruszki – stare (Breadcrumb)`;
- puste strony oznaczone `· pusta`: `Karuzela (Carousel)` i `Linki (Link)`.

**Sekcje na stronie „Ekrany i sekcje”:**
- `PS lo-fi` → `Ekrany – lo-fi`, `Kursy roczne` → `Ekrany – kursy roczne`;
- `Section / Header` → `Sekcja: Nagłówek (Header)`;
- `Section / Social proof (v2)` → `Sekcja: Opinie i liczby (Social proof v2)`;
- `Section / Split (accordion, media)` → `Sekcja: Tekst + akordeon lub media (Split)`;
- `Section / CTA final` → `Sekcja: Wezwanie do działania (CTA final)`;
- `Section / Funding tabs` → `Sekcja: Dofinansowanie – zakładki (Funding tabs)`;
- i tak samo pozostałe (Hero, Menu kotwic, Cennik, Lista zapisów, Lista artykułów, Galeria, Stopka, Listy kursów i kadry);
- ramka `oferta dla firm` → `Oferta dla firm`.

## Czego nie ruszałem

- **Nazwy komponentów** (np. `Section / Hero – obraz`, `Cards / Card list`), właściwości i wariantów: to identyfikatory dla Code Connect i kodu.
- **Zmienne i style.**
- **Nazwy ekranów:** już były po polsku.

Linki do stron i ramek się nie zmieniają, bo Figma kieruje je po identyfikatorze, a nie po nazwie.
