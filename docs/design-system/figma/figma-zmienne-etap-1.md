# Zmienne Figma — etap 1 (26.10.2026)

Type: snapshot

Plik: [PS-Lo-Fi](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi). Zmiany w istniejących kolekcjach `Primitive` i `Semantic`. Identyfikatory zmiennych się nie zmieniły, więc podpięcia na ekranach i w komponentach zostały.

## Zmienione wartości

| Zmienna (nowa nazwa) | Było | Jest | Powód |
|---|---|---|---|
| `color/text/link` | teal/500 | teal/800 | kontrast 2,43 → 6,32 |
| `color/text/link-hover` | teal/500 | teal/900 | hover był identyczny z default |
| `color/text/muted` | neutral/500 | neutral/600 | na `bg/alt` 4,35 → 7,17 |
| `component/link/primary/default` | teal/600 | teal/800 | kontrast 3,26 → 6,32 |
| `component/link/primary/hover`, `active` | teal/600 | teal/900 | hover był identyczny z default |
| `component/link/secondary/hover` | neutral/950 | magenta/600 | hover był identyczny z default |
| `component/badge/secondary/fill` | teal/600 | teal/800 | biały tekst 3,26 → 6,32 |
| `component/badge/secondary/text-duo` | teal/600 | teal/800 | na teal/100 2,59 → 5,02 |
| `component/badge/tertiary/text` | base/white | olive/950 | na olive/500 2,19 → 5,87 |
| `typography/h1…h4/size` | wszystkie 5xl | 5xl / 4xl / 3xl / 2xl | wszystkie wskazywały na 48 px |
| `typography/body-lg`, `body`, `body-sm`, `label` `/size` | wszystkie 5xl | lg / base / sm / xs | jw. |
| `padding/8`, `gap/8` | 36 | 32 | zgodność z `size/8` |

## Zakresy (scopes)

- Kolory prymitywne: `ALL_SCOPES` (bez zmian). Puste zakresy ukrywały je w panelu wyboru koloru, a paleta ma być widoczna przy pracy — przywrócone tego samego dnia.
- Typografia prymitywna: `FONT_SIZE`, `LINE_HEIGHT`, `FONT_WEIGHT`, `FONT_FAMILY`.
- Tekst i linki: `TEXT_FILL` + `SHAPE_FILL` (strzałki przy linkach). Tła: `FRAME_FILL` + `SHAPE_FILL`. Obramowania i focus ring: `STROKE_COLOR`. Ikony: `SHAPE_FILL` + `STROKE_COLOR`. Elementy używane i jako wypełnienie, i jako obrys (marka, przyciski secondary/ghost, outline, card hover): `ALL_FILLS` + `STROKE_COLOR`.
- Rozmiary fontu: `FONT_SIZE`; rozmiary ikon i `hero/max-width`: `WIDTH_HEIGHT`; padding ikon: `GAP`.

## Primitive — reguły zmiany nazw

| Było | Jest |
|---|---|
| `color/Brand/{magenta,teal,olive}/N` | `color/{magenta,teal,olive}/N` |
| `color/Functional/{neutral,red,green,orange,yellow,blue,navy}/N` | `color/{…}/N` |
| `color/Base/{white,black}` | `color/base/{white,black}` |
| `color/Brand/{primary,secondary,tertiary}` | `_deprecated/color/brand-{…}` (duplikat `color/brand/*` z Semantic) |
| `Number` | `_deprecated/number` |
| `Size/*` | `size/*` |
| `border/*` | `border-width/*` |
| `Typography/font-family/Primary` | `typography/family/primary` |
| `Typography/font-{weight,size}/*` | `typography/{weight,size}/*` |
| `Typography/line-height/*` | `typography/line-height/*` |

## Semantic — nowe nazwy

