# Reorganizacja design systemu

Type: living
Status: draft

Plik Figmy `KEeYXa2v9EHcMh95C4xxpc`, odczyt 30.11.2026. Etap 2 (strony) wykonany 30.11. Wzór: podział m3.material.io na Foundations, Styles i Components. Z Material bierzemy tylko architekturę stron; nazwy komponentów zostają jak w shadcn (decyzja 03.11).

## 1. Stan obecny

- 40 stron: 28 z treścią, 12 pustych nagłówków i separatorów.
- 104 komponenty i zestawy poza ikonami, zdjęciami i archiwum. Rozłożenie: Sections 28, Desktop 12, Mobile 18, Siatki 1, strony komponentów 45.
- Komponenty jednego rodzaju leżą na 2–3 stronach (np. Hero: Sections i Mobile). Input, Textarea i Field dzielą stronę, Rating leży na stronie Card.
- Brak stron Color, Typography, Spacing i Design tokens.
- Żaden z przenoszonych komponentów nie leży w auto layoucie i żadna sekcja nad nimi nie ma własnego trybu zmiennych. Tryb Mobile jest ustawiony na samych komponentach, więc przenosi się z nimi.
- Precedens: 10.11 przeniesiono 30 sekcji między stronami z zachowaniem instancji (`figma-strony-komponentow.md`).

## 2. Docelowe strony (61)

| Grupa | Strony | Skąd |
|---|---|---|
| START | Getting started | nowa; ramka `Index` ze strony Sections |
| FOUNDATIONS | Layout & grid, Elevation, Icons, Brand & media | zmiana nazwy: Siatki i layout 2, Cienie, Icony, Zasoby |
| | Color, Typography, Spacing & shape | nowe; plansze podpięte do istniejących zmiennych i stylów |
| DESIGN TOKENS | Design tokens | nowa; listy Primitive, Semantic, Prototype |
| COMPONENTS | Accordion, Alert, Anchor nav, Badge, Breadcrumb, Button, Button icon, Card, Carousel, Checkbox, Input, Link, List, Radio, Select, Separator, Switch, Tabs | istniejące, zmiana nazwy |
| | Field, Header, Rating, Textarea | nowe |
| SECTIONS | Lists | zmiana nazwy strony Sections |
| | Hero, Social proof, Cards, Media split, Text + accordion, Pricing, Funding, Enrollment, Reviews, Blog, CTA, Contact | nowe |
| SCREENS | Desktop, Mobile | bez zmian |
| ARCHIVE | Stare, Inne, Buttons / Brand — wzorzec | bez zmian |

Bilans: 49 stron z treścią (28 obecnych i 21 nowych) oraz 12 obecnych separatorów i nagłówków ze zmienioną nazwą. Żadna strona nie jest usuwana.

## 3. Przeniesienia (50 komponentów; 54 zostają)

| Strona docelowa | Komponenty | Skąd |
|---|---|---|
| Hero | `6440:44882`, `7047:21659` | Sections, Mobile |
| Social proof | `3844:10339`, `7017:91949` | Sections, Mobile |
| Cards | `6999:87544` | Mobile |
| Media split | `7706:19937`, `5385:17474`, `7051:22180`, `7017:91955`, `7051:36054` | Sections, Mobile |
| Text + accordion | `4625:19343`, `7051:22179` | Sections, Mobile |
| Pricing | `7655:52480`, `7688:20861`, `7055:26338` | Sections, Mobile |
| Funding | `6322:82891`, `7554:46175`, `7655:41354`, `7017:91954` | Sections, Mobile |
| Enrollment | `7648:35853`, `7655:40329`, `7328:23781` | Sections, Mobile |
| Reviews | `5550:20526`, `7151:47876`, `7017:92521` | Sections, Mobile |
| Blog | `5405:19032`, `5903:73478` | Sections |
| CTA | `4325:3347`, `7017:94521`, `7017:94393`, `7055:36704` | Sections, Mobile |
| Contact | `6440:44149`, `7518:20900`, `7051:22271` i sekcja `7871:61172` | Sections, Mobile |
| Lists | `7022:113596` | Mobile |
| Anchor nav | `5510:34598`, `7051:21744` | Sections, Mobile |
| Header | `6933:67000`, `6176:35337`, `3710:16199`, `6929:58365`, `6991:38281`, `6994:40654`, `6999:44379`, `6999:43354`, `6999:45796` | Desktop, Mobile |
| Rating, Field, Textarea | `6236:34984`; `5981:45989`; `6274:38878`, `6726:45074` | Card; Input |

Zostają: 8 komponentów na stronie Lists, 4 na Desktop (pkt 4.1), 42 na obecnych stronach.

## 4. Konflikty i zależności

1. **Menu i stopka.** `Header / Desktop / Default`, `Header / Desktop / Mega menu`, `Header / Desktop / Dropdown` i `Section / Footer` mają linki i nakładki do ramek na stronie Desktop. Figma łączy prototyp tylko w obrębie strony. Te 4 komponenty zostają na Desktop jako wyjątek.
2. **Galeria.** `List / Gallery` otwiera nakładki `7721:19075` i `7721:19122` (252 akcje). Dlatego strona Sections zostaje i zmienia nazwę na Lists; pakiet galerii się nie rusza, dwa punkty startowe zostają.
3. **Formularz.** `Contact form` i `Section / Contact` otwierają listy z sekcji `7871:61172` (7 akcji). Przenosimy je razem, w jednej tymczasowej sekcji. Punkt startowy „Contact form — scenariusze” trzeba ustawić na nowej stronie.
4. **Warianty sterowane zmiennymi.** Bez zmiany nazw właściwości i wartości w: Input, Textarea, Checkbox, Select, List / Courses, List / Teachers, List / Gallery, Component 1, Pricing / Annual payment, Funding / Paths panel, Enrollment / Panel. Wartość zmiennej musi być równa nazwie wariantu. Section / Pricing (`course`) traktujemy tak samo.
5. **Usunięte źródła.** 318 instancji na 19 ekranach i część komponentów ma źródło, którego nie ma na żadnej stronie. Tych źródeł nie da się przenieść; reorganizacja tego nie naprawia.
6. **Kolizje nazw.** `Card/gallery` i `Card / Gallery`, dwa `Input`, dwa `Textarea`, dwa `Carousel / Lightbox`.
7. **Błędne zestawy.** `Header / CTA` i `Carousel / Lightbox` (`5356:180630`) mają zdublowane nazwy wariantów; najpierw poprawa nazw.
8. **Smart Animate** paruje warstwy po nazwie, więc nazw warstw wewnątrz komponentów nie zmieniamy.
9. **Stare.** `Section / Funding / Panel` jest używany w 2 ukrytych panelach na O nas; strona zostaje bez zmian.
10. **Język.** Decyzja z 10.11: w tym pliku „Polska nazwa (EnglishName)”. Propozycja jest po angielsku, jak w A-Design-system; wymaga nowej decyzji.
11. **Linki.** Linki po node-id działają dalej. Zmienić trzeba link prototypu formularza w `figma-links.md` (zawiera `page-id` strony Sections).
12. **Niepewne.** Nie sprawdzono w praktyce, czy API zachowa akcje wskazujące ramki innej strony. Rozstrzyga pilotaż.

## 5. Nazwy

| Było | Będzie |
|---|---|
| `button` | `Button` |
| `Card/Default` | `Card / Teacher` |
| `Card/gallery` (używany) | `Card / Gallery` |
| `Card / Gallery` (0 użyć) | `Card / Gallery (legacy)` |
| `Input` `5979:45920`, `Textarea` `6274:38878` | `Input (legacy)`, `Textarea (legacy)` |
| `Carousel / Lightbox` `6287:98167` (0 użyć) | `Carousel / Lightbox (legacy)` |
| `Card / Highlight - mobile`, `Header / mobile` | `Card / Highlight / Mobile`, `Header / Mobile` |
| `Component 1` | `Lightbox / Viewer` |
| `test` | `Carousel / Reviews (legacy)` |
| `controls`, `soclal icon` | `Carousel / Controls`, `Social icon` |
| `wersj=jeden/dwa/important` | `version=one/two/important` |
| `Property 1…3` (Header / CTA, Header / Mega menu, Header / Menu toggle, Card / Gallery, Carousel / Controls) | nazwa roli: `state`, `type`, `breakpoint` albo `position` |
| `Version=Destkop`, `show-right]-icon` | `version=desktop`, `show-right-icon` |
| `Show badge`, `Show Link` itp. | `show-badge`, `show-link` (decyzja 03.11) |

Układ każdej strony: sekcja komponentów, sekcja Mobile (jeśli jest), sekcja „Legacy” (jeśli jest), istniejąca ramka „Dokumentacja”. Warianty w zestawie ustawione według osi: kolumny = stan, wiersze = wariant i rozmiar.

## 6. Etapy po akceptacji

| Etap | Zakres | Warunek przejścia |
|---|---|---|
| 0 | Wersja w historii pliku. Zapis stanu: instancje i ich źródła, akcje prototypu, powiązania zmiennych i stylów, zrzuty 19 ekranów | komplet danych |
| 1 ✓ | Pilotaż: Rating | zrobione 30.11, kontrola bez różnic (rozdz. 8) |
| 2 ✓ | Nowe strony, nazwy stron, separatory | 61 stron — zrobione 30.11 |
| 3 | Przeniesienia bez linków między ramkami | kontrola po każdej stronie |
| 4 | Pakiet formularza, potem części nagłówka | kontrola i kliknięcie prototypu |
| 5 | Nazwy komponentów i właściwości, kolejność wariantów | kontrola |
| 6 ✓ | Foundations ✓ 30.11; Design tokens ✓ 2.12 (4 plansze, wartości podpięte pod zmienne) | wartości ze zmiennych |
| 7 | `decisions.md`, `figma-links.md`, `figma-nazewnictwo.md`, `design-system.md` | `check_docs.py` |

Kontrola po każdym etapie: te same ID komponentów, ta sama liczba instancji i źródeł (w tym 318 usuniętych), te same cele akcji, te same powiązania zmiennych i stylów, zrzuty ekranów bez różnic. Różnica zatrzymuje pracę i jest cofana.

## 7. Wykonane 30.11: etap 2

Komponenty, zmienne, style i interakcje bez zmian. Zapis wersji w historii pliku przez API nie jest obsługiwany; cofnięcie stron: tabela niżej.

Uwaga do etapu 3: decyzja z 30.11 (mobile powstanie od nowa) zapadła po tej propozycji. 18 komponentów mobile zostaje na stronie Mobile, więc przenosimy 32 zamiast 50. Strona Cards będzie pusta do czasu powstania `Section / Cards` na desktop.

