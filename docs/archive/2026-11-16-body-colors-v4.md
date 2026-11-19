# Body colors — plan minimalny, wersja 4

Type: archive
Superseded by: ../design-system/design-system.md

Projekt: PS Lo-Fi  
Status: tylko dokumentacja. Figmy nie zmieniono. Wersja 4 zastępuje wcześniejsze rozbudowane propozycje.

## 1. Zakres

**Dwa jednolite tła i jeden gradient.** Bez osobnych kolorów dla kart, muted, overlay i hover.

| Zastosowanie | Docelowy token / styl | Wartość |
|---|---|---|
| Strona, jasne mega menu, białe powierzchnie | bg/body | White — #FFFFFF |
| Karty, muted, naprzemienna sekcja | bg/alternate | neutral/100 — #F5F5F5 |
| Wybrana sekcja akcentowa | bg/gradient — Paint Style | Istniejący ciemny gradient magenta |

„Jeden kolor dla zmiany” przyjmujemy jako **neutral/100**, wspólny dla kart i muted. Nie dodajemy kolejnych jasnych szarości ani osobnych teł magenta/50 i magenta/500.

Inspiracja [Apple Polska](https://www.apple.com/pl/): spokojna baza, oszczędne akcenty i hierarchia budowana odstępami oraz typografią. To kierunek projektu Publishing School, bez kopiowania palety Apple.

## 2. Tekst

| Token | Primitive | Kolor | Zastosowanie |
|---|---|---|---|
| text/primary | color/neutral/950 | #0A0A0A | Nagłówki, główny tekst, karty i jasne overlay |
| text/secondary/neutral | color/neutral/700 | #404040 | Opisy i metadane |
| text/secondary/brand | color/magenta/500 | #B04090 | Alternatywny secondary, krótkie akcenty brandowe |
| text/inverse | color/base/white | #FFFFFF | Tekst na ciemnym gradiencie |

**Tekst karty = text/primary. Tekst jasnego overlay = text/primary.**

Nie tworzymy text/on-card, text/on-overlay ani dodatkowego text/muted. Mniej istotne informacje korzystają z secondary neutral. Inverse pozostaje potrzebny do czytelnego tekstu na ciemnym gradiencie.

Istniejące tokeny linków i buttonów pozostają poza zakresem upraszczania body. Nie tworzymy dodatkowych odpowiedników tych samych kolorów na potrzeby tekstu kart.

## 3. Jeden gradient

Wykorzystujemy obecny ciemny gradient magenta. Rezygnujemy z proponowanego wcześniej drugiego gradientu brand-soft.

Figma przechowuje gradient jako **Paint Style**, a jego kolory stopów można powiązać ze zmiennymi COLOR. Nie tworzymy fikcyjnej zmiennej typu GRADIENT.

| Zmienna COLOR | Alias do Primitive | Przybliżony kolor |
|---|---|---|
| gradient/start | color/magenta/700 | #7C2D65 |
| gradient/middle | color/magenta/900 | #451C39 |
| gradient/end | color/magenta/950 | #2B1224 |

Jeden docelowy Paint Style: **bg/gradient**.

Zachowujemy dotychczasowy charakter i geometrię używanego gradientu. W poprzednim odczycie stopy miały pozycje 0%, ok. 24,52% i 75%. Nie dokładamy zmiennych do kąta, położenia ani opacity i nie zmieniamy tych parametrów przy okazji porządkowania kolorów.

Przed wdrożeniem wybieramy istniejący zgodny styl i zachowujemy jego ID. Pozostałe style gradientów kwalifikujemy do zastąpienia dopiero po sprawdzeniu, czy faktycznie odpowiadają temu samemu gradientowi.

Na gradiencie stosujemy text/inverse. Nie tworzymy gradientów per karta, per sekcja ani dla hover.

Dokumentacja: [typy zmiennych Figma](https://developers.figma.com/docs/plugins/api/VariableResolvedDataType/), [kolor stopu gradientu](https://developers.figma.com/docs/plugins/api/VariableBindableColorStopField/).

## 4. Minimalny zestaw do używania

- **Background:** 2 zmienne — bg/body, bg/alternate.
- **Tekst:** 4 zmienne — primary, secondary neutral, secondary brand, inverse.
- **Gradient:** 1 styl, sterowany 3 zmiennymi kolorów stopów.

Łącznie **9 zmiennych COLOR i 1 Paint Style** w zakresie tego planu. Nie oznacza to usunięcia pozostałych zmiennych całego design systemu.

Primitive pozostają źródłem wartości. Nie zmieniamy ich odcieni. Istniejące tokeny kontrolek, focusu, kategorii, statusów i buttonów nadal pełnią swoje funkcje.

## 5. Zastąpienia

| Zbędna osobna rola / dotychczasowe zastosowanie | Docelowe zastosowanie |
|---|---|
| bg/page, bg/overlay | bg/body |
| bg/card, bg/muted | bg/alternate — ta sama zmienna |
| bg/section, bg/secondary/neutral | bg/body lub bg/alternate zgodnie z układem sekcji |
| bg/secondary/brand-subtle, bg/secondary/brand | Usunąć z propozycji; bez dodatkowego jednolitego tła brandowego |
| bg/gradient/brand-soft | Usunąć z propozycji |
| bg/gradient/brand-deep | Jeden styl bg/gradient |
| text/on-card, text/on-overlay | text/primary |
| text/muted | text/secondary/neutral |
| text/on-brand w sekcji gradientowej | text/inverse |
| bg/card-hover i kolory obramowania hover kart | Usunąć z propozycji; brak osobnej palety hover |
| component/card/hover | Wycofać po sprawdzeniu użycia; zastąpić domyślną rolą danej warstwy |

To mapa ról, nie polecenie globalnego zastępowania każdego podobnego koloru. Na przykład tekst na buttonie i kolor zdjęcia nie są tłem body.

### Mapowanie istniejących zmiennych

| Obecny token / ID | Docelowe powiązanie |
|---|---|
| shadcn/background — VariableID:6207:32374 | bg/body; zachować ID |
| shadcn/foreground — VariableID:6207:32375 | text/primary; zachować ID; Light → neutral/950 |
| shadcn/card — VariableID:6207:32376 | bg/alternate; zachować ID; Light → neutral/100 |
| shadcn/card-foreground — VariableID:6207:32377 | text/primary; przejściowo alias zgodności |
| shadcn/popover — VariableID:6207:32378 | bg/body; przejściowo alias zgodności |
| shadcn/popover-foreground — VariableID:6207:32379 | text/primary; przejściowo alias zgodności |
| shadcn/muted — VariableID:6207:32384 | bg/alternate; przejściowo alias zgodności |
| shadcn/muted-foreground — VariableID:6207:32385 | text/secondary/neutral w Light; po kontroli hierarchii tekstu |
| color/bg/page — VariableID:3951:9766 | bg/body |
| color/bg/surface — VariableID:3951:13852 | bg/alternate w zastosowaniach kart |
| color/bg/muted — VariableID:3951:13851 | bg/alternate |
| color/bg/subtle — VariableID:5612:21808 | bg/body lub bg/alternate według zastosowania |
| component/card/bg — VariableID:4659:5395 | bg/alternate; opcjonalny istniejący alias zgodności, bez nowego koloru |
| component/card/hover — VariableID:4394:13651 | Wycofać po migracji, bez nowego koloru hover |

Zewnętrzny color/bg/muted, ID VariableID:10e397ca1c2a5e54d600763899e0c0a784425af9/21:258, odpinamy od właściwych teł kart i zastępujemy lokalnym bg/alternate. Nie usuwamy zewnętrznej biblioteki globalnie.

Wykorzystujemy istniejące ID zamiast zakładać kolejne duplikaty. Nazwa kolekcji może zostać uporządkowana do Body colors. Pozostałe tokeny komponentowe w istniejącej kolekcji nie są objęte automatycznym usuwaniem.

## 6. Kontrast WCAG

Wyniki z wcześniejszych obliczeń na rzeczywistych primitive projektu:

| Tekst | Tło | Kontrast |
|---|---|---:|
| Primary neutral/950 | Body white | 19,80:1 |
| Primary neutral/950 | Alternate neutral/100 | 18,16:1 |
| Secondary neutral/700 | Body white | 10,37:1 |
| Secondary neutral/700 | Alternate neutral/100 | 9,51:1 |
| Secondary brand magenta/500 | Body white | 5,27:1 |
| Secondary brand magenta/500 | Alternate neutral/100 | 4,84:1 |
| Inverse white | Stopy ciemnego gradientu | 8,70:1 / 14,20:1 / 17,26:1 |

Pary tekstowe przekraczają próg 4,5:1 dla zwykłego tekstu. Gradient wymaga jeszcze kontroli całego obszaru faktycznie leżącego pod tekstem, nie tylko kolorów stopów.

Brak osobnego koloru hover kart nie usuwa widocznego focusu klawiaturowego. Istniejące focus i wymagane granice kontrolek pozostają sprawdzane według WCAG.

Źródła: [WCAG 1.4.3 — kontrast tekstu](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [WCAG 1.4.11 — kontrast elementów UI](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).

## 7. Kolejność po zatwierdzeniu

1. Zapisać obecne ID, wartości i powiązania.
2. Uporządkować wskazane zmienne, zachowując ID oraz kontrakty eksportu.
3. Podpiąć strony i jasne overlay do bg/body, a karty i muted do bg/alternate.
4. Podpiąć główny tekst kart i overlay do text/primary.
5. Ujednolicić jeden styl gradientu i kolory jego stopów.
6. Sprawdzić źródłowe komponenty, nadpisania makiet i kontrast.
7. Przedstawić końcową listę zmiennych możliwych do usunięcia po sprawdzeniu wszystkich referencji.

Nie zmieniamy buttonów, kolorów kategorii, zdjęć, interakcji headera ani istniejącego Dark. Plan wartości powyżej dotyczy Light; nie wolno mechanicznie zastąpić wartości Dark jasną paletą.

**Teraz aktualizowany jest wyłącznie plik Markdown. Wdrożenie w Figmie i fizyczne usuwanie zmiennych wymagają potwierdzenia użytkownika.**