| Było | Jest |
|---|---|
| `Body/Typography/color/primary` | `color/text/primary` |
| `Body/Typography/color/secondary` | `color/text/brand` |
| `Body/Typography/color/tertiary` | `color/text/muted` |
| `Body/Typography/color/inverse` | `color/text/inverse` |
| `Body/Typography/color/link-defolt` | `color/text/link` |
| `Body/Typography/color/link-hover` | `color/text/link-hover` |
| `Body/Typography/color/nav-link-{defolt,hover}` | `component/nav-link/text/{default,hover}` |
| `Body/bg/{page,alt,surface}` | `color/bg/{page,alt,surface}` |
| `Body/border/{primary,secondary,tertiary}` | `color/border/{strong,default,subtle}` |
| `Brand/*` | `color/brand/*` |
| `Body/Typography/Heading/h1…h4` | `typography/h1…h4/size` |
| `Body/Typography/Body/{large,base,small}` | `typography/{body-lg,body,body-sm}/size` |
| `Body/Typography/Label/small` | `typography/label/size` |
| `Icon/color/{prmiary,secondary,disabled,inverse}` | `color/icon/{brand,primary,disabled,inverse}` |
| `Icon/color/{bg,bg-secondary}` | `color/icon/{bg-brand,bg-muted}` |
| `Icon/size/{sm,md,l,xl}` | `component/icon/size/{sm,md,lg,xl}` |
| `Icon/padding/{sm,md,l}` | `component/icon/padding/{sm,md,lg}` |
| `Button/Primary/{default,hover,active,disabled}` | `component/button/primary/bg/{…}` |
| `Button/Primary/{text,text-disabled}` | `component/button/primary/text/{default,disabled}` |
| `Button/Primary/focusRing` | `component/button/primary/focus-ring` |
| `Button/secondary/{default-outline,hover,active,disabled-outline}` | `component/button/secondary/{default,hover,active,disabled}` |
| `Button/secondary/text-fill` | `component/button/secondary/bg` |
| `Button/secondary/focusRing` | `component/button/secondary/focus-ring` |
| `Button/Ghost/*` (`focusRing`) | `component/button/ghost/*` (`focus-ring`) |
| `Button/Link/{Primary,Secondary,Nav}/*` | `component/link/{primary,secondary,nav}/*` |
| `Badge/{Primary,Secondary,Tertiray}/Default` | `component/badge/{primary,secondary,tertiary}/text` |
| `Badge/*/{Fill,Outline,bg duo,text duo}` | `component/badge/*/{fill,outline,bg-duo,text-duo}` |
| `Card/Primary/{hover,bg}` | `component/card/{hover,bg}` |
| `Acordion/Primary/{default,hover}` | `component/accordion/{default,hover}` |
| `Breadcrumb/*`, `Anchor Nav/*` | `component/breadcrumb/*`, `component/anchor-nav/*` (`Default` → `default`) |
| `hero/max-width` | `component/hero/max-width` |
| `Filter/*` | `prototype/filter/{dtp-i-druk,grafika-i-marketing,3d,web-design,show-more}` |
| `test/sh1…8` | `prototype/test/sh1…8` |
| `Body/s`, `Body/large 5` | `_deprecated/body-s`, `_deprecated/body-large-5` |

## Korekta skal kolorów według logo (26.10.2026)

Kolory odczytane z oficjalnego logo: magenta `#b04090`, olive `#b0b613`, teal `#00afcb`, napis „publishing” `#07000d`, napis „school” `#4d4d4d` (≈ `neutral/600`). Skale teal i olive w krokach 200–400 miały prawie równą jasność i neonowe odcienie (olive 300 był jaśniejszy niż 200), a navy miał kotwicę `#2a2c65` na pozycji 500, przez co kroki 500–950 były prawie identyczne. Po zmianie jasność (OKLCH L) spada równo na całej skali.

| Zmienna | Było | Jest |
|---|---|---|
| `color/teal/200` | `#89e7f2` | `#a1ddec` |
| `color/teal/300` | `#41ebff` | `#7dcee1` |
| `color/teal/400` | `#07e5ff` | `#54bed6` |
| `color/teal/500` | `#00b7cc` | `#00afcb` (logo) |
| `color/olive/200` | `#e5e892` | `#dce0a3` |
| `color/olive/300` | `#e8ed52` | `#cdd27e` |
| `color/olive/400` | `#e1e71c` | `#c0c455` |
| `color/olive/500` | `#b1b613` | `#b0b613` (logo) |
| `color/navy/50` | `#f4f4f7` | `#f6f7fb` |
| `color/navy/100` | `#dfdfe8` | `#dddfec` |
| `color/navy/200` | `#b4b5c9` | `#c0c4dd` |
| `color/navy/300` | `#8a8baa` | `#a3a8ce` |
| `color/navy/400` | `#595a87` | `#858bbd` |
| `color/navy/500` | `#2a2c65` | `#6a70ab` |
| `color/navy/600` | `#242554` | `#555999` |
| `color/navy/700` | `#1e1e41` | `#434686` |
| `color/navy/800` | `#181730` | `#363774` |
| `color/navy/900` | `#131120` | `#2a2c65` (dawna kotwica) |
| `color/navy/950` | `#100e18` | `#1a1b41` |