Nowe strony: Getting started `7993:21869`, Color `7993:21870`, Typography `7993:21871`, Spacing & shape `7993:21872`, Design tokens `7993:21873`, Field `7993:21874`, Header `7993:21875`, Rating `7993:21876`, Textarea `7993:21877`, Hero `7993:21878`, Social proof `7993:21879`, Cards `7993:21880`, Media split `7993:21881`, Text + accordion `7993:21882`, Pricing `7993:21883`, Funding `7993:21884`, Enrollment `7993:21885`, Reviews `7993:21886`, Blog `7993:21887`, CTA `7993:21888`, Contact `7993:21889`.

Nazwy i kolejność przed zmianą:

| # | ID | Nazwa |
|---|---|---|
| 1 | `6448:41306` | Sections |
| 2 | `367:11039` | Desktop |
| 3 | `6999:76806` | Mobile |
| 4 | `4327:3576` | Zasoby (logo, zdjęcia) |
| 5 | `4113:7361` | Stare |
| 6 | `4115:29781` | Inne |
| 7 | `4218:61559` | Icony |
| 8 | `6501:79810` | Siatki i layout 2 |
| 9 | `4218:61393` | •   Cienie (Shadow) |
| 10 | `4213:4896` | ——— |
| 11 | `4213:1661` | KOMPONENTY ━━━━━━━━━━━━ |
| 12 | `4213:1662` | •   Alert |
| 13 | `4318:4789` | •   Accordion |
| 14 | `4269:43023` | •   Anchor Nav (menu kotwic) |
| 15 | `4213:4897` | •   Badge - etykiety |
| 16 | `4269:14449` | •   Breadcrumb - Okruszki |
| 17 | `6163:33445` | •   Tabs |
| 18 | `4214:33439` | •   Card |
| 19 | `6501:61121` | •  Button |
| 20 | `6638:61115` | •  Button icon |
| 21 | `4224:68411` | •   Link |
| 22 | `4215:33747` | •   Carousel |
| 23 | `4213:33272` | •   Divider - (separator) |
| 24 | `4215:35681` | •   Listy (List) |
| 25 | `4517:19133` | •   Przełącznik (Switch) |
| 26 | `373:13001` | ——— |
| 27 | `4208:8226` | NAWIGACJA ━━━━━━━━━━━━ |
| 28 | `4208:2427` | ——— |
| 29 | `4205:50988` | FORMULARZE – PODSTAWOWE ━━━━━━━━━━━━ |
| 30 | `537:7300` | •  Input, Textarea, Field |
| 31 | `4205:48369` | •   Przycisk opcji (Radio) |
| 32 | `4205:46884` | •   Checkbox - Pole wyboru |
| 33 | `4205:50989` | ——— |
| 34 | `4205:50990` | FORMULARZE – ZAAWANSOWANE ━━━━━━━━━━━━ |
| 35 | `4205:39712` | •   Lista wyboru (Select) |
| 36 | `373:24264` | ——— |
| 37 | `4205:51177` | NAKŁADKI ━━━━━━━━━━━━ |
| 38 | `4205:51178` | ——— |
| 39 | `464:30713` | ——— |
| 40 | `6665:13731` | Buttons / Brand — wzorzec |

## 8. Wykonane 30.11: pilotaż Rating

Sekcja `6236:35019` z zestawem `6236:34984` przeniesiona ze strony Card na Rating. Cofnięcie: sekcja na stronę `4214:33439`, pozycja x −2806, y 1376.

| Kontrola (przed = po) | Wynik |
|---|---|
| ID, klucz, 6 wariantów, właściwości, opis | bez zmian |
| 48 warstw własnych: wygląd, zmienne, style, interakcje, źródła | skrót `3458475f` zgodny |
| 5 instancji własnych z nadpisaniami | skrót `f8649013` zgodny |
| Desktop, 13 ekranów: 1872 instancje i ich źródła | skrót `73bb6453` zgodny |
| Desktop: 12 instancji Rating | skrót `f14e0981` zgodny |
| Desktop: 584 warstwy z interakcjami | skrót `4f9c0a7b` zgodny |
| Desktop: 5115 warstw ze zmiennymi | skrót `573c720` zgodny |
| Zrzuty: Rating, Card / Review, Strona główna, O nas | pliki identyczne |

Uwaga do metody: warstwy zagnieżdżone w instancjach API ładuje dopiero po pierwszym odczycie, więc porównujemy warstwy własne (ID bez „I”) albo ustawiamy stronę jako bieżącą.

Czego pilotaż nie sprawdził: przenoszenia komponentów z akcjami do innych ramek (rozdz. 4, pkt 12), bo Rating takich nie ma. Dotyczy to formularza; przenosimy go na końcu.

## 9. Podział Variables według roli

Zakres decyzji z 30.11.2026 obejmuje wyłącznie przypisanie każdego istniejącego ID do jednej z czterech grup.

