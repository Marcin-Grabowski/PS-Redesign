# Padding na stronie głównej — desktop 1440

Type: snapshot  
30.11.2026 · Audyt Impeccable Layout · Propozycja do akceptacji

**Hero i boczne marginesy są poprawne.** Najbardziej widoczna niespójność to 192 px pustej przestrzeni między sekcją o szkole a opiniami. Na sąsiednim przejściu od opinii do kontaktu ta sama miara wynosi 96 px. Oba wyniki pochodzą z geometrii widocznych kontenerów i zgadzają się z odczytem zrzutu całej strony. [Badany ekran Home](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6511-50398)

## Pomiar

Zmierzono cztery krawędzie każdej z dziesięciu sekcji w przepływie, nakładany nagłówek oraz dodatnie paddingi widocznych zagnieżdżonych elementów auto layoutu. Ramka strony ma 1440 × 6432 px i gap 0. Wszystkie sekcje w przepływie mają boki po 80 px powiązane z `padding/section/x`. Dostępna szerokość to 1280 px. Formularz kontaktowy jest dodatkowo wyśrodkowany w węższej kolumnie 842 px.

| Sekcja w kolejności strony | Góra / dół | Interpretacja |
|---|---:|---|
| Hero | 160 / 96 | Nagłówek ma 80 px, pozycję absolutną i y = 0. Treść hero zaczyna się na y = 160, więc pod nagłówkiem zostaje dokładnie 80 px. Góra wpisana ręcznie, dół powiązany z prymitywem padding/24. Zachować wygląd, podpiąć spacing/hero/top oraz padding/section/y. |
| Statystyki | 64 / 64 | Obie krawędzie stosują padding/section/y-compact. Spójny wąski pas. |
| Kursy roczne | 96 / 48 | Od dołu kontenera z kursami do początku gradientu finansowania zostaje 48 px. |
| Dofinansowanie | 96 / 96 | Symetryczny pas gradientu, obie krawędzie stosują padding/section/y. |
| Kursy krótkie | 48 / 48 | Tylko 48 px od końca gradientu do początku treści. Dół razem z górą kolejnej sekcji daje 96 px przed boksem CTA. |
| CTA | 48 / 48 | Biały rodzic otacza wewnętrzny CTA BOX. Powyżej i poniżej boksu odstępy do treści sąsiednich sekcji wynoszą po 96 px. |
| O szkole | 48 / 96 | Góra współtworzy odstęp pod boksem CTA. Dół wraz z górą opinii daje 192 px. |
| Opinie | 96 / 48 | Góra współtworzy największą lukę. Dół wraz z początkiem kontaktu daje 96 px. |
| Kontakt | 48 / 96 | Od opinii jest 96 px. Od końca formularza do pierwszej treści stopki zostaje 160 px (96 + 64). |
| Stopka | 64 / 0 | Zgodna z osobnym wzorem stopki w dokumentacji. |

Nagłówek ma własną ramkę 1920 px, wyśrodkowaną na stronie i przyciętą przez ekran. Dla oceny wyjątku hero znaczenie ma jego zmierzona wysokość 80 px.

## Decyzje do akceptacji

1. **Hero — uporządkować wyłącznie powiązania.** Zachować 160 px u góry i 96 px na dole. Token spacing/hero/top w trybie Desktop zawiera już pełne 160 px. Dodatkowe doliczenie 80 px dałoby błędne 240 px.
2. **Sekcje na wspólnym białym tle — przyjąć 96 px między grupami treści.** Na styku O szkole → Opinie proponuję zmniejszyć dolny padding pierwszej i górny drugiej z 96 do 48 px. Da to taki sam odstęp jak CTA → O szkole i Opinie → Kontakt. Stopkę pozostawić odrębnym zakończeniem strony.
3. **Przy zmianie tła mierzyć do widocznej krawędzi pasa.** Proponuję przetestować 96 px zamiast 48 px pod kursami rocznymi i nad kursami krótkimi. Obie białe sekcje uzyskają wtedy pełny odstęp od gradientu. Te dwie zmiany dodają razem 96 px, a poprzednia odejmuje 96 px. Łączna wysokość strony pozostaje taka sama przy obecnych wymiarach treści.
4. **Rozdzielić rolę paddingu i gapu.** Osiem zewnętrznych krawędzi sześciu sekcji bierze 48 px z gap/12. Dla pozostających połówek wspólnego odstępu proponuję istniejący padding/12. Dla pełnych krawędzi stosować padding/section/y. Dokumentacja zaleca symetryczne 96/96 dla standardowych sekcji i osobno opisuje CTA w boksie. Reguła dla sąsiadów na wspólnym tle byłaby zmianą tej zasady do akceptacji. [Reguły sekcji](../design-system/design-system.md)
5. **Wnętrza elementów.** Poza hero odczytano 24 dodatnie krawędzie bez przypiętej zmiennej. W nagłówku jest 12 krawędzi po 12 px oraz po cztery krawędzie 8 i 6 px. Wartości mają odpowiedniki w obecnej skali. W formularzu cztery pola mają ręczne 56 px po prawej. Przed zmianą sprawdzić przeznaczenie tej rezerwy w stanach pola. Sama liczba nie uzasadnia nowego tokenu.

Ocena dotyczy wskazanego stanu Home na desktopie. Zalecane wartości dla przejść są propozycją dla tego układu. Wdrożenie w komponentach wspólnych wymagałoby sprawdzenia pozostałych ekranów.