Zasada: teal i olive w kroku 500 to kolory dekoracyjne (kontrast z białym 2,6 i 2,2). Tekst w tych kolorach zaczyna się od 800. Magenta 500 i navy 500 nadają się na tekst.

Logo osadzone w Figmie używa innych kolorów (`#a4488d`, `#b1b63e`, `#4eacc8`) niż oficjalny plik — do podmiany na oficjalne SVG.

## Tła — neutralne warstwy (26.10.2026)

| Token | Wartość | Zastosowanie |
|---|---|---|
| `color/bg/page` | base/white | tło strony |
| `color/bg/subtle` | neutral/50 | co druga sekcja (nowy) |
| `color/bg/muted` | neutral/100 | karty na białym, pasy sekcji (dawne `color/bg/alt`) |
| `color/bg/surface` | base/white | karty na szarym tle (było neutral/200 przy 40% krycia, nieużywane) |
| `color/bg/inverse` | neutral/950 | CTA, stopka (nowy) |
| `color/bg/brand` | magenta/500 | pasma marki (nowy) |
| `color/bg/brand-subtle` | magenta/50 | delikatne tło z marką (nowy) |

Wszystkie mają zakres `FRAME_FILL` + `SHAPE_FILL`. 442 wypełnienia podpięte bezpośrednio pod prymityw `neutral/100` (430 na stronie Work, 12 na stronie Card) przepięte na `color/bg/muted` — wygląd bez zmian, ale zmiana tokena działa teraz wszędzie.

## Kolory grup kursów (26.10.2026)

Każda grupa kursów ma trzy tokeny: `bg` (tło kafelka ikony i plakietki), `fg` (ikona i tekst plakietki), `accent` (dekoracja, np. kropka). Przyciski i linki zostają w magencie marki.

| Grupa | `bg` | `fg` | `accent` | fg na bg |
|---|---|---|---|---|
| `color/category/grafika-3d` | teal/100 | teal/800 | teal/500 | 5,0:1 |
| `color/category/dtp-i-druk` | blue/100 | blue/700 | blue/500 | 5,5:1 |
| `color/category/web-i-ux` | magenta/100 | magenta/700 | magenta/500 | 6,2:1 |
| `color/category/grafika-i-marketing` | orange/100 | orange/800 | orange/500 | 6,4:1 |

Pierwsza wersja (tego samego dnia) miała DTP w olive i grafikę i marketing w nowej skali amber. Zamienione na popularne kolory kategorii (blue, orange) z istniejących skal Tailwinda — plansza: [group-colors/plansza.png](../group-colors/plansza.png). Skala `color/amber/50–950` (kotwica `#D97706`) została w palecie, obecnie nieużywana.

Podpięte: kafelki ikon w kartach kursów na Home (4 roczne + Blender) i na liście kursów krótkich (6 kart) oraz plakietki grup na dole kart.

## Komponent Badge (26.10.2026)

Zestaw `Badge` (strona „Badge/Tags”) — właściwość `Type`: **Grafika 3D**, **DTP i druk**, **Web i UX**, **Grafika i marketing**, Neutral (kolumny w tej kolejności). Stany bez zmian (Default, Secondary, Destructive, Outline, Ghost).

Typy Magenta i Teal usunięte — powielały kolory Web i UX oraz Grafika 3D. Ich 63 instancje w całym pliku (zakładki nawigacji, „Nabór na kursy roczne…”, „Start: koniec września”, „Data artykułu”) przepięte na Web i UX / Grafika 3D w tym samym stanie, z zachowaniem etykiet i ikon. Tokeny `component/badge/primary|secondary/*` zostały w kolekcji, ale zestaw ich już nie używa.