| Grupa docelowa | Liczba | Kryterium |
|---|---:|---|
| Primitive | 337 | Bazowe wartości i skale, np. kolor palety, krok odstępu lub promień. |
| Prototype | 160 | Stan lub dane prototypu. Obejmuje 139 pozycji obecnej kolekcji Prototype i 21 flag z Semantic/prototype/*. |
| Semantic | 93 | Role wspólne dla interfejsu, np. kolor tekstu, typografia i padding sekcji. |
| Component | 82 | Tokeny nazwane dla określonego komponentu, np. szerokość karty karuzeli i tło przycisku w stanie hover. Obejmuje Semantic/component/*. |

Rejestr pokazuje grupę docelową i aktualną kolekcję w PS-Hi-Fi. Przypisanie opisuje architekturę wszystkich 672 definicji. Fizyczna migracja w Figmie wymaga zachowania powiązań warstw, aliasów, zachowania trybów Desktop/Mobile i odwołań w działających prototypach.

**Stan w Figmie po utworzeniu kolekcji.** Panel Variables zawiera również kolekcję Component (ID `VariableCollectionId:8075:2`). Kolekcja jest pusta. Wszystkie 82 źródłowe ID komponentowe pozostają w Semantic. Poniższy rejestr opisuje moment audytu.

### Co sprawdzono

- 61 stron, w tym archiwa i dostępne zagnieżdżenia instancji. Odczytano pole boundVariables dla 58 727 odwiedzonych warstw. Kolumna „Warstwy” liczy warstwę raz na ID, niezależnie od liczby przypiętych właściwości. Powiązanie odziedziczone przez instancję również może pojawić się w liczniku.
- 43 style lokalne (30 tekstowych, 3 malowania, 7 efektów, 3 siatki). Kolumna „Style” obejmuje wykryte odniesienia do ID w stylach. „Aliasy do ID” liczy pola trybów innych Variables wskazujące bezpośrednio na to ID. Sprawdzono zakończenie każdej ścieżki aliasów oraz zgodność typu na każdym kroku.
- Rejestr obejmuje trzy kolekcje i 868 wartości w trybach, w tym 332 odwołania aliasowe. Dodatni wynik w dowolnej kolumnie potwierdza zależność. Trzy zera oznaczają brak trafienia w tych odczytach. Poza zakresem pozostają akcje i warunki prototypu, konsumenci zewnętrznej biblioteki oraz odwołania po nazwie w automatyzacjach i eksporcie. Same odczyty nie są testem zachowania prototypu.

<details>
<summary>Primitive · 337 zmiennych</summary>

| ID | Zmienna | Obecna kolekcja | Warstwy | Style | Aliasy do ID |
|---|---|---|---:|---:|---:|
| 3438:79 | `_deprecated/number` | Primitive | 0 | 0 | 0 |
| 3868:2223 | `border-width/medium` | Primitive | 0 | 0 | 0 |
| 4194:6425 | `border-width/none` | Primitive | 0 | 0 | 0 |
| 3868:2224 | `border-width/thick` | Primitive | 0 | 0 | 0 |
| 3868:2222 | `border-width/thin` | Primitive | 807 | 0 | 0 |
| 3448:1435 | `breakpoint/2xl` | Primitive | 0 | 0 | 0 |
| 3448:1434 | `breakpoint/lg` | Primitive | 0 | 0 | 0 |
| 3448:1436 | `breakpoint/md` | Primitive | 0 | 0 | 0 |
| 3448:1437 | `breakpoint/sm` | Primitive | 0 | 0 | 0 |
| 3448:1433 | `breakpoint/xl` | Primitive | 0 | 0 | 0 |
| 5621:21442 | `color/amber/100` | Primitive | 0 | 0 | 0 |
| 5621:21443 | `color/amber/200` | Primitive | 0 | 0 | 2 |
| 5621:21444 | `color/amber/300` | Primitive | 0 | 0 | 0 |
| 5621:21445 | `color/amber/400` | Primitive | 0 | 0 | 0 |
| 5621:21446 | `color/amber/500` | Primitive | 0 | 0 | 0 |
| 5621:21441 | `color/amber/50` | Primitive | 0 | 0 | 2 |
| 5621:21447 | `color/amber/600` | Primitive | 0 | 0 | 2 |
| 5621:21448 | `color/amber/700` | Primitive | 0 | 0 | 2 |
| 5621:21449 | `color/amber/800` | Primitive | 0 | 0 | 0 |
| 5621:21450 | `color/amber/900` | Primitive | 0 | 0 | 0 |
| 5621:21451 | `color/amber/950` | Primitive | 0 | 0 | 0 |
| 6146:33254 | `color/apricot/100` | Primitive | 0 | 0 | 2 |
| 6146:33255 | `color/apricot/200` | Primitive | 0 | 0 | 0 |
| 6146:33256 | `color/apricot/300` | Primitive | 0 | 0 | 2 |
| 6146:33257 | `color/apricot/400` | Primitive | 0 | 0 | 0 |
| 6146:33258 | `color/apricot/500` | Primitive | 0 | 0 | 0 |
| 6146:33253 | `color/apricot/50` | Primitive | 0 | 0 | 0 |
| 6146:33259 | `color/apricot/600` | Primitive | 0 | 0 | 0 |
| 6146:33260 | `color/apricot/700` | Primitive | 0 | 0 | 0 |
| 6146:33261 | `color/apricot/800` | Primitive | 0 | 0 | 0 |
| 6146:33262 | `color/apricot/900` | Primitive | 0 | 0 | 2 |
| 6146:33263 | `color/apricot/950` | Primitive | 0 | 0 | 2 |
| 6146:33232 | `color/azure/100` | Primitive | 0 | 0 | 2 |
| 6146:33233 | `color/azure/200` | Primitive | 0 | 0 | 0 |
| 6146:33234 | `color/azure/300` | Primitive | 0 | 0 | 0 |
| 6146:33235 | `color/azure/400` | Primitive | 0 | 0 | 0 |
| 6146:33236 | `color/azure/500` | Primitive | 0 | 0 | 0 |
| 6146:33231 | `color/azure/50` | Primitive | 0 | 0 | 0 |
| 6146:33237 | `color/azure/600` | Primitive | 0 | 0 | 0 |
| 6146:33238 | `color/azure/700` | Primitive | 0 | 0 | 2 |
| 6146:33239 | `color/azure/800` | Primitive | 0 | 0 | 0 |
| 6146:33240 | `color/azure/900` | Primitive | 0 | 0 | 2 |
| 6146:33241 | `color/azure/950` | Primitive | 0 | 0 | 0 |
| 3870:16898 | `color/base/white` | Primitive | 202 | 0 | 13 |
| 3857:2243 | `color/blue/100` | Primitive | 0 | 0 | 0 |
| 3857:2244 | `color/blue/200` | Primitive | 0 | 0 | 0 |
| 3857:2245 | `color/blue/300` | Primitive | 0 | 0 | 0 |
| 3857:2246 | `color/blue/400` | Primitive | 0 | 0 | 0 |
| 3857:2247 | `color/blue/500` | Primitive | 0 | 0 | 0 |
| 3857:2242 | `color/blue/50` | Primitive | 0 | 0 | 0 |
| 3857:2248 | `color/blue/600` | Primitive | 0 | 0 | 0 |
| 3857:2249 | `color/blue/700` | Primitive | 11 | 0 | 0 |
| 3857:2250 | `color/blue/800` | Primitive | 0 | 0 | 0 |
| 3857:2251 | `color/blue/900` | Primitive | 0 | 0 | 0 |
| 3858:2224 | `color/blue/950` | Primitive | 0 | 0 | 0 |
| 6149:33234 | `color/emerald/100` | Primitive | 0 | 0 | 2 |
| 6149:33235 | `color/emerald/200` | Primitive | 0 | 0 | 0 |
| 6149:33236 | `color/emerald/300` | Primitive | 0 | 0 | 0 |
| 6149:33237 | `color/emerald/400` | Primitive | 0 | 0 | 0 |
| 6149:33238 | `color/emerald/500` | Primitive | 0 | 0 | 0 |
| 6149:33233 | `color/emerald/50` | Primitive | 0 | 0 | 0 |
| 6149:33239 | `color/emerald/600` | Primitive | 0 | 0 | 0 |
| 6149:33240 | `color/emerald/700` | Primitive | 0 | 0 | 2 |
| 6149:33241 | `color/emerald/800` | Primitive | 0 | 0 | 0 |
| 6149:33242 | `color/emerald/900` | Primitive | 0 | 0 | 2 |
| 6149:33243 | `color/emerald/950` | Primitive | 0 | 0 | 0 |
| 3448:14687 | `color/green/100` | Primitive | 0 | 0 | 0 |
| 3448:14689 | `color/green/200` | Primitive | 0 | 0 | 2 |
| 3448:14688 | `color/green/300` | Primitive | 0 | 0 | 0 |
| 3448:14683 | `color/green/400` | Primitive | 0 | 0 | 0 |
| 3448:14691 | `color/green/500` | Primitive | 0 | 0 | 0 |
| 3448:14692 | `color/green/50` | Primitive | 0 | 0 | 2 |
| 3448:14684 | `color/green/600` | Primitive | 0 | 0 | 2 |
| 3448:14690 | `color/green/700` | Primitive | 0 | 0 | 0 |
| 3448:14682 | `color/green/800` | Primitive | 0 | 0 | 0 |
| 3448:14686 | `color/green/900` | Primitive | 0 | 0 | 0 |
| 3448:14685 | `color/green/950` | Primitive | 0 | 0 | 0 |
| 3448:16599 | `color/magenta/100` | Primitive | 5 | 0 | 15 |
| 3448:16600 | `color/magenta/200` | Primitive | 7 | 0 | 0 |
| 3448:16601 | `color/magenta/300` | Primitive | 0 | 0 | 0 |
| 3448:16602 | `color/magenta/400` | Primitive | 1 | 0 | 0 |
| 3448:16603 | `color/magenta/500` | Primitive | 82 | 1 | 16 |
| 3448:16598 | `color/magenta/50` | Primitive | 7 | 0 | 6 |
| 3448:16604 | `color/magenta/600` | Primitive | 1 | 1 | 6 |
| 3448:16605 | `color/magenta/700` | Primitive | 16 | 2 | 10 |
| 3448:16606 | `color/magenta/800` | Primitive | 16 | 1 | 2 |
| 3448:16607 | `color/magenta/900` | Primitive | 12 | 1 | 6 |
| 3448:16608 | `color/magenta/950` | Primitive | 3 | 1 | 2 |
| 3857:2253 | `color/navy/100` | Primitive | 0 | 0 | 0 |
| 3857:2254 | `color/navy/200` | Primitive | 0 | 0 | 0 |
| 3857:2255 | `color/navy/300` | Primitive | 0 | 0 | 0 |
| 3857:2256 | `color/navy/400` | Primitive | 0 | 0 | 0 |
| 3857:2257 | `color/navy/500` | Primitive | 0 | 0 | 0 |
| 3857:2252 | `color/navy/50` | Primitive | 0 | 0 | 0 |
| 3857:2258 | `color/navy/600` | Primitive | 0 | 0 | 0 |
| 3857:2259 | `color/navy/700` | Primitive | 0 | 0 | 0 |
| 3857:2260 | `color/navy/800` | Primitive | 0 | 0 | 0 |
| 3857:2261 | `color/navy/900` | Primitive | 0 | 0 | 0 |
| 3858:2225 | `color/navy/950` | Primitive | 0 | 0 | 0 |
| 3448:9727 | `color/neutral/100` | Primitive | 46 | 0 | 4 |
| 3448:9729 | `color/neutral/200` | Primitive | 7 | 0 | 6 |
| 3448:9728 | `color/neutral/300` | Primitive | 0 | 0 | 2 |
| 3448:9732 | `color/neutral/400` | Primitive | 0 | 0 | 2 |
| 3448:9726 | `color/neutral/500` | Primitive | 5 | 0 | 8 |
| 3448:9733 | `color/neutral/50` | Primitive | 0 | 0 | 0 |
| 3448:9725 | `color/neutral/600` | Primitive | 0 | 0 | 0 |
| 3448:9730 | `color/neutral/700` | Primitive | 0 | 0 | 4 |
| 3448:9724 | `color/neutral/800` | Primitive | 0 | 0 | 0 |
| 3448:9723 | `color/neutral/900` | Primitive | 2 | 0 | 2 |
| 3448:9731 | `color/neutral/950` | Primitive | 77 | 0 | 6 |
| 3448:16610 | `color/olive/100` | Primitive | 0 | 0 | 0 |
| 3448:16611 | `color/olive/200` | Primitive | 0 | 0 | 0 |
| 3448:16612 | `color/olive/300` | Primitive | 35 | 0 | 0 |
| 3448:16613 | `color/olive/400` | Primitive | 0 | 0 | 0 |
| 3448:16614 | `color/olive/500` | Primitive | 0 | 0 | 0 |
| 3448:16609 | `color/olive/50` | Primitive | 0 | 0 | 0 |
| 3448:16615 | `color/olive/600` | Primitive | 0 | 0 | 0 |
| 3448:16616 | `color/olive/700` | Primitive | 0 | 0 | 0 |
| 3448:16617 | `color/olive/800` | Primitive | 0 | 0 | 0 |
| 3448:16618 | `color/olive/900` | Primitive | 0 | 0 | 0 |
| 3448:16619 | `color/olive/950` | Primitive | 0 | 0 | 0 |
| 3857:2223 | `color/orange/100` | Primitive | 1 | 0 | 0 |
| 3857:2224 | `color/orange/200` | Primitive | 1 | 0 | 0 |
| 3857:2225 | `color/orange/300` | Primitive | 0 | 0 | 0 |
| 3857:2226 | `color/orange/400` | Primitive | 0 | 0 | 0 |
| 3857:2227 | `color/orange/500` | Primitive | 0 | 0 | 0 |
| 3857:2222 | `color/orange/50` | Primitive | 0 | 0 | 0 |
| 3857:2228 | `color/orange/600` | Primitive | 0 | 0 | 0 |
| 3857:2229 | `color/orange/700` | Primitive | 0 | 0 | 0 |
| 3857:2230 | `color/orange/800` | Primitive | 0 | 0 | 0 |
| 3857:2231 | `color/orange/900` | Primitive | 0 | 0 | 0 |
| 3858:2222 | `color/orange/950` | Primitive | 0 | 0 | 0 |
| 3448:11503 | `color/red/100` | Primitive | 0 | 0 | 2 |
| 3448:11506 | `color/red/200` | Primitive | 0 | 0 | 2 |
| 3448:11501 | `color/red/300` | Primitive | 0 | 0 | 0 |
| 3448:11507 | `color/red/400` | Primitive | 0 | 0 | 0 |
| 3448:11505 | `color/red/500` | Primitive | 0 | 0 | 0 |
| 3448:11508 | `color/red/50` | Primitive | 0 | 0 | 2 |
| 3448:11504 | `color/red/600` | Primitive | 0 | 0 | 2 |
| 3448:11500 | `color/red/700` | Primitive | 0 | 0 | 2 |
| 3448:11499 | `color/red/800` | Primitive | 0 | 0 | 0 |
| 3448:11498 | `color/red/900` | Primitive | 0 | 0 | 0 |
| 3448:11502 | `color/red/950` | Primitive | 0 | 0 | 0 |
| 3448:16587 | `color/teal/100` | Primitive | 0 | 0 | 2 |
| 3448:16588 | `color/teal/200` | Primitive | 0 | 0 | 4 |
| 3448:16589 | `color/teal/300` | Primitive | 0 | 0 | 0 |
| 3448:16590 | `color/teal/400` | Primitive | 0 | 0 | 0 |
| 3448:16591 | `color/teal/500` | Primitive | 0 | 0 | 4 |
| 3448:16586 | `color/teal/50` | Primitive | 13 | 0 | 2 |
| 3448:16592 | `color/teal/600` | Primitive | 0 | 0 | 0 |
| 3448:16593 | `color/teal/700` | Primitive | 1 | 0 | 2 |
| 3448:16594 | `color/teal/800` | Primitive | 0 | 0 | 4 |
| 3448:16595 | `color/teal/900` | Primitive | 0 | 0 | 6 |
| 3448:16596 | `color/teal/950` | Primitive | 17 | 0 | 2 |
| 6146:33243 | `color/violet/100` | Primitive | 0 | 0 | 2 |
| 6146:33244 | `color/violet/200` | Primitive | 0 | 0 | 0 |
| 6146:33245 | `color/violet/300` | Primitive | 0 | 0 | 0 |
| 6146:33246 | `color/violet/400` | Primitive | 0 | 0 | 0 |
| 6146:33247 | `color/violet/500` | Primitive | 0 | 0 | 0 |
| 6146:33242 | `color/violet/50` | Primitive | 0 | 0 | 0 |
| 6146:33248 | `color/violet/600` | Primitive | 0 | 0 | 0 |
| 6146:33249 | `color/violet/700` | Primitive | 0 | 0 | 2 |
| 6146:33250 | `color/violet/800` | Primitive | 0 | 0 | 2 |
| 6146:33251 | `color/violet/900` | Primitive | 0 | 0 | 0 |
| 6146:33252 | `color/violet/950` | Primitive | 0 | 0 | 0 |
| 6157:33300 | `color/white-alpha/10` | Primitive | 0 | 0 | 2 |
| 6157:33301 | `color/white-alpha/15` | Primitive | 0 | 0 | 2 |
| 6157:33302 | `color/white-alpha/25` | Primitive | 0 | 0 | 2 |
| 6157:33303 | `color/white-alpha/40` | Primitive | 0 | 0 | 4 |
| 3857:2233 | `color/yellow/100` | Primitive | 0 | 0 | 0 |
| 3857:2234 | `color/yellow/200` | Primitive | 0 | 0 | 0 |
| 3857:2235 | `color/yellow/300` | Primitive | 0 | 0 | 0 |
| 3857:2236 | `color/yellow/400` | Primitive | 0 | 0 | 0 |
| 3857:2237 | `color/yellow/500` | Primitive | 0 | 0 | 0 |
| 3857:2232 | `color/yellow/50` | Primitive | 1 | 0 | 0 |
| 3857:2238 | `color/yellow/600` | Primitive | 0 | 0 | 0 |
| 3857:2239 | `color/yellow/700` | Primitive | 0 | 0 | 0 |
| 3857:2240 | `color/yellow/800` | Primitive | 0 | 0 | 0 |
| 3857:2241 | `color/yellow/900` | Primitive | 0 | 0 | 0 |
| 3858:2223 | `color/yellow/950` | Primitive | 0 | 0 | 0 |
| 4199:4643 | `duration/base` | Primitive | 0 | 0 | 0 |
| 4199:4642 | `duration/fast` | Primitive | 0 | 0 | 0 |
| 4199:4641 | `duration/instant` | Primitive | 0 | 0 | 0 |
| 4199:4644 | `duration/slow` | Primitive | 0 | 0 | 0 |
| 4199:4645 | `duration/slower` | Primitive | 0 | 0 | 0 |
| 4199:4646 | `duration/slowest` | Primitive | 0 | 0 | 0 |
| 4199:4650 | `easing/ease-in-out` | Primitive | 0 | 0 | 0 |
| 4199:4648 | `easing/ease-in` | Primitive | 0 | 0 | 0 |
| 4199:4649 | `easing/ease-out` | Primitive | 0 | 0 | 0 |
| 4199:4647 | `easing/linear` | Primitive | 0 | 0 | 0 |
| 4199:4651 | `easing/spring` | Primitive | 0 | 0 | 0 |
| 4194:6421 | `gap/10` | Primitive | 21 | 0 | 0 |
| 3854:16878 | `gap/12` | Primitive | 110 | 0 | 0 |
| 3854:16879 | `gap/16` | Primitive | 2 | 0 | 0 |
| 3875:23922 | `gap/1` | Primitive | 2631 | 0 | 0 |
| 3864:3411 | `gap/20` | Primitive | 5 | 0 | 0 |
| 4331:3728 | `gap/24` | Primitive | 0 | 0 | 0 |
| 3854:16873 | `gap/2` | Primitive | 3909 | 0 | 0 |
| 4331:3727 | `gap/32` | Primitive | 22 | 0 | 0 |
| 3854:16874 | `gap/3` | Primitive | 609 | 0 | 0 |
| 4194:6427 | `gap/40` | Primitive | 0 | 0 | 0 |
| 3854:16875 | `gap/4` | Primitive | 1675 | 0 | 0 |
| 3854:16876 | `gap/5` | Primitive | 327 | 0 | 0 |
| 3854:16877 | `gap/6` | Primitive | 1256 | 0 | 0 |
| 4194:6420 | `gap/7` | Primitive | 0 | 0 | 0 |
| 3864:3412 | `gap/8` | Primitive | 1427 | 0 | 0 |
| 3868:2225 | `opacity/0` | Primitive | 0 | 0 | 0 |
| 3868:2229 | `opacity/100` | Primitive | 28 | 0 | 0 |
| 3868:2226 | `opacity/40` | Primitive | 19 | 0 | 0 |
| 3868:2227 | `opacity/50` | Primitive | 0 | 0 | 0 |
| 3868:2228 | `opacity/70` | Primitive | 0 | 0 | 0 |
| 4194:6424 | `padding/10` | Primitive | 5 | 0 | 0 |
| 3475:2442 | `padding/12` | Primitive | 34 | 0 | 2 |
| 3475:2444 | `padding/16` | Primitive | 74 | 0 | 2 |
| 3875:23921 | `padding/1` | Primitive | 717 | 0 | 0 |
| 3864:3420 | `padding/20` | Primitive | 96 | 0 | 2 |
| 5718:21397 | `padding/24` | Primitive | 22 | 0 | 1 |
| 5872:20508 | `padding/28` | Primitive | 0 | 0 | 1 |
| 3475:2430 | `padding/2` | Primitive | 691 | 0 | 0 |
| 5718:21398 | `padding/32` | Primitive | 0 | 0 | 1 |
| 3475:2432 | `padding/3` | Primitive | 1892 | 0 | 0 |
| 3963:17966 | `padding/40` | Primitive | 11 | 0 | 2 |
| 3475:2434 | `padding/4` | Primitive | 381 | 0 | 2 |
| 3475:2435 | `padding/5` | Primitive | 1178 | 0 | 0 |
| 3475:2436 | `padding/6` | Primitive | 1168 | 0 | 2 |
| 4194:6422 | `padding/7` | Primitive | 0 | 0 | 0 |
| 3864:3421 | `padding/8` | Primitive | 205 | 0 | 3 |
| 3453:3021 | `radius/2xl` | Primitive | 1601 | 0 | 0 |
| 3453:3027 | `radius/3xl` | Primitive | 423 | 0 | 0 |
| 3453:3019 | `radius/full` | Primitive | 2165 | 0 | 0 |
| 3453:3026 | `radius/lg` | Primitive | 194 | 0 | 0 |
| 3453:3022 | `radius/md` | Primitive | 314 | 0 | 0 |
| 3453:3028 | `radius/none` | Primitive | 422 | 0 | 0 |
| 3453:3024 | `radius/sm` | Primitive | 971 | 0 | 0 |
| 3453:3023 | `radius/xl` | Primitive | 712 | 0 | 0 |
| 3453:3025 | `radius/xs` | Primitive | 0 | 0 | 0 |
| 4199:4628 | `shadow/blur/2xl` | Primitive | 1 | 1 | 0 |
| 6346:40711 | `shadow/blur/2xs` | Primitive | 1 | 1 | 0 |
| 6346:40721 | `shadow/blur/lg-2` | Primitive | 20 | 1 | 0 |
| 4199:4626 | `shadow/blur/lg` | Primitive | 20 | 1 | 0 |
| 6346:40718 | `shadow/blur/md-2` | Primitive | 321 | 1 | 0 |
| 4199:4625 | `shadow/blur/md` | Primitive | 321 | 1 | 0 |
| 6346:40715 | `shadow/blur/sm-2` | Primitive | 247 | 1 | 0 |
| 4199:4624 | `shadow/blur/sm` | Primitive | 247 | 1 | 0 |
| 6346:40724 | `shadow/blur/xl-2` | Primitive | 1 | 1 | 0 |
| 4199:4627 | `shadow/blur/xl` | Primitive | 1 | 1 | 0 |
| 4199:4623 | `shadow/blur/xs` | Primitive | 41 | 1 | 0 |
| 4199:4640 | `shadow/offset-y/2xl` | Primitive | 1 | 1 | 0 |
| 6346:40710 | `shadow/offset-y/2xs` | Primitive | 1 | 1 | 0 |
| 6346:40720 | `shadow/offset-y/lg-2` | Primitive | 20 | 1 | 0 |
| 4199:4638 | `shadow/offset-y/lg` | Primitive | 20 | 1 | 0 |
| 6346:40717 | `shadow/offset-y/md-2` | Primitive | 321 | 1 | 0 |
| 4199:4637 | `shadow/offset-y/md` | Primitive | 321 | 1 | 0 |
| 6346:40714 | `shadow/offset-y/sm-2` | Primitive | 247 | 1 | 0 |
| 4199:4636 | `shadow/offset-y/sm` | Primitive | 247 | 1 | 0 |
| 6346:40723 | `shadow/offset-y/xl-2` | Primitive | 1 | 1 | 0 |
| 4199:4639 | `shadow/offset-y/xl` | Primitive | 1 | 1 | 0 |
| 4199:4635 | `shadow/offset-y/xs` | Primitive | 41 | 1 | 0 |
| 4199:4634 | `shadow/spread/2xl` | Primitive | 1 | 1 | 0 |
| 6346:40712 | `shadow/spread/2xs` | Primitive | 1 | 1 | 0 |
| 6346:40722 | `shadow/spread/lg-2` | Primitive | 20 | 1 | 0 |
| 4199:4632 | `shadow/spread/lg` | Primitive | 20 | 1 | 0 |
| 6346:40719 | `shadow/spread/md-2` | Primitive | 321 | 1 | 0 |
| 4199:4631 | `shadow/spread/md` | Primitive | 321 | 1 | 0 |
| 6346:40716 | `shadow/spread/sm-2` | Primitive | 247 | 1 | 0 |
| 4199:4630 | `shadow/spread/sm` | Primitive | 247 | 1 | 0 |
| 6346:40725 | `shadow/spread/xl-2` | Primitive | 1 | 1 | 0 |
| 4199:4633 | `shadow/spread/xl` | Primitive | 1 | 1 | 0 |
| 4199:4629 | `shadow/spread/xs` | Primitive | 41 | 1 | 0 |
| 3438:167 | `size/0-5` | Primitive | 1342 | 0 | 0 |
| 3438:173 | `size/0` | Primitive | 181 | 0 | 0 |
| 3438:175 | `size/1-5` | Primitive | 0 | 0 | 0 |
| 3438:172 | `size/10` | Primitive | 0 | 0 | 0 |
| 3854:16869 | `size/11` | Primitive | 0 | 0 | 0 |
| 3438:158 | `size/12` | Primitive | 45 | 0 | 2 |
| 3438:159 | `size/16` | Primitive | 113 | 0 | 2 |
| 3438:155 | `size/1` | Primitive | 179 | 0 | 0 |
| 3438:171 | `size/2-5` | Primitive | 0 | 0 | 0 |
| 3438:166 | `size/20` | Primitive | 195 | 1 | 0 |
| 3438:163 | `size/24` | Primitive | 1 | 0 | 0 |
| 3438:160 | `size/28` | Primitive | 0 | 0 | 0 |
| 3438:165 | `size/2` | Primitive | 0 | 0 | 0 |
| 3438:149 | `size/3-5` | Primitive | 0 | 0 | 0 |
| 3438:168 | `size/32` | Primitive | 0 | 0 | 0 |
| 3438:164 | `size/36` | Primitive | 0 | 0 | 0 |
| 3438:156 | `size/3` | Primitive | 14 | 0 | 2 |
| 3438:169 | `size/48` | Primitive | 6 | 0 | 0 |
| 3438:180 | `size/4` | Primitive | 3 | 1 | 2 |
| 3438:182 | `size/5` | Primitive | 0 | 0 | 0 |
| 3438:153 | `size/64` | Primitive | 0 | 0 | 0 |
| 3438:170 | `size/6` | Primitive | 15 | 1 | 4 |
| 3438:178 | `size/7` | Primitive | 0 | 0 | 0 |
| 3878:6716 | `size/80` | Primitive | 0 | 0 | 0 |
| 3438:177 | `size/8` | Primitive | 402 | 2 | 2 |
| 3878:6717 | `size/96` | Primitive | 10 | 0 | 0 |
| 3438:161 | `size/9` | Primitive | 0 | 0 | 0 |
| 3438:183 | `size/px` | Primitive | 0 | 0 | 0 |
| 4378:5595 | `typography/family/primary` | Primitive | 56 | 0 | 16 |
| 4378:5584 | `typography/line-height/2xl` | Primitive | 3 | 0 | 2 |
| 4378:5581 | `typography/line-height/3xl` | Primitive | 2 | 0 | 2 |
| 6653:13936 | `typography/line-height/4-5xl` | Primitive | 0 | 0 | 1 |
| 6656:13935 | `typography/line-height/4xl-relaxed` | Primitive | 0 | 0 | 1 |
| 4378:5576 | `typography/line-height/4xl` | Primitive | 1 | 0 | 0 |
| 4378:5594 | `typography/line-height/5xl` | Primitive | 5 | 0 | 1 |
| 4378:5575 | `typography/line-height/6xl` | Primitive | 0 | 0 | 0 |
| 4378:5578 | `typography/line-height/7xl` | Primitive | 0 | 0 | 0 |
| 4378:5598 | `typography/line-height/8xl` | Primitive | 0 | 0 | 0 |
| 4378:5599 | `typography/line-height/base` | Primitive | 13 | 0 | 2 |
| 4378:5586 | `typography/line-height/lg` | Primitive | 6 | 0 | 1 |
| 4378:5588 | `typography/line-height/sm` | Primitive | 26 | 0 | 2 |
| 4378:5577 | `typography/line-height/xl` | Primitive | 0 | 0 | 2 |
| 4378:5590 | `typography/line-height/xs` | Primitive | 0 | 0 | 2 |
| 4378:5602 | `typography/size/2xl` | Primitive | 3 | 0 | 2 |
| 4378:5585 | `typography/size/3xl` | Primitive | 0 | 0 | 2 |
| 6653:13935 | `typography/size/4-5xl` | Primitive | 0 | 0 | 1 |
| 4378:5592 | `typography/size/4xl` | Primitive | 1 | 0 | 1 |
| 4378:5591 | `typography/size/5xl` | Primitive | 5 | 0 | 1 |
| 4378:5580 | `typography/size/6xl` | Primitive | 0 | 0 | 0 |
| 4378:5587 | `typography/size/7xl` | Primitive | 0 | 0 | 0 |
| 4378:5582 | `typography/size/8xl` | Primitive | 0 | 0 | 0 |
| 4378:5579 | `typography/size/base` | Primitive | 13 | 0 | 2 |
| 4378:5601 | `typography/size/lg` | Primitive | 6 | 0 | 1 |
| 4378:5574 | `typography/size/sm` | Primitive | 18 | 0 | 2 |
| 4378:5597 | `typography/size/xl` | Primitive | 0 | 0 | 2 |
| 4378:5593 | `typography/size/xs` | Primitive | 0 | 0 | 2 |
| 6660:39881 | `typography/tracking/2xl` | Primitive | 0 | 0 | 2 |
| 6660:39882 | `typography/tracking/3xl` | Primitive | 0 | 0 | 2 |
| 6660:39884 | `typography/tracking/4-5xl` | Primitive | 0 | 0 | 1 |
| 6660:39883 | `typography/tracking/4xl` | Primitive | 0 | 0 | 1 |
| 6660:39885 | `typography/tracking/5xl` | Primitive | 0 | 0 | 1 |
| 6265:40640 | `typography/tracking/normal` | Primitive | 56 | 0 | 8 |
| 6660:39880 | `typography/tracking/xl` | Primitive | 0 | 0 | 1 |
| 4378:5600 | `typography/weight/bold` | Primitive | 0 | 0 | 2 |
| 6265:40639 | `typography/weight/light` | Primitive | 0 | 0 | 0 |
| 4378:5583 | `typography/weight/medium` | Primitive | 3 | 0 | 2 |
| 4378:5589 | `typography/weight/regular` | Primitive | 42 | 0 | 2 |
| 4378:5596 | `typography/weight/semibold` | Primitive | 19 | 0 | 2 |

</details>

<details>
<summary>Prototype · 160 zmiennych</summary>

| ID | Zmienna | Obecna kolekcja | Warstwy | Style | Aliasy do ID |
|---|---|---|---:|---:|---:|
| 7562:19395 | `Lista dofinansowania/kfs` | Prototype | 0 | 0 | 0 |
| 7562:19393 | `Lista dofinansowania/name` | Prototype | 0 | 0 | 0 |
| 7562:19394 | `Lista dofinansowania/pracodawca` | Prototype | 0 | 0 | 0 |
| 7562:19397 | `Lista dofinansowania/prowadzacy dzialanosc` | Prototype | 0 | 0 | 0 |
| 7562:19396 | `Lista dofinansowania/przyczka` | Prototype | 0 | 0 | 0 |
| 7562:19398 | `Lista dofinansowania/urzad-pracy` | Prototype | 0 | 0 | 0 |
| 7648:36555 | `Rekrutacja/krotkie/krotkie` | Prototype | 0 | 0 | 0 |
| 7648:36554 | `Rekrutacja/krotkie/roczne` | Prototype | 0 | 0 | 0 |
| 7562:19400 | `Rekrutacja/roczne/krotkie` | Prototype | 0 | 0 | 0 |
| 7562:19399 | `Rekrutacja/roczne/roczne` | Prototype | 0 | 0 | 0 |
| 7868:20565 | `forms/business/company/state` | Prototype | 8 | 0 | 0 |
| 7868:20564 | `forms/business/company/value` | Prototype | 0 | 0 | 0 |
| 7868:20571 | `forms/business/consent/checked` | Prototype | 8 | 0 | 0 |
| 7868:20573 | `forms/business/consent/show-error` | Prototype | 0 | 0 | 0 |
| 7868:20572 | `forms/business/consent/state` | Prototype | 8 | 0 | 0 |
| 7868:20568 | `forms/business/email/show-error` | Prototype | 0 | 0 | 0 |
| 7868:20567 | `forms/business/email/state` | Prototype | 8 | 0 | 0 |
| 7868:20566 | `forms/business/email/value` | Prototype | 0 | 0 | 0 |
| 7868:20575 | `forms/business/fail-next-send` | Prototype | 0 | 0 | 0 |
| 7868:20561 | `forms/business/needs/show-error` | Prototype | 0 | 0 | 0 |
| 7868:20560 | `forms/business/needs/state` | Prototype | 8 | 0 | 0 |
| 7868:20559 | `forms/business/needs/value` | Prototype | 0 | 0 | 0 |
| 7868:20563 | `forms/business/participants/state` | Prototype | 8 | 0 | 0 |
| 7868:20562 | `forms/business/participants/value` | Prototype | 0 | 0 | 0 |
| 7868:20570 | `forms/business/phone/state` | Prototype | 8 | 0 | 0 |
| 7868:20569 | `forms/business/phone/value` | Prototype | 0 | 0 | 0 |
| 7868:20574 | `forms/business/summary` | Prototype | 1 | 0 | 0 |
| 7868:20558 | `forms/business/topic/show-error` | Prototype | 1 | 0 | 0 |
| 7868:20557 | `forms/business/topic/state` | Prototype | 8 | 0 | 0 |
| 7868:20556 | `forms/business/topic/value` | Prototype | 0 | 0 | 0 |
| 7868:20522 | `forms/course-annual/company/state` | Prototype | 6 | 0 | 0 |
| 7868:20521 | `forms/course-annual/company/value` | Prototype | 0 | 0 | 0 |
| 7868:20531 | `forms/course-annual/consent/checked` | Prototype | 6 | 0 | 0 |
| 7868:20533 | `forms/course-annual/consent/show-error` | Prototype | 0 | 0 | 0 |
| 7868:20532 | `forms/course-annual/consent/state` | Prototype | 6 | 0 | 0 |
| 7868:20525 | `forms/course-annual/email/show-error` | Prototype | 0 | 0 | 0 |
| 7868:20524 | `forms/course-annual/email/state` | Prototype | 6 | 0 | 0 |
| 7868:20523 | `forms/course-annual/email/value` | Prototype | 0 | 0 | 0 |
| 7868:20535 | `forms/course-annual/fail-next-send` | Prototype | 0 | 0 | 0 |
| 7868:20530 | `forms/course-annual/message/state` | Prototype | 6 | 0 | 0 |
| 7868:20529 | `forms/course-annual/message/value` | Prototype | 0 | 0 | 0 |
| 7868:20520 | `forms/course-annual/name/show-error` | Prototype | 0 | 0 | 0 |
| 7868:20519 | `forms/course-annual/name/state` | Prototype | 6 | 0 | 0 |
| 7868:20518 | `forms/course-annual/name/value` | Prototype | 0 | 0 | 0 |
| 7868:20528 | `forms/course-annual/phone/show-error` | Prototype | 0 | 0 | 0 |
| 7868:20527 | `forms/course-annual/phone/state` | Prototype | 6 | 0 | 0 |
| 7868:20526 | `forms/course-annual/phone/value` | Prototype | 0 | 0 | 0 |
| 7868:20534 | `forms/course-annual/summary` | Prototype | 1 | 0 | 0 |
| 7868:20543 | `forms/course-short/company/state` | Prototype | 6 | 0 | 0 |
| 7868:20542 | `forms/course-short/company/value` | Prototype | 0 | 0 | 0 |
| 7868:20551 | `forms/course-short/consent/checked` | Prototype | 6 | 0 | 0 |
| 7868:20553 | `forms/course-short/consent/show-error` | Prototype | 0 | 0 | 0 |
| 7868:20552 | `forms/course-short/consent/state` | Prototype | 6 | 0 | 0 |
| 7868:20538 | `forms/course-short/date/show-error` | Prototype | 1 | 0 | 0 |
| 7868:20537 | `forms/course-short/date/state` | Prototype | 6 | 0 | 0 |
| 7868:20536 | `forms/course-short/date/value` | Prototype | 0 | 0 | 0 |
| 7868:20546 | `forms/course-short/email/show-error` | Prototype | 0 | 0 | 0 |
| 7868:20545 | `forms/course-short/email/state` | Prototype | 6 | 0 | 0 |
| 7868:20544 | `forms/course-short/email/value` | Prototype | 0 | 0 | 0 |
| 7868:20555 | `forms/course-short/fail-next-send` | Prototype | 0 | 0 | 0 |
| 7868:20550 | `forms/course-short/message/state` | Prototype | 6 | 0 | 0 |
| 7868:20549 | `forms/course-short/message/value` | Prototype | 0 | 0 | 0 |
| 7868:20541 | `forms/course-short/name/show-error` | Prototype | 0 | 0 | 0 |
| 7868:20540 | `forms/course-short/name/state` | Prototype | 6 | 0 | 0 |
| 7868:20539 | `forms/course-short/name/value` | Prototype | 0 | 0 | 0 |
| 7868:20548 | `forms/course-short/phone/state` | Prototype | 6 | 0 | 0 |
| 7868:20547 | `forms/course-short/phone/value` | Prototype | 0 | 0 | 0 |
| 7868:20554 | `forms/course-short/summary` | Prototype | 1 | 0 | 0 |
| 7868:20504 | `forms/general/company/state` | Prototype | 17 | 0 | 0 |
| 7868:20503 | `forms/general/company/value` | Prototype | 0 | 0 | 0 |
| 7868:20513 | `forms/general/consent/checked` | Prototype | 17 | 0 | 0 |
| 7868:20515 | `forms/general/consent/show-error` | Prototype | 0 | 0 | 0 |
| 7868:20514 | `forms/general/consent/state` | Prototype | 17 | 0 | 0 |
| 7868:20507 | `forms/general/email/show-error` | Prototype | 0 | 0 | 0 |
| 7868:20506 | `forms/general/email/state` | Prototype | 17 | 0 | 0 |
| 7868:20505 | `forms/general/email/value` | Prototype | 0 | 0 | 0 |
| 7868:20517 | `forms/general/fail-next-send` | Prototype | 0 | 0 | 0 |
| 7868:20512 | `forms/general/message/show-error` | Prototype | 0 | 0 | 0 |
| 7868:20511 | `forms/general/message/state` | Prototype | 17 | 0 | 0 |
| 7868:20510 | `forms/general/message/value` | Prototype | 0 | 0 | 0 |
| 7868:20502 | `forms/general/name/show-error` | Prototype | 0 | 0 | 0 |
| 7868:20501 | `forms/general/name/state` | Prototype | 17 | 0 | 0 |
| 7868:20500 | `forms/general/name/value` | Prototype | 0 | 0 | 0 |
| 7868:20509 | `forms/general/phone/state` | Prototype | 17 | 0 | 0 |
| 7868:20508 | `forms/general/phone/value` | Prototype | 0 | 0 | 0 |
| 7868:20516 | `forms/general/summary` | Prototype | 1 | 0 | 0 |
| 7591:185192 | `legacy/Kursy/DTP i druk/DTP i druk` | Prototype | 0 | 0 | 0 |
| 7591:185194 | `legacy/Kursy/DTP i druk/Grafika 3D` | Prototype | 0 | 0 | 0 |
| 7591:185193 | `legacy/Kursy/DTP i druk/Grafika i marketing` | Prototype | 0 | 0 | 0 |
| 7591:185191 | `legacy/Kursy/DTP i druk/Najbliższe` | Prototype | 0 | 0 | 0 |
| 7591:185195 | `legacy/Kursy/DTP i druk/Web design` | Prototype | 0 | 0 | 0 |
| 7591:185190 | `legacy/Kursy/DTP i druk/Wszystkie` | Prototype | 0 | 0 | 0 |
| 7591:185204 | `legacy/Kursy/Grafika 3d/DTP i druk` | Prototype | 0 | 0 | 0 |
| 7591:185206 | `legacy/Kursy/Grafika 3d/Grafika 3D` | Prototype | 0 | 0 | 0 |
| 7591:185205 | `legacy/Kursy/Grafika 3d/Grafika i marketing` | Prototype | 0 | 0 | 0 |
| 7591:185203 | `legacy/Kursy/Grafika 3d/Najbliższe` | Prototype | 0 | 0 | 0 |
| 7591:185207 | `legacy/Kursy/Grafika 3d/Web design` | Prototype | 0 | 0 | 0 |
| 7591:185202 | `legacy/Kursy/Grafika 3d/Wszystkie` | Prototype | 0 | 0 | 0 |
| 7591:185198 | `legacy/Kursy/Grafika i marketing/DTP i druk` | Prototype | 0 | 0 | 0 |
| 7591:185200 | `legacy/Kursy/Grafika i marketing/Grafika 3D` | Prototype | 0 | 0 | 0 |
| 7591:185199 | `legacy/Kursy/Grafika i marketing/Grafika i marketing` | Prototype | 0 | 0 | 0 |
| 7591:185197 | `legacy/Kursy/Grafika i marketing/Najbliższe` | Prototype | 0 | 0 | 0 |
| 7591:185201 | `legacy/Kursy/Grafika i marketing/Web design` | Prototype | 0 | 0 | 0 |
| 7591:185196 | `legacy/Kursy/Grafika i marketing/Wszystkie` | Prototype | 0 | 0 | 0 |
| 7591:185186 | `legacy/Kursy/Najbliższe/DTP i druk` | Prototype | 0 | 0 | 0 |
| 7591:185188 | `legacy/Kursy/Najbliższe/Grafika 3D` | Prototype | 0 | 0 | 0 |
| 7591:185187 | `legacy/Kursy/Najbliższe/Grafika i marketing` | Prototype | 0 | 0 | 0 |
| 7591:185185 | `legacy/Kursy/Najbliższe/Najbliższe` | Prototype | 0 | 0 | 0 |
| 7591:185189 | `legacy/Kursy/Najbliższe/Web design` | Prototype | 0 | 0 | 0 |
| 7591:185184 | `legacy/Kursy/Najbliższe/Wszystkie` | Prototype | 0 | 0 | 0 |
| 7591:185211 | `legacy/Kursy/Web design/DTP i druk` | Prototype | 0 | 0 | 0 |
| 7591:185213 | `legacy/Kursy/Web design/Grafika 3D` | Prototype | 0 | 0 | 0 |
| 7591:185212 | `legacy/Kursy/Web design/Grafika i marketing` | Prototype | 0 | 0 | 0 |
| 7591:185210 | `legacy/Kursy/Web design/Najbliższe` | Prototype | 0 | 0 | 0 |
| 7591:185214 | `legacy/Kursy/Web design/Web design` | Prototype | 0 | 0 | 0 |
| 7591:185209 | `legacy/Kursy/Web design/Wszystkie` | Prototype | 0 | 0 | 0 |
| 7562:19361 | `legacy/Kursy/Wszystkie/DTP i druk` | Prototype | 0 | 0 | 0 |
| 7562:19363 | `legacy/Kursy/Wszystkie/Grafika 3D` | Prototype | 0 | 0 | 0 |
| 7562:19362 | `legacy/Kursy/Wszystkie/Grafika i marketing` | Prototype | 0 | 0 | 0 |
| 7562:19360 | `legacy/Kursy/Wszystkie/Najbliższe` | Prototype | 0 | 0 | 0 |
| 7562:19364 | `legacy/Kursy/Wszystkie/Web design` | Prototype | 0 | 0 | 0 |
| 7562:19359 | `legacy/Kursy/Wszystkie/Wszystkie` | Prototype | 0 | 0 | 0 |
| 7562:19387 | `lists/courses/filter` | Prototype | 3 | 0 | 0 |
| 7562:19388 | `lists/courses/visible-count` | Prototype | 3 | 0 | 0 |
| 7562:19391 | `lists/gallery/filter` | Prototype | 5 | 0 | 0 |
| 7717:21243 | `lists/gallery/lightbox/index` | Prototype | 2 | 0 | 0 |
| 7722:19336 | `lists/gallery/lightbox/viewport` | Prototype | 0 | 0 | 0 |
| 7562:19392 | `lists/gallery/visible-count` | Prototype | 5 | 0 | 0 |
| 7562:19389 | `lists/teachers/filter` | Prototype | 3 | 0 | 0 |
| 7562:19390 | `lists/teachers/visible-count` | Prototype | 3 | 0 | 0 |
| 7662:21384 | `paths/enrollment/active` | Prototype | 2 | 0 | 0 |
| 7662:21385 | `paths/funding/active` | Prototype | 2 | 0 | 0 |
| 7677:20847 | `pricing/annual/full-note` | Prototype | 1 | 0 | 0 |
| 7677:20844 | `pricing/annual/installment` | Prototype | 3 | 0 | 0 |
| 7677:20846 | `pricing/annual/installments-note` | Prototype | 3 | 0 | 0 |
| 7677:20843 | `pricing/annual/payment` | Prototype | 2 | 0 | 0 |
| 7677:20845 | `pricing/annual/total` | Prototype | 1 | 0 | 0 |
| 7677:20849 | `pricing/short/payment-note` | Prototype | 2 | 0 | 0 |
| 7677:20848 | `pricing/short/total` | Prototype | 2 | 0 | 0 |
| 5299:117515 | `prototype/filter/3d` | Semantic | 0 | 0 | 0 |
| 5299:117514 | `prototype/filter/grafika-i-marketing` | Semantic | 15 | 0 | 0 |
| 5299:117513 | `prototype/filter/list` | Semantic | 0 | 0 | 0 |
| 5299:143835 | `prototype/filter/show-more` | Semantic | 0 | 0 | 0 |
| 5299:117516 | `prototype/filter/web-design` | Semantic | 2 | 0 | 0 |
| 7442:85973 | `prototype/test 2/DTP i druk` | Semantic | 0 | 0 | 0 |
| 7442:85974 | `prototype/test 2/Grafika 3D` | Semantic | 0 | 0 | 0 |
| 7442:85972 | `prototype/test 2/Grafika i marketing` | Semantic | 0 | 0 | 0 |
| 7442:85971 | `prototype/test 2/Web design` | Semantic | 0 | 0 | 0 |
| 7442:85975 | `prototype/test 2/sh5` | Semantic | 0 | 0 | 0 |
| 7442:85976 | `prototype/test 2/sh6` | Semantic | 0 | 0 | 0 |
| 7442:85977 | `prototype/test 2/sh7` | Semantic | 0 | 0 | 0 |
| 7442:85978 | `prototype/test 2/sh8` | Semantic | 0 | 0 | 0 |
| 5313:175333 | `prototype/test/DTP i druk` | Semantic | 0 | 0 | 0 |
| 5313:175334 | `prototype/test/Grafika 3D` | Semantic | 0 | 0 | 0 |
| 5313:175332 | `prototype/test/Grafika i marketing` | Semantic | 0 | 0 | 0 |
| 5313:175331 | `prototype/test/Web design` | Semantic | 0 | 0 | 0 |
| 5313:175335 | `prototype/test/sh5` | Semantic | 0 | 0 | 0 |
| 5313:175336 | `prototype/test/sh6` | Semantic | 0 | 0 | 0 |
| 5313:175707 | `prototype/test/sh7` | Semantic | 0 | 0 | 0 |
| 5313:175708 | `prototype/test/sh8` | Semantic | 0 | 0 | 0 |

</details>

<details>
<summary>Semantic · 93 zmiennych</summary>

| ID | Zmienna | Obecna kolekcja | Warstwy | Style | Aliasy do ID |
|---|---|---|---:|---:|---:|
| 6146:33275 | `category/dtp-i-druk/accent` | Semantic | 56 | 0 | 0 |
| 6146:33273 | `category/dtp-i-druk/bg` | Semantic | 65 | 0 | 0 |
| 6146:33274 | `category/dtp-i-druk/fg` | Semantic | 88 | 0 | 0 |
| 6149:33245 | `category/dtp-i-druk/on-accent` | Semantic | 60 | 0 | 0 |
| 6146:33269 | `category/grafika-3d/accent` | Semantic | 11 | 0 | 0 |
| 6146:33267 | `category/grafika-3d/bg` | Semantic | 24 | 0 | 0 |
| 6146:33268 | `category/grafika-3d/fg` | Semantic | 69 | 0 | 0 |
| 6149:33247 | `category/grafika-3d/on-accent` | Semantic | 15 | 0 | 0 |
| 6146:33272 | `category/grafika-i-marketing/accent` | Semantic | 118 | 0 | 0 |
| 6146:33270 | `category/grafika-i-marketing/bg` | Semantic | 133 | 0 | 0 |
| 6146:33271 | `category/grafika-i-marketing/fg` | Semantic | 195 | 0 | 0 |
| 6149:33246 | `category/grafika-i-marketing/on-accent` | Semantic | 122 | 0 | 0 |
| 6146:33266 | `category/web-i-ux/accent` | Semantic | 46 | 0 | 0 |
| 6146:33264 | `category/web-i-ux/bg` | Semantic | 119 | 0 | 0 |
| 6146:33265 | `category/web-i-ux/fg` | Semantic | 216 | 0 | 0 |
| 6149:33244 | `category/web-i-ux/on-accent` | Semantic | 50 | 0 | 0 |
| 5612:21811 | `color/bg/accent` | Semantic | 5 | 0 | 2 |
| 3951:9766 | `color/bg/background` | Semantic | 631 | 0 | 2 |
| 6891:12831 | `color/bg/card` | Semantic | 1536 | 0 | 0 |
| 5612:21809 | `color/bg/inverse` | Semantic | 11 | 0 | 0 |
| 3951:13851 | `color/bg/muted` | Semantic | 77 | 0 | 0 |
| 6863:12716 | `color/bg/on-gradient-hover` | Semantic | 2 | 0 | 0 |
| 6863:12715 | `color/bg/on-gradient` | Semantic | 162 | 0 | 0 |
| 6891:12832 | `color/bg/popover` | Semantic | 10 | 0 | 0 |
| 4397:14539 | `color/border/default` | Semantic | 142 | 0 | 0 |
| 6265:38859 | `color/border/error` | Semantic | 32 | 0 | 0 |
| 6863:12719 | `color/gradient/end` | Semantic | 70 | 1 | 0 |
| 6863:12718 | `color/gradient/middle` | Semantic | 70 | 1 | 0 |
| 6863:12717 | `color/gradient/start` | Semantic | 70 | 1 | 0 |
| 5010:16421 | `color/icon/bg-brand` | Semantic | 430 | 0 | 0 |
| 5010:16658 | `color/icon/brand` | Semantic | 2076 | 0 | 0 |
| 5010:16423 | `color/icon/inverse` | Semantic | 79 | 0 | 0 |
| 5010:16422 | `color/icon/primary` | Semantic | 1432 | 0 | 0 |
| 6157:33305 | `color/ring-inverse` | Semantic | 13 | 0 | 0 |
| 6157:33304 | `color/ring` | Semantic | 31 | 0 | 2 |
| 3951:13847 | `color/text/brand` | Semantic | 77 | 0 | 4 |
| 6093:33552 | `color/text/disabled` | Semantic | 24 | 0 | 4 |
| 6093:33554 | `color/text/error` | Semantic | 58 | 0 | 2 |
| 6093:33557 | `color/text/info` | Semantic | 10 | 0 | 0 |
| 5039:17744 | `color/text/inverse` | Semantic | 1355 | 0 | 14 |
| 6240:35334 | `color/text/link-active` | Semantic | 3 | 0 | 0 |
| 4378:5613 | `color/text/link-hover` | Semantic | 29 | 0 | 0 |
| 3951:13849 | `color/text/link` | Semantic | 1229 | 0 | 0 |
| 3951:9765 | `color/text/primary` | Semantic | 6411 | 0 | 0 |
| 3958:15549 | `color/text/secondary` | Semantic | 719 | 0 | 2 |
| 6093:33555 | `color/text/success` | Semantic | 10 | 0 | 0 |
| 6093:33556 | `color/text/warning` | Semantic | 10 | 0 | 0 |
| 6859:12718 | `padding/section/gap` | Semantic | 0 | 0 | 0 |
| 6859:12715 | `padding/section/x` | Semantic | 217 | 0 | 0 |
| 6859:12717 | `padding/section/y-compact` | Semantic | 68 | 0 | 0 |
| 6859:12721 | `padding/section/y-under-nav` | Semantic | 2 | 0 | 0 |
| 6859:12716 | `padding/section/y` | Semantic | 183 | 0 | 0 |
| 6510:13795 | `size/control/lg` | Semantic | 603 | 0 | 0 |
| 6510:13794 | `size/control/md` | Semantic | 36 | 0 | 0 |
| 6510:13793 | `size/control/sm` | Semantic | 72 | 0 | 0 |
| 6859:12720 | `spacing/header-offset` | Semantic | 13 | 0 | 0 |
| 6859:12719 | `spacing/hero/top` | Semantic | 10 | 0 | 0 |
| 6542:13058 | `typography/body-md/family` | Semantic | 5107 | 4 | 0 |
| 6542:13059 | `typography/body-md/line-height` | Semantic | 5105 | 4 | 0 |
| 4378:5609 | `typography/body-md/size` | Semantic | 5105 | 4 | 0 |
| 6542:13061 | `typography/body-md/tracking` | Semantic | 5105 | 4 | 0 |
| 6542:13062 | `typography/body-sm/family` | Semantic | 1398 | 4 | 0 |
| 6542:13063 | `typography/body-sm/line-height` | Semantic | 1396 | 4 | 0 |
| 4378:5610 | `typography/body-sm/size` | Semantic | 1404 | 4 | 0 |
| 6542:13065 | `typography/body-sm/tracking` | Semantic | 1396 | 4 | 0 |
| 6533:13122 | `typography/caption/family` | Semantic | 1516 | 2 | 0 |
| 6533:13120 | `typography/caption/line-height` | Semantic | 1515 | 2 | 0 |
| 6533:13119 | `typography/caption/size` | Semantic | 1515 | 2 | 0 |
| 6533:13123 | `typography/caption/tracking` | Semantic | 1515 | 2 | 0 |
| 6542:13033 | `typography/h1/family` | Semantic | 48 | 4 | 0 |
| 6542:13034 | `typography/h1/line-height` | Semantic | 48 | 4 | 0 |
| 4378:5604 | `typography/h1/size` | Semantic | 48 | 4 | 0 |
| 6542:13036 | `typography/h1/tracking` | Semantic | 48 | 4 | 0 |
| 6542:13037 | `typography/h2/family` | Semantic | 223 | 4 | 0 |
| 6542:13038 | `typography/h2/line-height` | Semantic | 223 | 4 | 0 |
| 4378:5605 | `typography/h2/size` | Semantic | 223 | 4 | 0 |
| 6542:13040 | `typography/h2/tracking` | Semantic | 223 | 4 | 0 |
| 6542:13041 | `typography/h3/family` | Semantic | 34 | 4 | 0 |
| 6542:13042 | `typography/h3/line-height` | Semantic | 34 | 4 | 0 |
| 4378:5606 | `typography/h3/size` | Semantic | 36 | 4 | 0 |
| 6542:13044 | `typography/h3/tracking` | Semantic | 34 | 4 | 0 |
| 6542:13045 | `typography/h4/family` | Semantic | 509 | 4 | 0 |
| 6542:13046 | `typography/h4/line-height` | Semantic | 508 | 4 | 0 |
| 4378:5607 | `typography/h4/size` | Semantic | 508 | 4 | 0 |
| 6542:13048 | `typography/h4/tracking` | Semantic | 508 | 4 | 0 |
| 6542:13049 | `typography/subtitle/family` | Semantic | 229 | 4 | 0 |
| 6542:13051 | `typography/subtitle/line-height` | Semantic | 229 | 4 | 0 |
| 6542:13050 | `typography/subtitle/size` | Semantic | 229 | 4 | 0 |
| 6542:13053 | `typography/subtitle/tracking` | Semantic | 229 | 4 | 0 |
| 6617:13069 | `typography/weight/bold` | Semantic | 10 | 7 | 0 |
| 6617:13067 | `typography/weight/medium` | Semantic | 488 | 8 | 0 |
| 6617:13066 | `typography/weight/regular` | Semantic | 7013 | 8 | 0 |
| 6617:13068 | `typography/weight/semibold` | Semantic | 1762 | 7 | 0 |

</details>

<details>
<summary>Component · 82 zmiennych</summary>

| ID | Zmienna | Obecna kolekcja | Warstwy | Style | Aliasy do ID |
|---|---|---|---:|---:|---:|
| 7386:56100 | `component/accordion/padding-x` | Semantic | 158 | 0 | 0 |
| 7386:56101 | `component/accordion/padding-y` | Semantic | 207 | 0 | 0 |
| 6265:38858 | `component/alert/error/bg` | Semantic | 5 | 0 | 0 |
| 6265:40635 | `component/alert/error/border` | Semantic | 14 | 0 | 0 |
| 6265:38864 | `component/alert/info/bg` | Semantic | 5 | 0 | 0 |
| 6265:40638 | `component/alert/info/border` | Semantic | 1 | 0 | 0 |
| 6265:38860 | `component/alert/success/bg` | Semantic | 5 | 0 | 0 |
| 6265:40636 | `component/alert/success/border` | Semantic | 1 | 0 | 0 |
| 6265:38862 | `component/alert/warning/bg` | Semantic | 5 | 0 | 0 |
| 6265:40637 | `component/alert/warning/border` | Semantic | 1 | 0 | 0 |
| 6146:33279 | `component/badge/destructive/bg` | Semantic | 2 | 0 | 0 |
| 6146:33280 | `component/badge/destructive/fg` | Semantic | 6 | 0 | 0 |
| 6149:33250 | `component/badge/important/accent` | Semantic | 29 | 0 | 0 |
| 6149:33248 | `component/badge/important/bg` | Semantic | 5 | 0 | 0 |
| 6149:33249 | `component/badge/important/fg` | Semantic | 119 | 0 | 0 |
| 6149:33251 | `component/badge/important/on-accent` | Semantic | 45 | 0 | 0 |
| 6149:33254 | `component/badge/info/accent` | Semantic | 2 | 0 | 0 |
| 6149:33252 | `component/badge/info/bg` | Semantic | 25 | 0 | 0 |
| 6149:33253 | `component/badge/info/fg` | Semantic | 45 | 0 | 0 |
| 6149:33255 | `component/badge/info/on-accent` | Semantic | 5 | 0 | 0 |
| 6146:33276 | `component/badge/neutral/accent` | Semantic | 2 | 0 | 0 |
| 6146:33277 | `component/badge/neutral/bg` | Semantic | 2 | 0 | 0 |
| 6146:33278 | `component/badge/neutral/border` | Semantic | 2 | 0 | 0 |
| 6151:33233 | `component/badge/neutral/fg` | Semantic | 33 | 0 | 0 |
| 6151:33234 | `component/badge/neutral/on-accent` | Semantic | 6 | 0 | 0 |
| 6333:41985 | `component/badge/white/accent` | Semantic | 2 | 0 | 0 |
| 6333:41987 | `component/badge/white/bg` | Semantic | 2 | 0 | 0 |
| 6333:41988 | `component/badge/white/fg` | Semantic | 39 | 0 | 0 |
| 6333:41986 | `component/badge/white/on-accent` | Semantic | 12 | 0 | 0 |
| 6863:12730 | `component/button/ghost-inverse/bg/active` | Semantic | 4 | 0 | 0 |
| 6863:12729 | `component/button/ghost-inverse/bg/hover` | Semantic | 4 | 0 | 0 |
| 6863:12728 | `component/button/ghost-inverse/text/default` | Semantic | 142 | 0 | 0 |
| 6863:12726 | `component/button/ghost/bg/active` | Semantic | 4 | 0 | 0 |
| 6863:12725 | `component/button/ghost/bg/hover` | Semantic | 4 | 0 | 0 |
| 6863:12724 | `component/button/ghost/text/active` | Semantic | 15 | 0 | 0 |
| 6863:12723 | `component/button/ghost/text/default` | Semantic | 68 | 0 | 0 |
| 6131:33483 | `component/button/primary-inverse/bg/active` | Semantic | 4 | 0 | 0 |
| 6131:33481 | `component/button/primary-inverse/bg/default` | Semantic | 83 | 0 | 0 |
| 6131:33484 | `component/button/primary-inverse/bg/disabled` | Semantic | 9 | 0 | 0 |
| 6131:33482 | `component/button/primary-inverse/bg/hover` | Semantic | 4 | 0 | 0 |
| 6131:33485 | `component/button/primary-inverse/text/default` | Semantic | 180 | 0 | 0 |
| 3870:16862 | `component/button/primary/bg/active` | Semantic | 4 | 0 | 0 |
| 3870:16860 | `component/button/primary/bg/default` | Semantic | 298 | 0 | 0 |
| 3870:16861 | `component/button/primary/bg/hover` | Semantic | 5 | 0 | 0 |
| 3870:16897 | `component/button/primary/text/default` | Semantic | 454 | 0 | 0 |
| 6157:33309 | `component/button/secondary-inverse/bg/active` | Semantic | 4 | 0 | 0 |
| 6131:33488 | `component/button/secondary-inverse/bg/hover` | Semantic | 4 | 0 | 0 |
| 6162:33297 | `component/button/secondary-inverse/border/disabled` | Semantic | 2 | 0 | 0 |
| 6131:33489 | `component/button/secondary-inverse/content/default` | Semantic | 240 | 0 | 0 |
| 6131:33491 | `component/button/secondary-inverse/text/disabled` | Semantic | 4 | 0 | 0 |
| 6863:12727 | `component/button/secondary-inverse/text/hover` | Semantic | 30 | 0 | 0 |
| 3871:16904 | `component/button/secondary/bg/active` | Semantic | 5 | 0 | 0 |
| 3870:16867 | `component/button/secondary/bg/hover` | Semantic | 7 | 0 | 0 |
| 3870:16892 | `component/button/secondary/bg` | Semantic | 7 | 0 | 0 |
| 3870:16866 | `component/button/secondary/content/default` | Semantic | 1172 | 0 | 0 |
| 3870:16870 | `component/button/secondary/disabled` | Semantic | 6 | 0 | 0 |
| 6863:12722 | `component/button/secondary/text/hover` | Semantic | 30 | 0 | 0 |
| 7160:17589 | `component/carousel/card-width` | Semantic | 48 | 0 | 0 |
| 6894:31032 | `component/decoration/primary` | Semantic | 62 | 0 | 0 |
| 6894:31033 | `component/decoration/secondary` | Semantic | 3 | 0 | 0 |
| 5160:10127 | `component/hero/max-width` | Semantic | 0 | 0 | 0 |
| 5010:16649 | `component/icon/padding/lg` | Semantic | 0 | 0 | 0 |
| 5010:16650 | `component/icon/padding/md` | Semantic | 0 | 0 | 0 |
| 5010:16652 | `component/icon/padding/sm` | Semantic | 0 | 0 | 0 |
| 5010:16651 | `component/icon/size/lg` | Semantic | 0 | 0 | 0 |
| 5010:16632 | `component/icon/size/md` | Semantic | 15 | 0 | 0 |
| 5010:16633 | `component/icon/size/sm` | Semantic | 24 | 0 | 0 |
| 5010:16653 | `component/icon/size/xl` | Semantic | 0 | 0 | 0 |
| 6274:38854 | `component/input/border-hover` | Semantic | 21 | 0 | 0 |
| 6274:38853 | `component/input/border` | Semantic | 301 | 0 | 0 |
| 6863:12720 | `component/input/control-checked-hover` | Semantic | 4 | 0 | 0 |
| 6274:38862 | `component/input/control-checked` | Semantic | 60 | 0 | 0 |
| 6128:33484 | `component/link/secondary-inverse/disabled` | Semantic | 4 | 0 | 0 |
| 5569:36804 | `component/link/secondary/active` | Semantic | 3 | 0 | 0 |
| 5569:36802 | `component/link/secondary/default` | Semantic | 16 | 0 | 0 |
| 5569:36806 | `component/link/secondary/disabled` | Semantic | 4 | 0 | 0 |
| 5569:36805 | `component/link/secondary/focus` | Semantic | 1 | 0 | 0 |
| 5569:36803 | `component/link/secondary/hover` | Semantic | 3 | 0 | 0 |
| 6236:34861 | `component/rating/empty` | Semantic | 2 | 0 | 0 |
| 6236:34860 | `component/rating/fill` | Semantic | 493 | 0 | 0 |
| 7424:15143 | `component/section-header/heading-max-width` | Semantic | 68 | 0 | 0 |
| 7424:15144 | `component/section-header/lead-max-width` | Semantic | 50 | 0 | 0 |

</details>

## 9. Wykonane 30.11: FOUNDATIONS

Siedem ramek (ID w [figma-links.md](../figma-links.md)). Kontrola: 1099 tekstów, wszystkie ze stylem; 0 surowych i 0 zdalnych kolorów, 0 odstępów bez zmiennej, brak nachodzenia na istniejące elementy. Wartości hex i px w tekstach są odczytem z 30.11; próbki są podpięte na żywo. Cofnięcie: usunięcie siedmiu ramek.

Do decyzji (opisane na planszach):
- cienie: reguła (md, lg) różni się od opisu skali i od użycia (`shadow/sm` na 33 warstwach);
- ikony: rozmiary Icon i zmiennych różne, lucide w kodzie, 43 z 91 ikon bez SVG;
- zdjęcia: reguła 4:3, a karty osób 405 × 222 i portfolio 405 × 256;
- wysokość pól: Input 40, Select 32, button 48; zaokrąglenie pola 6 i 8;
- logo: `Type=Default` to zaślepka, `Type4` bez roli.