- Typy grup używają tokenów `color/category/<grupa>/*`: Default = tło `fg` + biały tekst, Secondary = tło `bg` + tekst `fg`, Outline i Ghost = tekst/obrys `fg`. Destructive bez zmian (czerwony).
- „Oiive” (nieużywany, literówka) zamieniony na „DTP i druk”.
- Magenta i Teal podpięte pod `component/badge/primary|secondary/*` — poprawiony kontrast: tekst Secondary teal 2,1 → 5,0:1, magenta 3,8 → 4,8:1, biały na teal 2,6 → 6,3:1. `component/badge/secondary/outline`: teal/700 → teal/800 (4,45 → 6,3:1).
- Na stronie Work 59 plakietek grup przepiętych na warianty `Secondary` właściwej grupy (bez ręcznych nadpisań koloru), ikony wyłączone.
- Do uporządkowania: w zestawie są 4 kopie wariantów `Type=Neutral` (16 duplikatów o tych samych nazwach, nieużywane).

## Styl Apple: tekst i karty (26.10.2026)

- `color/text/primary`: neutral/950 → **neutral/900** (`#171717`) — łagodniejsza czerń, kontrast z białym nadal ok. 17,9:1 (wzór: Apple `#1d1d1f`).
- Karta kursu (`Card`, `Type=kurs`): stan Default bez cienia (było `Shadow/sm`), Hover z `Shadow/md` (było `Shadow/lg`). Kartę od tła odróżnia samo wypełnienie `color/bg/muted` i zaokrąglenie 24 px.
- 9 kart kursów na stronie Work miało tło `color/bg/surface` (białe) — bez cienia znikały na białej sekcji, więc przepięte na `color/bg/muted`.

## Cienie (26.10.2026)

Style efektów `Shadow/*` mają `offset-y`, `blur` i `spread` podpięte pod zmienne `shadow/offset-y|blur|spread/<rozmiar>`. Wartości stylów są teraz takie jak w zmiennych (wcześniej `md` i `lg` miały inne rozmycie). Dodane brakujące rozmiary `xs`, `xl`, `2xl`. Kolor: czerń z przezroczystością (jeszcze bez tokena).

| Styl | offset-y | blur | spread | krycie | Uwagi |
|---|---|---|---|---|---|
| `Shadow/xs` | 1 | 1 | 0 | 5% | nowy |
| `Shadow/sm` | 1 | 2 | 0 | 5% | bez zmian |
| `Shadow/md` | 4 | 8 | −1 | 10% | blur 6 → 8 |
| `Shadow/lg` | 10 | 16 | −3 | 10% | blur 15 → 16 |
| `Shadow/xl` | 20 | 24 | −5 | 10% | nowy |
| `Shadow/2xl` | 25 | 40 | −12 | 25% | nowy |

Zasada: karta statyczna `sm`, karta po najechaniu `md`, elementy pływające (menu, modal) `lg`/`xl`, hero `2xl`.

## Karty kursów (26.10.2026)

- Komponent `Card` (`Type=kurs`, Default i Hover): „Program obejmuje:” (było „obejmuję”), chipy w wierszu z zawijaniem (odstęp 8 px), tekst zastępczy chipa „Narzędzie”.
- Badge `Type=Neutral` (Secondary, Outline, Ghost): tekst podpięty pod `color/text/muted` (był `#737373`, za słaby kontrast na szarej karcie).
- Home: narzędzia w chipach z `site/` — Grafika 3D: Blender, Cinema 4D, Maya; Grafika DTP: InDesign, Photoshop, Illustrator; Web Designer: Figma, WordPress, Webflow; Graphic Designer: Photoshop, Illustrator, InDesign.

## Do zrobienia później

- Usunąć grupę `_deprecated/*`, gdy potwierdzimy, że nic jej nie używa.
- Nazwy wariantów komponentów (`State=Defolt`, `Filrer=`) — osobno, bo zmiana może rozjechać nadpisania.
- Tokeny stanów formularza (`color/status/*`), wspólny focus ring, tryb Mobile dla typografii.
- Przepiąć ręcznie wpisane `#00b7cc` i `#b04090` na zmienne.
- Etap 2: osobne kolekcje Component i Prototype.
