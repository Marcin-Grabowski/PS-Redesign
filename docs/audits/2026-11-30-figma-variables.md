# Audyt Variables — Publishing School, PS-Hi-Fi

Type: snapshot  
Data odczytu: 30.11.2026 · Rekomendacje do akceptacji

**Zachować trzy kolekcje.** Najwięcej porządku da rozdzielenie stanu prototypu od tokenów wizualnych oraz wskazanie jednego źródła powtarzających się wymiarów. Osobna kolekcja komponentowa zwiększyłaby koszt migracji 82 istniejących tokenów bez wykazanej potrzeby osobnych trybów lub publikacji.

## Zakres i źródło

Odczytano z API Figmy 672 lokalne definicje, ich identyfikatory, wartości w każdym trybie, typy, zakresy, opisy, widoczność przy publikacji i składnię dla kodu. Sprawdzono 868 pól wartości, łącznie z przejściem po łańcuchach aliasów. Badanie obejmowało wyłącznie definicje Variables i kolekcji. Użycie przez warstwy, style, inne pliki oraz interakcje pozostaje niezweryfikowane. Liczba odwołań w rejestrze na końcu dotyczy wyłącznie wartości innych Variables. [Plik PS-Hi-Fi](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=367-11039)

Przy ocenie przyjęto rozróżnienie między poprawnością referencji, znaczeniem roli i zakresem podpowiedzi w edytorze. Zbieżność wartości to przesłanka do przeglądu. Dwie role mogą mieć dziś ten sam kolor i celowo zmieniać się niezależnie. [Figma — Variable](https://developers.figma.com/docs/plugins/api/Variable/) · [DTCG — aliasy i referencje](https://www.designtokens.org/tr/2025.10/format/#aliases-references)

## Architektura obecna i docelowa

| Kolekcja | Stan odczytany | Zalecenie |
|---|---|---|
| Primitive | 337 zmiennych. 170 Color, 161 Number, 6 String. Jeden tryb domyślny `px`. Wszystkie wartości bezpośrednie. | Zachować ID i nazwę kolekcji. Nazwać tryb `Default`, ponieważ zawiera też kolory, rodzinę pisma, krzywe ruchu i procenty. Zachować grupy właściwości o odrębnych jednostkach. |
| Semantic | 196 zmiennych. 116 Color, 51 Number, 21 Boolean, 8 String. Domyślny Desktop i drugi tryb Mobile. Wewnątrz 82 tokeny `component/*`. | Zachować oba tryby, role globalne i podgrupę komponentową. Przykładem uzasadnionej roli jest tło przycisku dla konkretnego wariantu i stanu. Docelowo usunąć stąd odpowiedzialność za stan prototypu. |
| Prototype | 139 zmiennych. 69 String, 66 Boolean, 4 Number, 0 Color. Jeden tryb Default. 76 formularzy, 36 legacy, 8 list, 7 cen, 2 aktywne ścieżki, 10 flag pod polskimi nazwami grup. | Zachować organizację według funkcji, nazwy grup zapisywać po angielsku w kebab-case. Polskie teksty użytkowe oraz wartości sterujące pozostawić w obecnym brzmieniu. |
| Kolekcje historyczne | Lokalny wykaz obejmuje tylko trzy kolekcje powyżej. Starsza dokumentacja wspomina shadcn i Buttons. | W tym pliku nie ma podstaw do planowania usuwania tych kolekcji. |

**Graf zależności jest spójny.** 300 pól trybu odwołuje się z Semantic do Primitive, 32 z Semantic do innych ról Semantic. Skontrolowano oba tryby osobno. Wszystkie ścieżki kończą się wartością właściwego typu. Brak cykli, brakujących wartości i celów spoza lokalnego wykazu. W obrębie każdej kolekcji każda pełna nazwa jest unikalna. 25 z 196 definicji Semantic różni się między trybami. Przykład prawidłowej zależności wielostopniowej to `category/web-i-ux/on-accent → color/text/inverse → Primitive: color/base/white`.

## Problemy według priorytetu

| Priorytet | Ustalenie i skutek | Działanie do akceptacji |
|---|---|---|
| Critical | Brak potwierdzonego problemu z rozwiązywaniem wartości lub integralnością grafu. | Zachować poprawne zależności. |
| High | 21 Boolean w `Semantic/prototype/*` ma wartość true w obu trybach i ALL_SCOPES. Osiem par w `test` i `test 2` ma identyczne końcówki i wartości. Flagi filtrów mieszają się z publicznymi rolami wizualnymi. | Wskazać Prototype jako właściciela funkcji. Najpierw zidentyfikować konsumentów wszystkich 21 ID. Dopiero wtedy zdecydować o przeprowadzce lub scaleniu poszczególnych par. |
| High | `spacing/header-offset` ma opis rezerwacji miejsca na nagłówek, a wartości 80/64 px. Reguła projektu podaje wysokość nagłówka 80 px również na mobile. | Wyjaśnić, czy 64 px jest świadomym wyjątkiem dla wariantu z okruszkami. Jeśli tak, doprecyzować nazwę i opis. Jeżeli token ma rezerwować pełne 80 px, zaproponować alias Mobile na `padding/20`. Wpływ na ekran wymaga osobnej weryfikacji. [Reguła projektu](../../AGENTS.md) |
| Medium | Skale `padding/*` i `gap/*` dublują literały `size/*`, mają też identyczne zakresy WIDTH_HEIGHT i GAP. Dla 160 px brakuje `size/40`. Rozdzielna edycja może rozstroić skale. | Uczynić `size/*` źródłem liczbowym. Zachować istniejące ID padding/gap jako aliasy. Jedynym proponowanym nowym prymitywem jest warunkowe `size/40 = 160`. |
| Medium | `component/button/primary-inverse/bg/hover` to magenta/100 na Desktop i biały na Mobile. Opis nie wyjaśnia różnicy. | Potwierdzić intencję. Przy celowej różnicy dodać opis, w przeciwnym razie uzgodnić jeden cel dla obu trybów. |
| Medium | `component/button/secondary/bg` ma zakres tła i alias na tło, ale opis mówi o kolorze tekstu hover/active. W tej rodzinie nazwy mieszają `content`, `text` i stan bez nazwy właściwości. | Poprawić opis. Po potwierdzeniu roli domyślnej nazwać token `component/button/secondary/bg/default`. Dla `secondary/disabled` opis wskazuje ramkę — kandydat do nazwy `secondary/border/disabled` i zakresu STROKE_COLOR. |
| Medium | 170 bazowych kolorów ma ALL_SCOPES. Dla projektu z Semantic jako źródłem wyboru kolorów edytor podpowiada również paletę bazową. Kolory secondary hover i active mają w opisie tło **i** obrys, co uzasadnia więcej niż jeden zakres. | Ograniczyć podpowiedzi dla prymitywów do uzgodnionego sposobu pracy (pusty zakres dla pozycji wybieranych wyłącznie przez alias). Dla ról wizualnych dobierać zakres według właściwości. |
| Medium | `category/web-i-ux/*` to cztery nazwy sprzed decyzji o nazwie „Web design”. Stare grupy prototypowe i `sh5…sh8`, `name`, `przyczka` utrudniają identyfikację funkcji. | Zmienić cztery nazwy na `category/web-design/*` w miejscu. Znaczenie niejasnych flag ustalić przed nadaniem nowej nazwy. [Decyzje projektu](../decisions.md) |
| Medium | W czterech formularzach `consent/checked` jest napisem `"false"`. Nazwa sugeruje flagę. Wartości `*/value` często zawierają gotowy przykład z „np.”. | Ustalić kontrakt odczytu przed zmianą typu lub wartości. Jeśli stan jest kluczem wariantu, zachować String i opisać dopuszczalne wartości. Jeśli jest warunkiem logicznym, migrować do Boolean z mapą konsumentów. Rozróżnić prezentację podpowiedzi od początkowej odpowiedzi użytkownika. |
| Low | Tryb `px` nie opisuje całej Primitive. `padding/section/gap` opisuje odstęp między elementami pod gałęzią padding. `_deprecated/number` nie ma opisu, a publikowanie nie jest ukryte. | Nazwać tryb Default, rozważyć `spacing/section/gap`, dopisać powód wycofania i następcę po weryfikacji. |

## Skale i wartości

| Kategoria | Ocena i decyzja |
|---|---|
| Colors | 15 palet po 11 stopni, bazowa biel i cztery warianty bieli z alfą. W paletach tonalnych luminancja maleje wraz z numerem stopnia. `yellow/600` i `amber/500` dają to samo #D97706. Zachować obie pozycje w niezależnych skalach. Cztery pary category accent/on-accent mają obliczony kontrast 5,42–7,32:1. Jest to pomiar wartości tokenów. |
| Typography | 40 prymitywów i 36 ról. Rodzina Inter jako String, rozmiary, interlinie, tracking i wagi jako Number z odpowiednimi zakresami. Osiem ról ma komplet family/size/line-height/tracking. H1 to 48/36 px, subtitle 20/18, body-md 16/16. Wspólne aliasy rodziny i tracking 0 zachować. |
| Spacing | 16 tokenów padding, 15 gap, 28 size. `padding/28` ma odpowiednik `size/28`, lecz brak `gap/28` sam w sobie nie uzasadnia dodania tokenu. `spacing/hero/top` poprawnie wynosi 160/112. |
| Sizing | `size/control/sm, md, lg` zawierają literały 32, 40, 48. Zamienić wartości na aliasy `size/8, size/10, size/12` w obu trybach. Jednorazowe szerokości 524, 842 i 624 px można zachować lokalnie. Szerokość karty 411/320 ma własne znaczenie responsywne. |
| Border Radius | Dziewięć liczb 0, 2, 4, 6, 8, 12, 16, 24 i 9999, wszystkie CORNER_RADIUS. `full` jest odrębną rolą skrajną. Zachować. |
| Border Width | 0, 1, 2 i 4 px, wszystkie STROKE_FLOAT. Zachować. Brak osobnych aliasów semantycznych dla każdej grubości nie jest luką funkcjonalną. |
| Opacity | 0, 40, 50, 70 i 100 w skali procentowej, zakresy OPACITY i COLOR_OPACITY. Rozróżnić przezroczystość całego elementu i składnik alfa koloru przy eksporcie. Dwa literały RGBA w `component/button/ghost-inverse/bg/{hover,active}` opisują konkretne stany. Dodatkowa paleta byłaby uzasadniona dopiero przy współdzieleniu tej samej receptury. |

## Stan początkowy prototypu

- **Listy.** Trzy filtry startują od String `All`, trzy liczniki od liczby 6. Lightbox startuje od indeksu 1 i napisu `Desktop`. Opis indeksu podaje zakres 1–16. Wartości startowe są spójne z opisami. Powtórzenie w niezależnych listach pozwala przechowywać odrębny stan.
- **Ścieżki i cennik.** Aktywne ścieżki zaczynają od `roczne` i `urzad-pracy`, płatność od `raty`. Kwoty z jednostkami i tekstem są napisami prezentacyjnymi. Cztery flagi Rekrutacja odwzorowują dwie opcje, sześć flag dofinansowania ma jeden stan true. Nakładają się tematycznie z `paths/*/active`; równoważność zachowania pozostaje do sprawdzenia.
- **Formularze.** Cztery konteksty rozdzielają wartości i błędy. `show-error` i `fail-next-send` zaczynają od Boolean false, stany pól od napisu `default`. Zachować niezależność kontekstów. Dane demonstracyjne, tekst podsumowania i ustawienie daty mają sens jako tekst prezentacji, ale definicja nie pozwala ustalić, co traktowane jest jako odpowiedź.
- **Legacy.** 36 flag to macierz 6 × 6. Opisy wskazują następców `lists/courses/filter` i `visible-count`. Jest to wskazówka migracyjna, a nie dowód usunięcia powiązań. Brak Color w Prototype odpowiada odczytanym funkcjom.
- **Widoczność.** Kolekcja Prototype ma wyłączone ukrycie przy publikacji, tylko 4 ze 139 definicji mają indywidualne ukrycie. 76 zmiennych formularza ma składnię WEB. Jeżeli biblioteka ma publikować tylko tokeny wizualne, uzgodnić ukrycie kolekcji i wykluczenie jej z eksportu. Sprawdzić konsumentów biblioteki przed zmianą. TEXT_CONTENT służy wartościom wyświetlanym, puste zakresy pasują do wewnętrznego stanu. ALL_SCOPES dla Boolean nie dowodzi użycia.

## Kolejność wdrożenia po akceptacji

1. Zachować wersję pliku i mapę ID → kolekcja, tryb, alias, wartość końcowa. Porównać odczyt z rejestrem poniżej bezpośrednio przed migracją. Osobno ustalić konsumentów przez ID, nazwy eksportowe i wartości tekstowe używane jako klucze. Obejmuje to późniejszą kontrolę powiązań i zachowania poza zakresem tego audytu.
2. Zatwierdzić rozbieżności header-offset oraz hover, kontrakt zgód, regułę publikowania i zakres skal. Najpierw wykonać korekty opisów i nazw w miejscu, zachowując ID i mapowanie nazw dla eksportu. Sprawdzić składnię WEB oddzielnie, bo może być wpisana ręcznie.
3. Ustawić zgodne wartościowo aliasy wymiarów. Przyjąć size/40 tylko razem z decyzją o ujednoliceniu skali. Porównać rozwiązane wartości przed i po w każdym trybie. Oczekiwana liczba niezamierzonych różnic wynosi zero.
4. Migrować prototyp po jednej funkcji. Jeśli przeniesienie wymaga nowego ID, utrzymać starą i nową definicję do zakończenia przepinania, zapisać mapę stare→nowe, przenieść konsumentów i porównać stan początkowy oraz zmianę stanu. Dla niezależnych stanów zachować niezależne zmienne.
5. Wycofanie dopuścić dopiero po weryfikacji użycia, sprawdzeniu publikacji, przejściu testu regresji i zatwierdzeniu imiennej listy. Przy niezgodności odtworzyć poprzedni alias lub powiązanie z mapy. **Aktualna lista pozycji zatwierdzonych do usunięcia jest pusta.**

## Rejestr decyzji dla wszystkich definicji

Jedna pozycja na ID. W kolumnie wartości kolejność Semantic to Desktop / Mobile. Strzałka oznacza bezpośredni cel aliasu. Kolumna „Ref.” liczy pola trybów wskazujące na dane ID. Zapis kolorów to zaokrąglony sRGB w formacie #RRGGBBAA. Pusty zakres oznaczono kreską. Wszystkie decyzje są propozycjami.


### Primitive

| ID (VariableID) | Nazwa | Typ | Wartość | Scopes | Ref. | Zalecenie |
|---|---|---|---|---|---:|---|
| 3438:79 | `_deprecated/number` | FLOAT | `0` | — | 0 | Kandydat do wycofania po kontroli użycia |
| 3868:2223 | `border-width/medium` | FLOAT | `2` | STROKE_FLOAT | 0 | Zachować |
| 4194:6425 | `border-width/none` | FLOAT | `0` | STROKE_FLOAT | 0 | Zachować |
| 3868:2224 | `border-width/thick` | FLOAT | `4` | STROKE_FLOAT | 0 | Zachować |
| 3868:2222 | `border-width/thin` | FLOAT | `1` | STROKE_FLOAT | 0 | Zachować |
| 3448:1435 | `breakpoint/2xl` | FLOAT | `1536` | WIDTH_HEIGHT | 0 | Zachować |
| 3448:1434 | `breakpoint/lg` | FLOAT | `1024` | WIDTH_HEIGHT | 0 | Zachować |
| 3448:1436 | `breakpoint/md` | FLOAT | `768` | WIDTH_HEIGHT | 0 | Zachować |
| 3448:1437 | `breakpoint/sm` | FLOAT | `640` | WIDTH_HEIGHT | 0 | Zachować |
| 3448:1433 | `breakpoint/xl` | FLOAT | `1280` | WIDTH_HEIGHT | 0 | Zachować |
| 5621:21442 | `color/amber/100` | COLOR | `#fae6cdff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 5621:21443 | `color/amber/200` | COLOR | `#f5cc9fff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 5621:21444 | `color/amber/300` | COLOR | `#ecae6cff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 5621:21445 | `color/amber/400` | COLOR | `#e3903aff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 5621:21441 | `color/amber/50` | COLOR | `#fef7edff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 5621:21446 | `color/amber/500` | COLOR | `#d97706ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 5621:21447 | `color/amber/600` | COLOR | `#b85f02ff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 5621:21448 | `color/amber/700` | COLOR | `#994a08ff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 5621:21449 | `color/amber/800` | COLOR | `#7a3a0cff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 5621:21450 | `color/amber/900` | COLOR | `#5d2a0bff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 5621:21451 | `color/amber/950` | COLOR | `#3e1c0aff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 6146:33254 | `color/apricot/100` | COLOR | `#fed6b8ff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 6146:33255 | `color/apricot/200` | COLOR | `#ffb67bff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 6146:33256 | `color/apricot/300` | COLOR | `#f69d50ff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 6146:33257 | `color/apricot/400` | COLOR | `#d7853bff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 6146:33253 | `color/apricot/50` | COLOR | `#fff6f0ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 6146:33258 | `color/apricot/500` | COLOR | `#bc7331ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 6146:33259 | `color/apricot/600` | COLOR | `#a4652cff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 6146:33260 | `color/apricot/700` | COLOR | `#885426ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 6146:33261 | `color/apricot/800` | COLOR | `#6c4320ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 6146:33262 | `color/apricot/900` | COLOR | `#4d3119ff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 6146:33263 | `color/apricot/950` | COLOR | `#312012ff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 6146:33232 | `color/azure/100` | COLOR | `#cce1ffff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 6146:33233 | `color/azure/200` | COLOR | `#a6cafeff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 6146:33234 | `color/azure/300` | COLOR | `#7eb3feff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 6146:33235 | `color/azure/400` | COLOR | `#5e9cf4ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 6146:33231 | `color/azure/50` | COLOR | `#f4f8feff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 6146:33236 | `color/azure/500` | COLOR | `#3f86e8ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 6146:33237 | `color/azure/600` | COLOR | `#2172ddff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 6146:33238 | `color/azure/700` | COLOR | `#0366d6ff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 6146:33239 | `color/azure/800` | COLOR | `#00499eff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 6146:33240 | `color/azure/900` | COLOR | `#003576ff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 6146:33241 | `color/azure/950` | COLOR | `#002250ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3870:16898 | `color/base/white` | COLOR | `#ffffffff` | ALL_SCOPES | 13 | Zachować, przegląd scopes |
| 3857:2243 | `color/blue/100` | COLOR | `#dbeafeff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2244 | `color/blue/200` | COLOR | `#bfdbfeff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2245 | `color/blue/300` | COLOR | `#93c5fdff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2246 | `color/blue/400` | COLOR | `#60a5faff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2242 | `color/blue/50` | COLOR | `#eff6ffff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2247 | `color/blue/500` | COLOR | `#3b82f6ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2248 | `color/blue/600` | COLOR | `#2563ebff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2249 | `color/blue/700` | COLOR | `#1d4ed8ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2250 | `color/blue/800` | COLOR | `#1e40afff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2251 | `color/blue/900` | COLOR | `#1e3a8aff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3858:2224 | `color/blue/950` | COLOR | `#172554ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 6149:33234 | `color/emerald/100` | COLOR | `#bbecd6ff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 6149:33235 | `color/emerald/200` | COLOR | `#96d9bbff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 6149:33236 | `color/emerald/300` | COLOR | `#70c5a1ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 6149:33237 | `color/emerald/400` | COLOR | `#47b289ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 6149:33233 | `color/emerald/50` | COLOR | `#e7fff3ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 6149:33238 | `color/emerald/500` | COLOR | `#039f73ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 6149:33239 | `color/emerald/600` | COLOR | `#018b64ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 6149:33240 | `color/emerald/700` | COLOR | `#017453ff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 6149:33241 | `color/emerald/800` | COLOR | `#005d41ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 6149:33242 | `color/emerald/900` | COLOR | `#02432fff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 6149:33243 | `color/emerald/950` | COLOR | `#012c1eff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:14687 | `color/green/100` | COLOR | `#dcede3ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:14689 | `color/green/200` | COLOR | `#aed5beff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 3448:14688 | `color/green/300` | COLOR | `#80bc99ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:14683 | `color/green/400` | COLOR | `#4ca16eff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:14692 | `color/green/50` | COLOR | `#f3f9f6ff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 3448:14691 | `color/green/500` | COLOR | `#198645ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:14684 | `color/green/600` | COLOR | `#176d3aff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 3448:14690 | `color/green/700` | COLOR | `#14522eff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:14682 | `color/green/800` | COLOR | `#113924ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:14686 | `color/green/900` | COLOR | `#0f231aff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:14685 | `color/green/950` | COLOR | `#0e1715ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:16599 | `color/magenta/100` | COLOR | `#e8d4e2ff` | ALL_SCOPES | 15 | Zachować, przegląd scopes |
| 3448:16600 | `color/magenta/200` | COLOR | `#daafceff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:16601 | `color/magenta/300` | COLOR | `#d284bcff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:16602 | `color/magenta/400` | COLOR | `#c55ea7ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:16598 | `color/magenta/50` | COLOR | `#f9f6f8ff` | ALL_SCOPES | 6 | Zachować, przegląd scopes |
| 3448:16603 | `color/magenta/500` | COLOR | `#b04090ff` | ALL_SCOPES | 16 | Zachować, przegląd scopes |
| 3448:16604 | `color/magenta/600` | COLOR | `#96367bff` | ALL_SCOPES | 6 | Zachować, przegląd scopes |
| 3448:16605 | `color/magenta/700` | COLOR | `#7c2d65ff` | ALL_SCOPES | 10 | Zachować, przegląd scopes |
| 3448:16606 | `color/magenta/800` | COLOR | `#612350ff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 3448:16607 | `color/magenta/900` | COLOR | `#451c39ff` | ALL_SCOPES | 6 | Zachować, przegląd scopes |
| 3448:16608 | `color/magenta/950` | COLOR | `#2b1224ff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 3857:2253 | `color/navy/100` | COLOR | `#dddfecff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2254 | `color/navy/200` | COLOR | `#c0c4ddff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2255 | `color/navy/300` | COLOR | `#a3a8ceff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2256 | `color/navy/400` | COLOR | `#858bbdff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2252 | `color/navy/50` | COLOR | `#f6f7fbff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2257 | `color/navy/500` | COLOR | `#6a70abff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2258 | `color/navy/600` | COLOR | `#555999ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2259 | `color/navy/700` | COLOR | `#434686ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2260 | `color/navy/800` | COLOR | `#363774ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2261 | `color/navy/900` | COLOR | `#2a2c65ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3858:2225 | `color/navy/950` | COLOR | `#1a1b41ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:9727 | `color/neutral/100` | COLOR | `#f5f5f5ff` | ALL_SCOPES | 4 | Zachować, przegląd scopes |
| 3448:9729 | `color/neutral/200` | COLOR | `#e5e5e5ff` | ALL_SCOPES | 6 | Zachować, przegląd scopes |
| 3448:9728 | `color/neutral/300` | COLOR | `#d4d4d4ff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 3448:9732 | `color/neutral/400` | COLOR | `#a3a3a3ff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 3448:9733 | `color/neutral/50` | COLOR | `#fafafaff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:9726 | `color/neutral/500` | COLOR | `#737373ff` | ALL_SCOPES | 8 | Zachować, przegląd scopes |
| 3448:9725 | `color/neutral/600` | COLOR | `#525252ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:9730 | `color/neutral/700` | COLOR | `#404040ff` | ALL_SCOPES | 4 | Zachować, przegląd scopes |
| 3448:9724 | `color/neutral/800` | COLOR | `#262626ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:9723 | `color/neutral/900` | COLOR | `#171717ff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 3448:9731 | `color/neutral/950` | COLOR | `#0a0a0aff` | ALL_SCOPES | 6 | Zachować, przegląd scopes |
| 3448:16610 | `color/olive/100` | COLOR | `#ecedc6ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:16611 | `color/olive/200` | COLOR | `#dce0a3ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:16612 | `color/olive/300` | COLOR | `#cdd27eff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:16613 | `color/olive/400` | COLOR | `#c0c455ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:16609 | `color/olive/50` | COLOR | `#fafaf4ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:16614 | `color/olive/500` | COLOR | `#b0b613ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:16615 | `color/olive/600` | COLOR | `#989d10ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:16616 | `color/olive/700` | COLOR | `#80830eff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:16617 | `color/olive/800` | COLOR | `#676a0bff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:16618 | `color/olive/900` | COLOR | `#4b4d0cff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:16619 | `color/olive/950` | COLOR | `#32340aff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2223 | `color/orange/100` | COLOR | `#ffedd5ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2224 | `color/orange/200` | COLOR | `#fed7aaff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2225 | `color/orange/300` | COLOR | `#fdba74ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2226 | `color/orange/400` | COLOR | `#fb923cff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2222 | `color/orange/50` | COLOR | `#fff7edff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2227 | `color/orange/500` | COLOR | `#f97316ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2228 | `color/orange/600` | COLOR | `#ea580cff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2229 | `color/orange/700` | COLOR | `#c2410cff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2230 | `color/orange/800` | COLOR | `#9a3412ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2231 | `color/orange/900` | COLOR | `#7c2d12ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3858:2222 | `color/orange/950` | COLOR | `#431407ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:11503 | `color/red/100` | COLOR | `#f9dfdfff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 3448:11506 | `color/red/200` | COLOR | `#f1b4b3ff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 3448:11501 | `color/red/300` | COLOR | `#e88988ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:11507 | `color/red/400` | COLOR | `#df5757ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:11508 | `color/red/50` | COLOR | `#fdf4f4ff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 3448:11505 | `color/red/500` | COLOR | `#d62827ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:11504 | `color/red/600` | COLOR | `#ae2222ff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 3448:11500 | `color/red/700` | COLOR | `#811b1dff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 3448:11499 | `color/red/800` | COLOR | `#591618ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:11498 | `color/red/900` | COLOR | `#351014ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:11502 | `color/red/950` | COLOR | `#210d12ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:16587 | `color/teal/100` | COLOR | `#c2edf2ff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 3448:16588 | `color/teal/200` | COLOR | `#a1ddecff` | ALL_SCOPES | 4 | Zachować, przegląd scopes |
| 3448:16589 | `color/teal/300` | COLOR | `#7dcee1ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:16590 | `color/teal/400` | COLOR | `#54bed6ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:16586 | `color/teal/50` | COLOR | `#f4fafbff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 3448:16591 | `color/teal/500` | COLOR | `#00afcbff` | ALL_SCOPES | 4 | Zachować, przegląd scopes |
| 3448:16592 | `color/teal/600` | COLOR | `#009dafff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3448:16593 | `color/teal/700` | COLOR | `#008493ff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 3448:16594 | `color/teal/800` | COLOR | `#006a76ff` | ALL_SCOPES | 4 | Zachować, przegląd scopes |
| 3448:16595 | `color/teal/900` | COLOR | `#044d55ff` | ALL_SCOPES | 6 | Zachować, przegląd scopes |
| 3448:16596 | `color/teal/950` | COLOR | `#053339ff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 6146:33243 | `color/violet/100` | COLOR | `#e5d8feff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 6146:33244 | `color/violet/200` | COLOR | `#d2b9ffff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 6146:33245 | `color/violet/300` | COLOR | `#c09affff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 6146:33246 | `color/violet/400` | COLOR | `#ae7df6ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 6146:33242 | `color/violet/50` | COLOR | `#f9f6feff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 6146:33247 | `color/violet/500` | COLOR | `#9c62eaff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 6146:33248 | `color/violet/600` | COLOR | `#8d49deff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 6146:33249 | `color/violet/700` | COLOR | `#7928caff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 6146:33250 | `color/violet/800` | COLOR | `#650daeff` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 6146:33251 | `color/violet/900` | COLOR | `#4a0284ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 6146:33252 | `color/violet/950` | COLOR | `#31015aff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 6157:33300 | `color/white-alpha/10` | COLOR | `#ffffff1a` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 6157:33301 | `color/white-alpha/15` | COLOR | `#ffffff26` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 6157:33302 | `color/white-alpha/25` | COLOR | `#ffffff40` | ALL_SCOPES | 2 | Zachować, przegląd scopes |
| 6157:33303 | `color/white-alpha/40` | COLOR | `#ffffff66` | ALL_SCOPES | 4 | Zachować, przegląd scopes |
| 3857:2233 | `color/yellow/100` | COLOR | `#fef3c7ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2234 | `color/yellow/200` | COLOR | `#fde68aff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2235 | `color/yellow/300` | COLOR | `#fcd34dff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2236 | `color/yellow/400` | COLOR | `#fbbf24ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2232 | `color/yellow/50` | COLOR | `#fffbebff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2237 | `color/yellow/500` | COLOR | `#f59e0bff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2238 | `color/yellow/600` | COLOR | `#d97706ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2239 | `color/yellow/700` | COLOR | `#b45309ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2240 | `color/yellow/800` | COLOR | `#92400eff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3857:2241 | `color/yellow/900` | COLOR | `#78350fff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 3858:2223 | `color/yellow/950` | COLOR | `#451a03ff` | ALL_SCOPES | 0 | Zachować, przegląd scopes |
| 4199:4643 | `duration/base` | FLOAT | `200` | — | 0 | Zachować |
| 4199:4642 | `duration/fast` | FLOAT | `100` | — | 0 | Zachować |
| 4199:4641 | `duration/instant` | FLOAT | `0` | — | 0 | Zachować |
| 4199:4644 | `duration/slow` | FLOAT | `300` | — | 0 | Zachować |
| 4199:4645 | `duration/slower` | FLOAT | `500` | — | 0 | Zachować |
| 4199:4646 | `duration/slowest` | FLOAT | `700` | — | 0 | Zachować |
| 4199:4648 | `easing/ease-in` | STRING | `"cubic-bezier(0.4, 0, 1, 1)"` | — | 0 | Zachować |
| 4199:4650 | `easing/ease-in-out` | STRING | `"cubic-bezier(0.4, 0, 0.2, 1)"` | — | 0 | Zachować |
| 4199:4649 | `easing/ease-out` | STRING | `"cubic-bezier(0, 0, 0.2, 1)"` | — | 0 | Zachować |
| 4199:4647 | `easing/linear` | STRING | `"linear"` | — | 0 | Zachować |
| 4199:4651 | `easing/spring` | STRING | `"cubic-bezier(0.34, 1.56, 0.64, 1)"` | — | 0 | Zachować |
| 3875:23922 | `gap/1` | FLOAT | `4` | WIDTH_HEIGHT, GAP | 0 | Zachować ID, alias → size/1 |
| 4194:6421 | `gap/10` | FLOAT | `40` | WIDTH_HEIGHT, GAP | 0 | Zachować ID, alias → size/10 |
| 3854:16878 | `gap/12` | FLOAT | `48` | WIDTH_HEIGHT, GAP | 0 | Zachować ID, alias → size/12 |
| 3854:16879 | `gap/16` | FLOAT | `64` | WIDTH_HEIGHT, GAP | 0 | Zachować ID, alias → size/16 |
| 3854:16873 | `gap/2` | FLOAT | `8` | WIDTH_HEIGHT, GAP | 0 | Zachować ID, alias → size/2 |
| 3864:3411 | `gap/20` | FLOAT | `80` | WIDTH_HEIGHT, GAP | 0 | Zachować ID, alias → size/20 |
| 4331:3728 | `gap/24` | FLOAT | `96` | WIDTH_HEIGHT, GAP | 0 | Zachować ID, alias → size/24 |
| 3854:16874 | `gap/3` | FLOAT | `12` | WIDTH_HEIGHT, GAP | 0 | Zachować ID, alias → size/3 |
| 4331:3727 | `gap/32` | FLOAT | `128` | WIDTH_HEIGHT, GAP | 0 | Zachować ID, alias → size/32 |
| 3854:16875 | `gap/4` | FLOAT | `16` | WIDTH_HEIGHT, GAP | 0 | Zachować ID, alias → size/4 |
| 4194:6427 | `gap/40` | FLOAT | `160` | WIDTH_HEIGHT, GAP | 0 | Zachować ID, alias → size/40 (dodać po akceptacji) |
| 3854:16876 | `gap/5` | FLOAT | `20` | WIDTH_HEIGHT, GAP | 0 | Zachować ID, alias → size/5 |
| 3854:16877 | `gap/6` | FLOAT | `24` | WIDTH_HEIGHT, GAP | 0 | Zachować ID, alias → size/6 |
| 4194:6420 | `gap/7` | FLOAT | `28` | WIDTH_HEIGHT, GAP | 0 | Zachować ID, alias → size/7 |
| 3864:3412 | `gap/8` | FLOAT | `32` | WIDTH_HEIGHT, GAP | 0 | Zachować ID, alias → size/8 |
| 3868:2225 | `opacity/0` | FLOAT | `0` | OPACITY, COLOR_OPACITY | 0 | Zachować |
| 3868:2229 | `opacity/100` | FLOAT | `100` | OPACITY, COLOR_OPACITY | 0 | Zachować |
| 3868:2226 | `opacity/40` | FLOAT | `40` | OPACITY, COLOR_OPACITY | 0 | Zachować |
| 3868:2227 | `opacity/50` | FLOAT | `50` | OPACITY, COLOR_OPACITY | 0 | Zachować |
| 3868:2228 | `opacity/70` | FLOAT | `70` | OPACITY, COLOR_OPACITY | 0 | Zachować |
| 3875:23921 | `padding/1` | FLOAT | `4` | WIDTH_HEIGHT, GAP | 0 | Zachować ID, alias → size/1 |
| 4194:6424 | `padding/10` | FLOAT | `40` | WIDTH_HEIGHT, GAP | 0 | Zachować ID, alias → size/10 |
| 3475:2442 | `padding/12` | FLOAT | `48` | WIDTH_HEIGHT, GAP | 2 | Zachować ID, alias → size/12 |
| 3475:2444 | `padding/16` | FLOAT | `64` | WIDTH_HEIGHT, GAP | 2 | Zachować ID, alias → size/16 |
| 3475:2430 | `padding/2` | FLOAT | `8` | WIDTH_HEIGHT, GAP | 0 | Zachować ID, alias → size/2 |
| 3864:3420 | `padding/20` | FLOAT | `80` | WIDTH_HEIGHT, GAP | 2 | Zachować ID, alias → size/20 |
| 5718:21397 | `padding/24` | FLOAT | `96` | WIDTH_HEIGHT, GAP | 1 | Zachować ID, alias → size/24 |
| 5872:20508 | `padding/28` | FLOAT | `112` | WIDTH_HEIGHT, GAP | 1 | Zachować ID, alias → size/28 |
| 3475:2432 | `padding/3` | FLOAT | `12` | WIDTH_HEIGHT, GAP | 0 | Zachować ID, alias → size/3 |
| 5718:21398 | `padding/32` | FLOAT | `128` | WIDTH_HEIGHT, GAP | 1 | Zachować ID, alias → size/32 |
| 3475:2434 | `padding/4` | FLOAT | `16` | WIDTH_HEIGHT, GAP | 2 | Zachować ID, alias → size/4 |
| 3963:17966 | `padding/40` | FLOAT | `160` | WIDTH_HEIGHT, GAP | 2 | Zachować ID, alias → size/40 (dodać po akceptacji) |
| 3475:2435 | `padding/5` | FLOAT | `20` | WIDTH_HEIGHT, GAP | 0 | Zachować ID, alias → size/5 |
| 3475:2436 | `padding/6` | FLOAT | `24` | WIDTH_HEIGHT, GAP | 2 | Zachować ID, alias → size/6 |
| 4194:6422 | `padding/7` | FLOAT | `28` | WIDTH_HEIGHT, GAP | 0 | Zachować ID, alias → size/7 |
| 3864:3421 | `padding/8` | FLOAT | `32` | WIDTH_HEIGHT, GAP | 3 | Zachować ID, alias → size/8 |
| 3453:3021 | `radius/2xl` | FLOAT | `16` | CORNER_RADIUS | 0 | Zachować |
| 3453:3027 | `radius/3xl` | FLOAT | `24` | CORNER_RADIUS | 0 | Zachować |
| 3453:3019 | `radius/full` | FLOAT | `9999` | CORNER_RADIUS | 0 | Zachować |
| 3453:3026 | `radius/lg` | FLOAT | `8` | CORNER_RADIUS | 0 | Zachować |
| 3453:3022 | `radius/md` | FLOAT | `6` | CORNER_RADIUS | 0 | Zachować |
| 3453:3028 | `radius/none` | FLOAT | `0` | CORNER_RADIUS | 0 | Zachować |
| 3453:3024 | `radius/sm` | FLOAT | `4` | CORNER_RADIUS | 0 | Zachować |
| 3453:3023 | `radius/xl` | FLOAT | `12` | CORNER_RADIUS | 0 | Zachować |
| 3453:3025 | `radius/xs` | FLOAT | `2` | CORNER_RADIUS | 0 | Zachować |
| 4199:4628 | `shadow/blur/2xl` | FLOAT | `50` | EFFECT_FLOAT | 0 | Zachować |
| 6346:40711 | `shadow/blur/2xs` | FLOAT | `0` | EFFECT_FLOAT | 0 | Zachować |
| 4199:4626 | `shadow/blur/lg` | FLOAT | `15` | EFFECT_FLOAT | 0 | Zachować |
| 6346:40721 | `shadow/blur/lg-2` | FLOAT | `6` | EFFECT_FLOAT | 0 | Zachować |
| 4199:4625 | `shadow/blur/md` | FLOAT | `6` | EFFECT_FLOAT | 0 | Zachować |
| 6346:40718 | `shadow/blur/md-2` | FLOAT | `4` | EFFECT_FLOAT | 0 | Zachować |
| 4199:4624 | `shadow/blur/sm` | FLOAT | `3` | EFFECT_FLOAT | 0 | Zachować |
| 6346:40715 | `shadow/blur/sm-2` | FLOAT | `2` | EFFECT_FLOAT | 0 | Zachować |
| 4199:4627 | `shadow/blur/xl` | FLOAT | `25` | EFFECT_FLOAT | 0 | Zachować |
| 6346:40724 | `shadow/blur/xl-2` | FLOAT | `10` | EFFECT_FLOAT | 0 | Zachować |
| 4199:4623 | `shadow/blur/xs` | FLOAT | `2` | EFFECT_FLOAT | 0 | Zachować |
| 4199:4640 | `shadow/offset-y/2xl` | FLOAT | `25` | EFFECT_FLOAT | 0 | Zachować |
| 6346:40710 | `shadow/offset-y/2xs` | FLOAT | `1` | EFFECT_FLOAT | 0 | Zachować |
| 4199:4638 | `shadow/offset-y/lg` | FLOAT | `10` | EFFECT_FLOAT | 0 | Zachować |
| 6346:40720 | `shadow/offset-y/lg-2` | FLOAT | `4` | EFFECT_FLOAT | 0 | Zachować |
| 4199:4637 | `shadow/offset-y/md` | FLOAT | `4` | EFFECT_FLOAT | 0 | Zachować |
| 6346:40717 | `shadow/offset-y/md-2` | FLOAT | `2` | EFFECT_FLOAT | 0 | Zachować |
| 4199:4636 | `shadow/offset-y/sm` | FLOAT | `1` | EFFECT_FLOAT | 0 | Zachować |
| 6346:40714 | `shadow/offset-y/sm-2` | FLOAT | `1` | EFFECT_FLOAT | 0 | Zachować |
| 4199:4639 | `shadow/offset-y/xl` | FLOAT | `20` | EFFECT_FLOAT | 0 | Zachować |
| 6346:40723 | `shadow/offset-y/xl-2` | FLOAT | `8` | EFFECT_FLOAT | 0 | Zachować |
| 4199:4635 | `shadow/offset-y/xs` | FLOAT | `1` | EFFECT_FLOAT | 0 | Zachować |
| 4199:4634 | `shadow/spread/2xl` | FLOAT | `-12` | EFFECT_FLOAT | 0 | Zachować |
| 6346:40712 | `shadow/spread/2xs` | FLOAT | `0` | EFFECT_FLOAT | 0 | Zachować |
| 4199:4632 | `shadow/spread/lg` | FLOAT | `-3` | EFFECT_FLOAT | 0 | Zachować |
| 6346:40722 | `shadow/spread/lg-2` | FLOAT | `-4` | EFFECT_FLOAT | 0 | Zachować |
| 4199:4631 | `shadow/spread/md` | FLOAT | `-1` | EFFECT_FLOAT | 0 | Zachować |
| 6346:40719 | `shadow/spread/md-2` | FLOAT | `-2` | EFFECT_FLOAT | 0 | Zachować |
| 4199:4630 | `shadow/spread/sm` | FLOAT | `0` | EFFECT_FLOAT | 0 | Zachować |
| 6346:40716 | `shadow/spread/sm-2` | FLOAT | `-1` | EFFECT_FLOAT | 0 | Zachować |
| 4199:4633 | `shadow/spread/xl` | FLOAT | `-5` | EFFECT_FLOAT | 0 | Zachować |
| 6346:40725 | `shadow/spread/xl-2` | FLOAT | `-6` | EFFECT_FLOAT | 0 | Zachować |
| 4199:4629 | `shadow/spread/xs` | FLOAT | `0` | EFFECT_FLOAT | 0 | Zachować |
| 3438:173 | `size/0` | FLOAT | `0` | WIDTH_HEIGHT, GAP | 0 | Zachować |
| 3438:167 | `size/0-5` | FLOAT | `2` | WIDTH_HEIGHT, GAP | 0 | Zachować |
| 3438:155 | `size/1` | FLOAT | `4` | WIDTH_HEIGHT, GAP | 0 | Zachować |
| 3438:175 | `size/1-5` | FLOAT | `6` | WIDTH_HEIGHT, GAP | 0 | Zachować |
| 3438:172 | `size/10` | FLOAT | `40` | WIDTH_HEIGHT, GAP | 0 | Zachować |
| 3854:16869 | `size/11` | FLOAT | `44` | WIDTH_HEIGHT, GAP | 0 | Zachować |
| 3438:158 | `size/12` | FLOAT | `48` | WIDTH_HEIGHT, GAP | 2 | Zachować |
| 3438:159 | `size/16` | FLOAT | `64` | WIDTH_HEIGHT, GAP | 2 | Zachować |
| 3438:165 | `size/2` | FLOAT | `8` | WIDTH_HEIGHT, GAP | 0 | Zachować |
| 3438:171 | `size/2-5` | FLOAT | `10` | WIDTH_HEIGHT, GAP | 0 | Zachować |
| 3438:166 | `size/20` | FLOAT | `80` | WIDTH_HEIGHT, GAP | 0 | Zachować |
| 3438:163 | `size/24` | FLOAT | `96` | WIDTH_HEIGHT, GAP | 0 | Zachować |
| 3438:160 | `size/28` | FLOAT | `112` | WIDTH_HEIGHT, GAP | 0 | Zachować |
| 3438:156 | `size/3` | FLOAT | `12` | WIDTH_HEIGHT, GAP | 2 | Zachować |
| 3438:149 | `size/3-5` | FLOAT | `14` | WIDTH_HEIGHT, GAP | 0 | Zachować |
| 3438:168 | `size/32` | FLOAT | `128` | WIDTH_HEIGHT, GAP | 0 | Zachować |
| 3438:164 | `size/36` | FLOAT | `144` | WIDTH_HEIGHT, GAP | 0 | Zachować |
| 3438:180 | `size/4` | FLOAT | `16` | WIDTH_HEIGHT, GAP | 2 | Zachować |
| 3438:169 | `size/48` | FLOAT | `192` | WIDTH_HEIGHT, GAP | 0 | Zachować |
| 3438:182 | `size/5` | FLOAT | `20` | WIDTH_HEIGHT, GAP | 0 | Zachować |
| 3438:170 | `size/6` | FLOAT | `24` | WIDTH_HEIGHT, GAP | 4 | Zachować |
| 3438:153 | `size/64` | FLOAT | `256` | WIDTH_HEIGHT, GAP | 0 | Zachować |
| 3438:178 | `size/7` | FLOAT | `28` | WIDTH_HEIGHT, GAP | 0 | Zachować |
| 3438:177 | `size/8` | FLOAT | `32` | WIDTH_HEIGHT, GAP | 2 | Zachować |
| 3878:6716 | `size/80` | FLOAT | `320` | WIDTH_HEIGHT, GAP | 0 | Zachować |
| 3438:161 | `size/9` | FLOAT | `36` | WIDTH_HEIGHT, GAP | 0 | Zachować |
| 3878:6717 | `size/96` | FLOAT | `384` | WIDTH_HEIGHT, GAP | 0 | Zachować |
| 3438:183 | `size/px` | FLOAT | `1` | WIDTH_HEIGHT, GAP | 0 | Zachować |
| 4378:5595 | `typography/family/primary` | STRING | `"Inter"` | FONT_FAMILY | 16 | Zachować |
| 4378:5584 | `typography/line-height/2xl` | FLOAT | `32` | LINE_HEIGHT | 2 | Zachować |
| 4378:5581 | `typography/line-height/3xl` | FLOAT | `36` | LINE_HEIGHT | 2 | Zachować |
| 6653:13936 | `typography/line-height/4-5xl` | FLOAT | `48` | LINE_HEIGHT | 1 | Zachować |
| 4378:5576 | `typography/line-height/4xl` | FLOAT | `40` | LINE_HEIGHT | 0 | Zachować |
| 6656:13935 | `typography/line-height/4xl-relaxed` | FLOAT | `44` | LINE_HEIGHT | 1 | Zachować |
| 4378:5594 | `typography/line-height/5xl` | FLOAT | `56` | LINE_HEIGHT | 1 | Zachować |
| 4378:5575 | `typography/line-height/6xl` | FLOAT | `60` | LINE_HEIGHT | 0 | Zachować |
| 4378:5578 | `typography/line-height/7xl` | FLOAT | `72` | LINE_HEIGHT | 0 | Zachować |
| 4378:5598 | `typography/line-height/8xl` | FLOAT | `96` | LINE_HEIGHT | 0 | Zachować |
| 4378:5599 | `typography/line-height/base` | FLOAT | `24` | LINE_HEIGHT | 2 | Zachować |
| 4378:5586 | `typography/line-height/lg` | FLOAT | `28` | LINE_HEIGHT | 1 | Zachować |
| 4378:5588 | `typography/line-height/sm` | FLOAT | `20` | LINE_HEIGHT | 2 | Zachować |
| 4378:5577 | `typography/line-height/xl` | FLOAT | `28` | LINE_HEIGHT | 2 | Zachować |
| 4378:5590 | `typography/line-height/xs` | FLOAT | `16` | LINE_HEIGHT | 2 | Zachować |
| 4378:5602 | `typography/size/2xl` | FLOAT | `24` | FONT_SIZE | 2 | Zachować |
| 4378:5585 | `typography/size/3xl` | FLOAT | `30` | FONT_SIZE | 2 | Zachować |
| 6653:13935 | `typography/size/4-5xl` | FLOAT | `40` | FONT_SIZE | 1 | Zachować |
| 4378:5592 | `typography/size/4xl` | FLOAT | `36` | FONT_SIZE | 1 | Zachować |
| 4378:5591 | `typography/size/5xl` | FLOAT | `48` | FONT_SIZE | 1 | Zachować |
| 4378:5580 | `typography/size/6xl` | FLOAT | `60` | FONT_SIZE | 0 | Zachować |
| 4378:5587 | `typography/size/7xl` | FLOAT | `72` | FONT_SIZE | 0 | Zachować |
| 4378:5582 | `typography/size/8xl` | FLOAT | `96` | FONT_SIZE | 0 | Zachować |
| 4378:5579 | `typography/size/base` | FLOAT | `16` | FONT_SIZE | 2 | Zachować |
| 4378:5601 | `typography/size/lg` | FLOAT | `18` | FONT_SIZE | 1 | Zachować |
| 4378:5574 | `typography/size/sm` | FLOAT | `14` | FONT_SIZE | 2 | Zachować |
| 4378:5597 | `typography/size/xl` | FLOAT | `20` | FONT_SIZE | 2 | Zachować |
| 4378:5593 | `typography/size/xs` | FLOAT | `12` | FONT_SIZE | 2 | Zachować |
| 6660:39881 | `typography/tracking/2xl` | FLOAT | `-0.5` | LETTER_SPACING | 2 | Zachować |
| 6660:39882 | `typography/tracking/3xl` | FLOAT | `-0.6` | LETTER_SPACING | 2 | Zachować |
| 6660:39884 | `typography/tracking/4-5xl` | FLOAT | `-0.9` | LETTER_SPACING | 1 | Zachować |
| 6660:39883 | `typography/tracking/4xl` | FLOAT | `-0.8` | LETTER_SPACING | 1 | Zachować |
| 6660:39885 | `typography/tracking/5xl` | FLOAT | `-1` | LETTER_SPACING | 1 | Zachować |
| 6265:40640 | `typography/tracking/normal` | FLOAT | `0` | LETTER_SPACING | 8 | Zachować |
| 6660:39880 | `typography/tracking/xl` | FLOAT | `-0.3` | LETTER_SPACING | 1 | Zachować |
| 4378:5600 | `typography/weight/bold` | FLOAT | `700` | FONT_WEIGHT | 2 | Zachować |
| 6265:40639 | `typography/weight/light` | FLOAT | `300` | FONT_WEIGHT | 0 | Zachować |
| 4378:5583 | `typography/weight/medium` | FLOAT | `500` | FONT_WEIGHT | 2 | Zachować |
| 4378:5589 | `typography/weight/regular` | FLOAT | `400` | FONT_WEIGHT | 2 | Zachować |
| 4378:5596 | `typography/weight/semibold` | FLOAT | `600` | FONT_WEIGHT | 2 | Zachować |

### Semantic

| ID (VariableID) | Nazwa | Typ | Wartość | Scopes | Ref. | Zalecenie |
|---|---|---|---|---|---:|---|
| 6146:33275 | `category/dtp-i-druk/accent` | COLOR | `→ Primitive/color/emerald/700` / `→ Primitive/color/emerald/700` | ALL_FILLS, STROKE_COLOR | 0 | Zachować |
| 6146:33273 | `category/dtp-i-druk/bg` | COLOR | `→ Primitive/color/emerald/100` / `→ Primitive/color/emerald/100` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 6146:33274 | `category/dtp-i-druk/fg` | COLOR | `→ Primitive/color/emerald/900` / `→ Primitive/color/emerald/900` | SHAPE_FILL, TEXT_FILL, STROKE_COLOR | 0 | Zachować |
| 6149:33245 | `category/dtp-i-druk/on-accent` | COLOR | `→ Semantic/color/text/inverse` / `→ Semantic/color/text/inverse` | SHAPE_FILL, TEXT_FILL | 0 | Zachować |
| 6146:33269 | `category/grafika-3d/accent` | COLOR | `→ Primitive/color/apricot/300` / `→ Primitive/color/apricot/300` | ALL_FILLS, STROKE_COLOR | 0 | Zachować |
| 6146:33267 | `category/grafika-3d/bg` | COLOR | `→ Primitive/color/apricot/100` / `→ Primitive/color/apricot/100` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 6146:33268 | `category/grafika-3d/fg` | COLOR | `→ Primitive/color/apricot/900` / `→ Primitive/color/apricot/900` | SHAPE_FILL, TEXT_FILL, STROKE_COLOR | 0 | Zachować |
| 6149:33247 | `category/grafika-3d/on-accent` | COLOR | `→ Primitive/color/apricot/950` / `→ Primitive/color/apricot/950` | SHAPE_FILL, TEXT_FILL | 0 | Zachować |
| 6146:33272 | `category/grafika-i-marketing/accent` | COLOR | `→ Primitive/color/violet/700` / `→ Primitive/color/violet/700` | ALL_FILLS, STROKE_COLOR | 0 | Zachować |
| 6146:33270 | `category/grafika-i-marketing/bg` | COLOR | `→ Primitive/color/violet/100` / `→ Primitive/color/violet/100` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 6146:33271 | `category/grafika-i-marketing/fg` | COLOR | `→ Primitive/color/violet/800` / `→ Primitive/color/violet/800` | SHAPE_FILL, TEXT_FILL, STROKE_COLOR | 0 | Zachować |
| 6149:33246 | `category/grafika-i-marketing/on-accent` | COLOR | `→ Semantic/color/text/inverse` / `→ Semantic/color/text/inverse` | SHAPE_FILL, TEXT_FILL | 0 | Zachować |
| 6146:33266 | `category/web-i-ux/accent` | COLOR | `→ Primitive/color/azure/700` / `→ Primitive/color/azure/700` | ALL_FILLS, STROKE_COLOR | 0 | Przemianować → category/web-design/accent |
| 6146:33264 | `category/web-i-ux/bg` | COLOR | `→ Primitive/color/azure/100` / `→ Primitive/color/azure/100` | FRAME_FILL, SHAPE_FILL | 0 | Przemianować → category/web-design/bg |
| 6146:33265 | `category/web-i-ux/fg` | COLOR | `→ Primitive/color/azure/900` / `→ Primitive/color/azure/900` | SHAPE_FILL, TEXT_FILL, STROKE_COLOR | 0 | Przemianować → category/web-design/fg |
| 6149:33244 | `category/web-i-ux/on-accent` | COLOR | `→ Semantic/color/text/inverse` / `→ Semantic/color/text/inverse` | SHAPE_FILL, TEXT_FILL | 0 | Przemianować → category/web-design/on-accent |
| 5612:21811 | `color/bg/accent` | COLOR | `→ Primitive/color/magenta/50` / `→ Primitive/color/magenta/50` | FRAME_FILL, SHAPE_FILL | 2 | Zachować |
| 3951:9766 | `color/bg/background` | COLOR | `→ Primitive/color/base/white` / `→ Primitive/color/base/white` | FRAME_FILL, SHAPE_FILL | 2 | Zachować |
| 6891:12831 | `color/bg/card` | COLOR | `→ Primitive/color/neutral/100` / `→ Primitive/color/neutral/100` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 5612:21809 | `color/bg/inverse` | COLOR | `→ Primitive/color/neutral/950` / `→ Primitive/color/neutral/950` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 3951:13851 | `color/bg/muted` | COLOR | `→ Primitive/color/neutral/100` / `→ Primitive/color/neutral/100` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 6863:12715 | `color/bg/on-gradient` | COLOR | `→ Primitive/color/white-alpha/15` / `→ Primitive/color/white-alpha/15` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 6863:12716 | `color/bg/on-gradient-hover` | COLOR | `→ Primitive/color/white-alpha/25` / `→ Primitive/color/white-alpha/25` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 6891:12832 | `color/bg/popover` | COLOR | `→ Primitive/color/base/white` / `→ Primitive/color/base/white` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 4397:14539 | `color/border/default` | COLOR | `→ Primitive/color/neutral/200` / `→ Primitive/color/neutral/200` | STROKE_COLOR | 0 | Zachować |
| 6265:38859 | `color/border/error` | COLOR | `→ Primitive/color/red/600` / `→ Primitive/color/red/600` | STROKE_COLOR | 0 | Zachować |
| 6863:12719 | `color/gradient/end` | COLOR | `→ Primitive/color/magenta/950` / `→ Primitive/color/magenta/950` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 6863:12718 | `color/gradient/middle` | COLOR | `→ Primitive/color/magenta/900` / `→ Primitive/color/magenta/900` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 6863:12717 | `color/gradient/start` | COLOR | `→ Primitive/color/magenta/700` / `→ Primitive/color/magenta/700` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 5010:16421 | `color/icon/bg-brand` | COLOR | `→ Primitive/color/magenta/100` / `→ Primitive/color/magenta/100` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 5010:16658 | `color/icon/brand` | COLOR | `→ Primitive/color/magenta/500` / `→ Primitive/color/magenta/500` | SHAPE_FILL, STROKE_COLOR | 0 | Zachować |
| 5010:16423 | `color/icon/inverse` | COLOR | `→ Primitive/color/base/white` / `→ Primitive/color/base/white` | SHAPE_FILL, STROKE_COLOR | 0 | Zachować |
| 5010:16422 | `color/icon/primary` | COLOR | `→ Primitive/color/neutral/950` / `→ Primitive/color/neutral/950` | SHAPE_FILL, STROKE_COLOR | 0 | Zachować |
| 6157:33304 | `color/ring` | COLOR | `→ Primitive/color/teal/700` / `→ Primitive/color/teal/700` | STROKE_COLOR, EFFECT_COLOR | 2 | Zachować |
| 6157:33305 | `color/ring-inverse` | COLOR | `→ Primitive/color/teal/200` / `→ Primitive/color/teal/200` | STROKE_COLOR, EFFECT_COLOR | 0 | Zachować |
| 3951:13847 | `color/text/brand` | COLOR | `→ Primitive/color/magenta/500` / `→ Primitive/color/magenta/500` | SHAPE_FILL, TEXT_FILL | 4 | Zachować |
| 6093:33552 | `color/text/disabled` | COLOR | `→ Primitive/color/neutral/400` / `→ Primitive/color/neutral/400` | SHAPE_FILL, TEXT_FILL | 4 | Zachować |
| 6093:33554 | `color/text/error` | COLOR | `→ Primitive/color/red/700` / `→ Primitive/color/red/700` | SHAPE_FILL, TEXT_FILL | 2 | Zachować |
| 6093:33557 | `color/text/info` | COLOR | `→ Primitive/color/teal/800` / `→ Primitive/color/teal/800` | SHAPE_FILL, TEXT_FILL | 0 | Zachować |
| 5039:17744 | `color/text/inverse` | COLOR | `→ Primitive/color/base/white` / `→ Primitive/color/base/white` | SHAPE_FILL, TEXT_FILL | 14 | Zachować |
| 3951:13849 | `color/text/link` | COLOR | `→ Primitive/color/magenta/500` / `→ Primitive/color/magenta/500` | SHAPE_FILL, TEXT_FILL | 0 | Zachować |
| 6240:35334 | `color/text/link-active` | COLOR | `→ Primitive/color/magenta/700` / `→ Primitive/color/magenta/700` | SHAPE_FILL, TEXT_FILL | 0 | Zachować |
| 4378:5613 | `color/text/link-hover` | COLOR | `→ Primitive/color/magenta/600` / `→ Primitive/color/magenta/600` | SHAPE_FILL, TEXT_FILL | 0 | Zachować |
| 3951:9765 | `color/text/primary` | COLOR | `→ Primitive/color/neutral/950` / `→ Primitive/color/neutral/950` | SHAPE_FILL, TEXT_FILL | 0 | Zachować |
| 3958:15549 | `color/text/secondary` | COLOR | `→ Primitive/color/neutral/700` / `→ Primitive/color/neutral/700` | SHAPE_FILL, TEXT_FILL | 2 | Zachować |
| 6093:33555 | `color/text/success` | COLOR | `→ Primitive/color/green/600` / `→ Primitive/color/green/600` | SHAPE_FILL, TEXT_FILL | 0 | Zachować |
| 6093:33556 | `color/text/warning` | COLOR | `→ Primitive/color/amber/700` / `→ Primitive/color/amber/700` | SHAPE_FILL, TEXT_FILL | 0 | Zachować |
| 7386:56100 | `component/accordion/padding-x` | FLOAT | `→ Primitive/padding/6` / `→ Primitive/padding/4` | GAP | 0 | Zachować |
| 7386:56101 | `component/accordion/padding-y` | FLOAT | `→ Primitive/padding/8` / `→ Primitive/padding/6` | GAP | 0 | Zachować |
| 6265:38858 | `component/alert/error/bg` | COLOR | `→ Primitive/color/red/50` / `→ Primitive/color/red/50` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 6265:40635 | `component/alert/error/border` | COLOR | `→ Primitive/color/red/200` / `→ Primitive/color/red/200` | STROKE_COLOR | 0 | Zachować |
| 6265:38864 | `component/alert/info/bg` | COLOR | `→ Primitive/color/teal/50` / `→ Primitive/color/teal/50` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 6265:40638 | `component/alert/info/border` | COLOR | `→ Primitive/color/teal/200` / `→ Primitive/color/teal/200` | STROKE_COLOR | 0 | Zachować |
| 6265:38860 | `component/alert/success/bg` | COLOR | `→ Primitive/color/green/50` / `→ Primitive/color/green/50` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 6265:40636 | `component/alert/success/border` | COLOR | `→ Primitive/color/green/200` / `→ Primitive/color/green/200` | STROKE_COLOR | 0 | Zachować |
| 6265:38862 | `component/alert/warning/bg` | COLOR | `→ Primitive/color/amber/50` / `→ Primitive/color/amber/50` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 6265:40637 | `component/alert/warning/border` | COLOR | `→ Primitive/color/amber/200` / `→ Primitive/color/amber/200` | STROKE_COLOR | 0 | Zachować |
| 6146:33279 | `component/badge/destructive/bg` | COLOR | `→ Primitive/color/red/100` / `→ Primitive/color/red/100` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 6146:33280 | `component/badge/destructive/fg` | COLOR | `→ Semantic/color/text/error` / `→ Semantic/color/text/error` | SHAPE_FILL, TEXT_FILL | 0 | Zachować |
| 6149:33250 | `component/badge/important/accent` | COLOR | `→ Primitive/color/magenta/500` / `→ Primitive/color/magenta/500` | FRAME_FILL, SHAPE_FILL, STROKE_COLOR | 0 | Zachować |
| 6149:33248 | `component/badge/important/bg` | COLOR | `→ Primitive/color/magenta/100` / `→ Primitive/color/magenta/100` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 6149:33249 | `component/badge/important/fg` | COLOR | `→ Primitive/color/magenta/800` / `→ Primitive/color/magenta/800` | SHAPE_FILL, TEXT_FILL, STROKE_COLOR | 0 | Zachować |
| 6149:33251 | `component/badge/important/on-accent` | COLOR | `→ Semantic/color/text/inverse` / `→ Semantic/color/text/inverse` | SHAPE_FILL, TEXT_FILL | 0 | Zachować |
| 6149:33254 | `component/badge/info/accent` | COLOR | `→ Primitive/color/teal/500` / `→ Primitive/color/teal/500` | FRAME_FILL, SHAPE_FILL, STROKE_COLOR | 0 | Zachować |
| 6149:33252 | `component/badge/info/bg` | COLOR | `→ Primitive/color/teal/100` / `→ Primitive/color/teal/100` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 6149:33253 | `component/badge/info/fg` | COLOR | `→ Primitive/color/teal/900` / `→ Primitive/color/teal/900` | SHAPE_FILL, TEXT_FILL, STROKE_COLOR | 0 | Zachować |
| 6149:33255 | `component/badge/info/on-accent` | COLOR | `→ Primitive/color/teal/950` / `→ Primitive/color/teal/950` | SHAPE_FILL, TEXT_FILL | 0 | Zachować |
| 6146:33276 | `component/badge/neutral/accent` | COLOR | `→ Primitive/color/neutral/500` / `→ Primitive/color/neutral/500` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 6146:33277 | `component/badge/neutral/bg` | COLOR | `→ Primitive/color/neutral/200` / `→ Primitive/color/neutral/200` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 6146:33278 | `component/badge/neutral/border` | COLOR | `→ Primitive/color/neutral/500` / `→ Primitive/color/neutral/500` | STROKE_COLOR | 0 | Zachować |
| 6151:33233 | `component/badge/neutral/fg` | COLOR | `→ Semantic/color/text/secondary` / `→ Semantic/color/text/secondary` | SHAPE_FILL, TEXT_FILL, STROKE_COLOR | 0 | Zachować |
| 6151:33234 | `component/badge/neutral/on-accent` | COLOR | `→ Semantic/color/text/inverse` / `→ Semantic/color/text/inverse` | SHAPE_FILL, TEXT_FILL | 0 | Zachować |
| 6333:41985 | `component/badge/white/accent` | COLOR | `→ Primitive/color/base/white` / `→ Primitive/color/base/white` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 6333:41987 | `component/badge/white/bg` | COLOR | `→ Primitive/color/neutral/200` / `→ Primitive/color/neutral/200` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 6333:41988 | `component/badge/white/fg` | COLOR | `→ Primitive/color/base/white` / `→ Primitive/color/base/white` | SHAPE_FILL, TEXT_FILL, STROKE_COLOR | 0 | Zachować |
| 6333:41986 | `component/badge/white/on-accent` | COLOR | `→ Primitive/color/neutral/900` / `→ Primitive/color/neutral/900` | SHAPE_FILL, TEXT_FILL | 0 | Zachować |
| 6863:12730 | `component/button/ghost-inverse/bg/active` | COLOR | `#e8d4e224` / `#e8d4e224` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 6863:12729 | `component/button/ghost-inverse/bg/hover` | COLOR | `#e8d4e21a` / `#e8d4e21a` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 6863:12728 | `component/button/ghost-inverse/text/default` | COLOR | `→ Primitive/color/magenta/100` / `→ Primitive/color/magenta/100` | SHAPE_FILL, TEXT_FILL | 0 | Zachować |
| 6863:12726 | `component/button/ghost/bg/active` | COLOR | `→ Primitive/color/magenta/100` / `→ Primitive/color/magenta/100` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 6863:12725 | `component/button/ghost/bg/hover` | COLOR | `→ Semantic/color/bg/accent` / `→ Semantic/color/bg/accent` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 6863:12724 | `component/button/ghost/text/active` | COLOR | `→ Primitive/color/magenta/700` / `→ Primitive/color/magenta/700` | SHAPE_FILL, TEXT_FILL | 0 | Zachować |
| 6863:12723 | `component/button/ghost/text/default` | COLOR | `→ Semantic/color/text/brand` / `→ Semantic/color/text/brand` | SHAPE_FILL, TEXT_FILL | 0 | Zachować |
| 6131:33483 | `component/button/primary-inverse/bg/active` | COLOR | `→ Primitive/color/magenta/100` / `→ Primitive/color/magenta/100` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 6131:33481 | `component/button/primary-inverse/bg/default` | COLOR | `→ Primitive/color/magenta/50` / `→ Primitive/color/magenta/50` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 6131:33484 | `component/button/primary-inverse/bg/disabled` | COLOR | `→ Primitive/color/white-alpha/10` / `→ Primitive/color/white-alpha/10` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 6131:33482 | `component/button/primary-inverse/bg/hover` | COLOR | `→ Primitive/color/magenta/100` / `→ Primitive/color/base/white` | FRAME_FILL, SHAPE_FILL | 0 | Potwierdzić różnicę trybów |
| 6131:33485 | `component/button/primary-inverse/text/default` | COLOR | `→ Primitive/color/magenta/900` / `→ Primitive/color/magenta/900` | SHAPE_FILL, TEXT_FILL | 0 | Zachować |
| 3870:16862 | `component/button/primary/bg/active` | COLOR | `→ Primitive/color/magenta/700` / `→ Primitive/color/magenta/700` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 3870:16860 | `component/button/primary/bg/default` | COLOR | `→ Primitive/color/magenta/500` / `→ Primitive/color/magenta/500` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 3870:16861 | `component/button/primary/bg/hover` | COLOR | `→ Primitive/color/magenta/600` / `→ Primitive/color/magenta/600` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 3870:16897 | `component/button/primary/text/default` | COLOR | `→ Semantic/color/text/inverse` / `→ Semantic/color/text/inverse` | SHAPE_FILL, TEXT_FILL | 0 | Zachować |
| 6157:33309 | `component/button/secondary-inverse/bg/active` | COLOR | `→ Primitive/color/magenta/100` / `→ Primitive/color/magenta/100` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 6131:33488 | `component/button/secondary-inverse/bg/hover` | COLOR | `→ Primitive/color/magenta/50` / `→ Primitive/color/magenta/50` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 6162:33297 | `component/button/secondary-inverse/border/disabled` | COLOR | `→ Primitive/color/white-alpha/40` / `→ Primitive/color/white-alpha/40` | STROKE_COLOR | 0 | Zachować |
| 6131:33489 | `component/button/secondary-inverse/content/default` | COLOR | `→ Primitive/color/magenta/100` / `→ Primitive/color/magenta/100` | SHAPE_FILL, TEXT_FILL | 0 | Zachować |
| 6131:33491 | `component/button/secondary-inverse/text/disabled` | COLOR | `→ Primitive/color/white-alpha/40` / `→ Primitive/color/white-alpha/40` | SHAPE_FILL, TEXT_FILL | 0 | Zachować |
| 6863:12727 | `component/button/secondary-inverse/text/hover` | COLOR | `→ Primitive/color/magenta/900` / `→ Primitive/color/magenta/900` | SHAPE_FILL, TEXT_FILL | 0 | Zachować |
| 3870:16892 | `component/button/secondary/bg` | COLOR | `→ Semantic/color/bg/background` / `→ Semantic/color/bg/background` | FRAME_FILL, SHAPE_FILL | 0 | Poprawić opis, rozważyć bg/default |
| 3871:16904 | `component/button/secondary/bg/active` | COLOR | `→ Primitive/color/magenta/700` / `→ Primitive/color/magenta/700` | FRAME_FILL, SHAPE_FILL, STROKE_COLOR | 0 | Zachować |
| 3870:16867 | `component/button/secondary/bg/hover` | COLOR | `→ Primitive/color/magenta/500` / `→ Primitive/color/magenta/500` | ALL_FILLS, STROKE_COLOR | 0 | Zachować |
| 3870:16866 | `component/button/secondary/content/default` | COLOR | `→ Semantic/color/text/brand` / `→ Semantic/color/text/brand` | ALL_FILLS, STROKE_COLOR | 0 | Zachować |
| 3870:16870 | `component/button/secondary/disabled` | COLOR | `→ Semantic/color/text/disabled` / `→ Semantic/color/text/disabled` | ALL_FILLS, STROKE_COLOR | 0 | Uściślić rolę border/disabled i zakres |
| 6863:12722 | `component/button/secondary/text/hover` | COLOR | `→ Semantic/color/text/inverse` / `→ Semantic/color/text/inverse` | SHAPE_FILL, TEXT_FILL | 0 | Zachować |
| 7160:17589 | `component/carousel/card-width` | FLOAT | `411` / `320` | WIDTH_HEIGHT | 0 | Zachować |
| 6894:31032 | `component/decoration/primary` | COLOR | `→ Primitive/color/magenta/500` / `→ Primitive/color/magenta/500` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 6894:31033 | `component/decoration/secondary` | COLOR | `→ Primitive/color/teal/500` / `→ Primitive/color/teal/500` | FRAME_FILL, SHAPE_FILL | 0 | Zachować |
| 5160:10127 | `component/hero/max-width` | FLOAT | `524` / `524` | WIDTH_HEIGHT | 0 | Zachować |
| 5010:16649 | `component/icon/padding/lg` | FLOAT | `→ Primitive/size/6` / `→ Primitive/size/6` | GAP | 0 | Zachować |
| 5010:16650 | `component/icon/padding/md` | FLOAT | `→ Primitive/size/4` / `→ Primitive/size/4` | GAP | 0 | Zachować |
| 5010:16652 | `component/icon/padding/sm` | FLOAT | `→ Primitive/size/3` / `→ Primitive/size/3` | GAP | 0 | Zachować |
| 5010:16651 | `component/icon/size/lg` | FLOAT | `→ Primitive/size/12` / `→ Primitive/size/12` | WIDTH_HEIGHT | 0 | Zachować |
| 5010:16632 | `component/icon/size/md` | FLOAT | `→ Primitive/size/8` / `→ Primitive/size/8` | WIDTH_HEIGHT | 0 | Zachować |
| 5010:16633 | `component/icon/size/sm` | FLOAT | `→ Primitive/size/6` / `→ Primitive/size/6` | WIDTH_HEIGHT | 0 | Zachować |
| 5010:16653 | `component/icon/size/xl` | FLOAT | `→ Primitive/size/16` / `→ Primitive/size/16` | WIDTH_HEIGHT | 0 | Zachować |
| 6274:38853 | `component/input/border` | COLOR | `→ Primitive/color/neutral/500` / `→ Primitive/color/neutral/500` | STROKE_COLOR | 0 | Zachować |
| 6274:38854 | `component/input/border-hover` | COLOR | `→ Primitive/color/neutral/700` / `→ Primitive/color/neutral/700` | STROKE_COLOR | 0 | Zachować |
| 6274:38862 | `component/input/control-checked` | COLOR | `→ Primitive/color/magenta/500` / `→ Primitive/color/magenta/500` | FRAME_FILL, SHAPE_FILL, STROKE_COLOR | 0 | Zachować |
| 6863:12720 | `component/input/control-checked-hover` | COLOR | `→ Primitive/color/magenta/600` / `→ Primitive/color/magenta/600` | FRAME_FILL, SHAPE_FILL, STROKE_COLOR | 0 | Zachować |
| 6128:33484 | `component/link/secondary-inverse/disabled` | COLOR | `→ Primitive/color/neutral/500` / `→ Primitive/color/neutral/500` | SHAPE_FILL, TEXT_FILL | 0 | Zachować |
| 5569:36804 | `component/link/secondary/active` | COLOR | `→ Primitive/color/teal/900` / `→ Primitive/color/teal/900` | SHAPE_FILL, TEXT_FILL | 0 | Zachować |
| 5569:36802 | `component/link/secondary/default` | COLOR | `→ Primitive/color/teal/800` / `→ Primitive/color/teal/800` | SHAPE_FILL, TEXT_FILL | 0 | Zachować |
| 5569:36806 | `component/link/secondary/disabled` | COLOR | `→ Semantic/color/text/disabled` / `→ Semantic/color/text/disabled` | SHAPE_FILL, TEXT_FILL | 0 | Zachować |
| 5569:36805 | `component/link/secondary/focus` | COLOR | `→ Semantic/color/ring` / `→ Semantic/color/ring` | STROKE_COLOR | 0 | Zachować |
| 5569:36803 | `component/link/secondary/hover` | COLOR | `→ Primitive/color/teal/900` / `→ Primitive/color/teal/900` | SHAPE_FILL, TEXT_FILL | 0 | Zachować |
| 6236:34861 | `component/rating/empty` | COLOR | `→ Primitive/color/neutral/300` / `→ Primitive/color/neutral/300` | SHAPE_FILL, TEXT_FILL | 0 | Zachować |
| 6236:34860 | `component/rating/fill` | COLOR | `→ Primitive/color/amber/600` / `→ Primitive/color/amber/600` | SHAPE_FILL, TEXT_FILL | 0 | Zachować |
| 7424:15143 | `component/section-header/heading-max-width` | FLOAT | `842` / `842` | WIDTH_HEIGHT | 0 | Zachować |
| 7424:15144 | `component/section-header/lead-max-width` | FLOAT | `624` / `624` | WIDTH_HEIGHT | 0 | Zachować |
| 6859:12718 | `padding/section/gap` | FLOAT | `→ Primitive/padding/12` / `→ Primitive/padding/8` | GAP | 0 | Przemianować → spacing/section/gap |
| 6859:12715 | `padding/section/x` | FLOAT | `→ Primitive/padding/20` / `→ Primitive/padding/4` | GAP | 0 | Zachować |
| 6859:12716 | `padding/section/y` | FLOAT | `→ Primitive/padding/24` / `→ Primitive/padding/12` | GAP | 0 | Zachować |
| 6859:12717 | `padding/section/y-compact` | FLOAT | `→ Primitive/padding/16` / `→ Primitive/padding/8` | GAP | 0 | Zachować |
| 6859:12721 | `padding/section/y-under-nav` | FLOAT | `→ Primitive/padding/40` / `→ Primitive/padding/32` | GAP | 0 | Zachować |
| 5299:117515 | `prototype/filter/3d` | BOOLEAN | `true` / `true` | ALL_SCOPES | 0 | Migrować funkcję do Prototype po mapowaniu ID |
| 5299:117514 | `prototype/filter/grafika-i-marketing` | BOOLEAN | `true` / `true` | ALL_SCOPES | 0 | Migrować funkcję do Prototype po mapowaniu ID |
| 5299:117513 | `prototype/filter/list` | BOOLEAN | `true` / `true` | ALL_SCOPES | 0 | Migrować funkcję do Prototype po mapowaniu ID |
| 5299:143835 | `prototype/filter/show-more` | BOOLEAN | `true` / `true` | ALL_SCOPES | 0 | Migrować funkcję do Prototype po mapowaniu ID |
| 5299:117516 | `prototype/filter/web-design` | BOOLEAN | `true` / `true` | ALL_SCOPES | 0 | Migrować funkcję do Prototype po mapowaniu ID |
| 7442:85973 | `prototype/test 2/DTP i druk` | BOOLEAN | `true` / `true` | ALL_SCOPES | 0 | Porównać parę test/test 2, scalić tylko po weryfikacji konsumentów |
| 7442:85974 | `prototype/test 2/Grafika 3D` | BOOLEAN | `true` / `true` | ALL_SCOPES | 0 | Porównać parę test/test 2, scalić tylko po weryfikacji konsumentów |
| 7442:85972 | `prototype/test 2/Grafika i marketing` | BOOLEAN | `true` / `true` | ALL_SCOPES | 0 | Porównać parę test/test 2, scalić tylko po weryfikacji konsumentów |
| 7442:85971 | `prototype/test 2/Web design` | BOOLEAN | `true` / `true` | ALL_SCOPES | 0 | Porównać parę test/test 2, scalić tylko po weryfikacji konsumentów |
| 7442:85975 | `prototype/test 2/sh5` | BOOLEAN | `true` / `true` | ALL_SCOPES | 0 | Porównać parę test/test 2, scalić tylko po weryfikacji konsumentów |
| 7442:85976 | `prototype/test 2/sh6` | BOOLEAN | `true` / `true` | ALL_SCOPES | 0 | Porównać parę test/test 2, scalić tylko po weryfikacji konsumentów |
| 7442:85977 | `prototype/test 2/sh7` | BOOLEAN | `true` / `true` | ALL_SCOPES | 0 | Porównać parę test/test 2, scalić tylko po weryfikacji konsumentów |
| 7442:85978 | `prototype/test 2/sh8` | BOOLEAN | `true` / `true` | ALL_SCOPES | 0 | Porównać parę test/test 2, scalić tylko po weryfikacji konsumentów |
| 5313:175333 | `prototype/test/DTP i druk` | BOOLEAN | `true` / `true` | ALL_SCOPES | 0 | Porównać parę test/test 2, scalić tylko po weryfikacji konsumentów |
| 5313:175334 | `prototype/test/Grafika 3D` | BOOLEAN | `true` / `true` | ALL_SCOPES | 0 | Porównać parę test/test 2, scalić tylko po weryfikacji konsumentów |
| 5313:175332 | `prototype/test/Grafika i marketing` | BOOLEAN | `true` / `true` | ALL_SCOPES | 0 | Porównać parę test/test 2, scalić tylko po weryfikacji konsumentów |
| 5313:175331 | `prototype/test/Web design` | BOOLEAN | `true` / `true` | ALL_SCOPES | 0 | Porównać parę test/test 2, scalić tylko po weryfikacji konsumentów |
| 5313:175335 | `prototype/test/sh5` | BOOLEAN | `true` / `true` | ALL_SCOPES | 0 | Porównać parę test/test 2, scalić tylko po weryfikacji konsumentów |
| 5313:175336 | `prototype/test/sh6` | BOOLEAN | `true` / `true` | ALL_SCOPES | 0 | Porównać parę test/test 2, scalić tylko po weryfikacji konsumentów |
| 5313:175707 | `prototype/test/sh7` | BOOLEAN | `true` / `true` | ALL_SCOPES | 0 | Porównać parę test/test 2, scalić tylko po weryfikacji konsumentów |
| 5313:175708 | `prototype/test/sh8` | BOOLEAN | `true` / `true` | ALL_SCOPES | 0 | Porównać parę test/test 2, scalić tylko po weryfikacji konsumentów |
| 6510:13795 | `size/control/lg` | FLOAT | `48` / `48` | WIDTH_HEIGHT | 0 | Zachować, alias → size/12 |
| 6510:13794 | `size/control/md` | FLOAT | `40` / `40` | WIDTH_HEIGHT | 0 | Zachować, alias → size/10 |
| 6510:13793 | `size/control/sm` | FLOAT | `32` / `32` | WIDTH_HEIGHT | 0 | Zachować, alias → size/8 |
| 6859:12720 | `spacing/header-offset` | FLOAT | `→ Primitive/padding/20` / `→ Primitive/padding/16` | GAP | 0 | Potwierdzić różnicę trybów |
| 6859:12719 | `spacing/hero/top` | FLOAT | `→ Primitive/padding/40` / `→ Primitive/padding/28` | GAP | 0 | Zachować |
| 6542:13058 | `typography/body-md/family` | STRING | `→ Primitive/typography/family/primary` / `→ Primitive/typography/family/primary` | FONT_FAMILY | 0 | Zachować |
| 6542:13059 | `typography/body-md/line-height` | FLOAT | `→ Primitive/typography/line-height/base` / `→ Primitive/typography/line-height/base` | LINE_HEIGHT | 0 | Zachować |
| 4378:5609 | `typography/body-md/size` | FLOAT | `→ Primitive/typography/size/base` / `→ Primitive/typography/size/base` | FONT_SIZE | 0 | Zachować |
| 6542:13061 | `typography/body-md/tracking` | FLOAT | `→ Primitive/typography/tracking/normal` / `→ Primitive/typography/tracking/normal` | LETTER_SPACING | 0 | Zachować |
| 6542:13062 | `typography/body-sm/family` | STRING | `→ Primitive/typography/family/primary` / `→ Primitive/typography/family/primary` | FONT_FAMILY | 0 | Zachować |
| 6542:13063 | `typography/body-sm/line-height` | FLOAT | `→ Primitive/typography/line-height/sm` / `→ Primitive/typography/line-height/sm` | LINE_HEIGHT | 0 | Zachować |
| 4378:5610 | `typography/body-sm/size` | FLOAT | `→ Primitive/typography/size/sm` / `→ Primitive/typography/size/sm` | FONT_SIZE | 0 | Zachować |
| 6542:13065 | `typography/body-sm/tracking` | FLOAT | `→ Primitive/typography/tracking/normal` / `→ Primitive/typography/tracking/normal` | LETTER_SPACING | 0 | Zachować |
| 6533:13122 | `typography/caption/family` | STRING | `→ Primitive/typography/family/primary` / `→ Primitive/typography/family/primary` | FONT_FAMILY | 0 | Zachować |
| 6533:13120 | `typography/caption/line-height` | FLOAT | `→ Primitive/typography/line-height/xs` / `→ Primitive/typography/line-height/xs` | LINE_HEIGHT | 0 | Zachować |
| 6533:13119 | `typography/caption/size` | FLOAT | `→ Primitive/typography/size/xs` / `→ Primitive/typography/size/xs` | FONT_SIZE | 0 | Zachować |
| 6533:13123 | `typography/caption/tracking` | FLOAT | `→ Primitive/typography/tracking/normal` / `→ Primitive/typography/tracking/normal` | LETTER_SPACING | 0 | Zachować |
| 6542:13033 | `typography/h1/family` | STRING | `→ Primitive/typography/family/primary` / `→ Primitive/typography/family/primary` | FONT_FAMILY | 0 | Zachować |
| 6542:13034 | `typography/h1/line-height` | FLOAT | `→ Primitive/typography/line-height/5xl` / `→ Primitive/typography/line-height/4xl-relaxed` | LINE_HEIGHT | 0 | Zachować |
| 4378:5604 | `typography/h1/size` | FLOAT | `→ Primitive/typography/size/5xl` / `→ Primitive/typography/size/4xl` | FONT_SIZE | 0 | Zachować |
| 6542:13036 | `typography/h1/tracking` | FLOAT | `→ Primitive/typography/tracking/5xl` / `→ Primitive/typography/tracking/4xl` | LETTER_SPACING | 0 | Zachować |
| 6542:13037 | `typography/h2/family` | STRING | `→ Primitive/typography/family/primary` / `→ Primitive/typography/family/primary` | FONT_FAMILY | 0 | Zachować |
| 6542:13038 | `typography/h2/line-height` | FLOAT | `→ Primitive/typography/line-height/4-5xl` / `→ Primitive/typography/line-height/3xl` | LINE_HEIGHT | 0 | Zachować |
| 4378:5605 | `typography/h2/size` | FLOAT | `→ Primitive/typography/size/4-5xl` / `→ Primitive/typography/size/3xl` | FONT_SIZE | 0 | Zachować |
| 6542:13040 | `typography/h2/tracking` | FLOAT | `→ Primitive/typography/tracking/4-5xl` / `→ Primitive/typography/tracking/3xl` | LETTER_SPACING | 0 | Zachować |
| 6542:13041 | `typography/h3/family` | STRING | `→ Primitive/typography/family/primary` / `→ Primitive/typography/family/primary` | FONT_FAMILY | 0 | Zachować |
| 6542:13042 | `typography/h3/line-height` | FLOAT | `→ Primitive/typography/line-height/3xl` / `→ Primitive/typography/line-height/2xl` | LINE_HEIGHT | 0 | Zachować |
| 4378:5606 | `typography/h3/size` | FLOAT | `→ Primitive/typography/size/3xl` / `→ Primitive/typography/size/2xl` | FONT_SIZE | 0 | Zachować |
| 6542:13044 | `typography/h3/tracking` | FLOAT | `→ Primitive/typography/tracking/3xl` / `→ Primitive/typography/tracking/2xl` | LETTER_SPACING | 0 | Zachować |
| 6542:13045 | `typography/h4/family` | STRING | `→ Primitive/typography/family/primary` / `→ Primitive/typography/family/primary` | FONT_FAMILY | 0 | Zachować |
| 6542:13046 | `typography/h4/line-height` | FLOAT | `→ Primitive/typography/line-height/2xl` / `→ Primitive/typography/line-height/xl` | LINE_HEIGHT | 0 | Zachować |
| 4378:5607 | `typography/h4/size` | FLOAT | `→ Primitive/typography/size/2xl` / `→ Primitive/typography/size/xl` | FONT_SIZE | 0 | Zachować |
| 6542:13048 | `typography/h4/tracking` | FLOAT | `→ Primitive/typography/tracking/2xl` / `→ Primitive/typography/tracking/xl` | LETTER_SPACING | 0 | Zachować |
| 6542:13049 | `typography/subtitle/family` | STRING | `→ Primitive/typography/family/primary` / `→ Primitive/typography/family/primary` | FONT_FAMILY | 0 | Zachować |
| 6542:13051 | `typography/subtitle/line-height` | FLOAT | `→ Primitive/typography/line-height/xl` / `→ Primitive/typography/line-height/lg` | LINE_HEIGHT | 0 | Zachować |
| 6542:13050 | `typography/subtitle/size` | FLOAT | `→ Primitive/typography/size/xl` / `→ Primitive/typography/size/lg` | FONT_SIZE | 0 | Zachować |
| 6542:13053 | `typography/subtitle/tracking` | FLOAT | `→ Primitive/typography/tracking/normal` / `→ Primitive/typography/tracking/normal` | LETTER_SPACING | 0 | Zachować |
| 6617:13069 | `typography/weight/bold` | FLOAT | `→ Primitive/typography/weight/bold` / `→ Primitive/typography/weight/bold` | FONT_WEIGHT | 0 | Zachować |
| 6617:13067 | `typography/weight/medium` | FLOAT | `→ Primitive/typography/weight/medium` / `→ Primitive/typography/weight/medium` | FONT_WEIGHT | 0 | Zachować |
| 6617:13066 | `typography/weight/regular` | FLOAT | `→ Primitive/typography/weight/regular` / `→ Primitive/typography/weight/regular` | FONT_WEIGHT | 0 | Zachować |
| 6617:13068 | `typography/weight/semibold` | FLOAT | `→ Primitive/typography/weight/semibold` / `→ Primitive/typography/weight/semibold` | FONT_WEIGHT | 0 | Zachować |

### Prototype

| ID (VariableID) | Nazwa | Typ | Wartość | Scopes | Ref. | Zalecenie |
|---|---|---|---|---|---:|---|
| 7562:19395 | `Lista dofinansowania/kfs` | BOOLEAN | `false` | ALL_SCOPES | 0 | Porównać z paths/*/active, przenieść nazewnictwo pod paths po ustaleniu roli |
| 7562:19393 | `Lista dofinansowania/name` | BOOLEAN | `false` | ALL_SCOPES | 0 | Porównać z paths/*/active, przenieść nazewnictwo pod paths po ustaleniu roli |
| 7562:19394 | `Lista dofinansowania/pracodawca` | BOOLEAN | `false` | ALL_SCOPES | 0 | Porównać z paths/*/active, przenieść nazewnictwo pod paths po ustaleniu roli |
| 7562:19397 | `Lista dofinansowania/prowadzacy dzialanosc` | BOOLEAN | `false` | ALL_SCOPES | 0 | Porównać z paths/*/active, przenieść nazewnictwo pod paths po ustaleniu roli |
| 7562:19396 | `Lista dofinansowania/przyczka` | BOOLEAN | `false` | ALL_SCOPES | 0 | Porównać z paths/*/active, przenieść nazewnictwo pod paths po ustaleniu roli |
| 7562:19398 | `Lista dofinansowania/urzad-pracy` | BOOLEAN | `true` | ALL_SCOPES | 0 | Porównać z paths/*/active, przenieść nazewnictwo pod paths po ustaleniu roli |
| 7648:36555 | `Rekrutacja/krotkie/krotkie` | BOOLEAN | `true` | ALL_SCOPES | 0 | Porównać z paths/*/active, przenieść nazewnictwo pod paths po ustaleniu roli |
| 7648:36554 | `Rekrutacja/krotkie/roczne` | BOOLEAN | `false` | ALL_SCOPES | 0 | Porównać z paths/*/active, przenieść nazewnictwo pod paths po ustaleniu roli |
| 7562:19400 | `Rekrutacja/roczne/krotkie` | BOOLEAN | `false` | ALL_SCOPES | 0 | Porównać z paths/*/active, przenieść nazewnictwo pod paths po ustaleniu roli |
| 7562:19399 | `Rekrutacja/roczne/roczne` | BOOLEAN | `true` | ALL_SCOPES | 0 | Porównać z paths/*/active, przenieść nazewnictwo pod paths po ustaleniu roli |
| 7868:20565 | `forms/business/company/state` | STRING | `"default"` | — | 0 | Zachować |
| 7868:20564 | `forms/business/company/value` | STRING | `"np. Przykładowa sp. z o.o."` | TEXT_CONTENT | 0 | Zachować |
| 7868:20571 | `forms/business/consent/checked` | STRING | `"false"` | — | 0 | Zachować typ do weryfikacji kontraktu |
| 7868:20573 | `forms/business/consent/show-error` | BOOLEAN | `false` | ALL_SCOPES | 0 | Zachować |
| 7868:20572 | `forms/business/consent/state` | STRING | `"default"` | — | 0 | Zachować |
| 7868:20568 | `forms/business/email/show-error` | BOOLEAN | `false` | ALL_SCOPES | 0 | Zachować |
| 7868:20567 | `forms/business/email/state` | STRING | `"default"` | — | 0 | Zachować |
| 7868:20566 | `forms/business/email/value` | STRING | `"np. anna@firma.pl"` | TEXT_CONTENT | 0 | Zachować |
| 7868:20575 | `forms/business/fail-next-send` | BOOLEAN | `false` | ALL_SCOPES | 0 | Zachować |
| 7868:20561 | `forms/business/needs/show-error` | BOOLEAN | `false` | ALL_SCOPES | 0 | Zachować |
| 7868:20560 | `forms/business/needs/state` | STRING | `"default"` | — | 0 | Zachować |
| 7868:20559 | `forms/business/needs/value` | STRING | `"np. skład katalogów w InDesignie albo grafiki do kampanii"` | TEXT_CONTENT | 0 | Zachować |
| 7868:20563 | `forms/business/participants/state` | STRING | `"default"` | — | 0 | Zachować |
| 7868:20562 | `forms/business/participants/value` | STRING | `"np. 8"` | TEXT_CONTENT | 0 | Zachować |
| 7868:20570 | `forms/business/phone/state` | STRING | `"default"` | — | 0 | Zachować |
| 7868:20569 | `forms/business/phone/value` | STRING | `"np. 600 100 200"` | TEXT_CONTENT | 0 | Zachować |
| 7868:20574 | `forms/business/summary` | STRING | `"Uzupełnij lub popraw: "` | TEXT_CONTENT | 0 | Zachować |
| 7868:20558 | `forms/business/topic/show-error` | BOOLEAN | `false` | ALL_SCOPES | 0 | Zachować |
| 7868:20557 | `forms/business/topic/state` | STRING | `"default"` | — | 0 | Zachować |
| 7868:20556 | `forms/business/topic/value` | STRING | `"Wybierz temat"` | TEXT_CONTENT | 0 | Zachować |
| 7868:20522 | `forms/course-annual/company/state` | STRING | `"default"` | — | 0 | Zachować |
| 7868:20521 | `forms/course-annual/company/value` | STRING | `"np. Przykładowa sp. z o.o."` | TEXT_CONTENT | 0 | Zachować |
| 7868:20531 | `forms/course-annual/consent/checked` | STRING | `"false"` | — | 0 | Zachować typ do weryfikacji kontraktu |
| 7868:20533 | `forms/course-annual/consent/show-error` | BOOLEAN | `false` | ALL_SCOPES | 0 | Zachować |
| 7868:20532 | `forms/course-annual/consent/state` | STRING | `"default"` | — | 0 | Zachować |
| 7868:20525 | `forms/course-annual/email/show-error` | BOOLEAN | `false` | ALL_SCOPES | 0 | Zachować |
| 7868:20524 | `forms/course-annual/email/state` | STRING | `"default"` | — | 0 | Zachować |
| 7868:20523 | `forms/course-annual/email/value` | STRING | `"np. anna@przyklad.pl"` | TEXT_CONTENT | 0 | Zachować |
| 7868:20535 | `forms/course-annual/fail-next-send` | BOOLEAN | `false` | ALL_SCOPES | 0 | Zachować |
| 7868:20530 | `forms/course-annual/message/state` | STRING | `"default"` | — | 0 | Zachować |
| 7868:20529 | `forms/course-annual/message/value` | STRING | `"np. Czy mogę płacić w ratach?"` | TEXT_CONTENT | 0 | Zachować |
| 7868:20520 | `forms/course-annual/name/show-error` | BOOLEAN | `false` | ALL_SCOPES | 0 | Zachować |
| 7868:20519 | `forms/course-annual/name/state` | STRING | `"default"` | — | 0 | Zachować |
| 7868:20518 | `forms/course-annual/name/value` | STRING | `"np. Anna Nowak"` | TEXT_CONTENT | 0 | Zachować |
| 7868:20528 | `forms/course-annual/phone/show-error` | BOOLEAN | `false` | ALL_SCOPES | 0 | Zachować |
| 7868:20527 | `forms/course-annual/phone/state` | STRING | `"default"` | — | 0 | Zachować |
| 7868:20526 | `forms/course-annual/phone/value` | STRING | `"np. 600 100 200"` | TEXT_CONTENT | 0 | Zachować |
| 7868:20534 | `forms/course-annual/summary` | STRING | `"Uzupełnij lub popraw: "` | TEXT_CONTENT | 0 | Zachować |
| 7868:20543 | `forms/course-short/company/state` | STRING | `"default"` | — | 0 | Zachować |
| 7868:20542 | `forms/course-short/company/value` | STRING | `"np. Przykładowa sp. z o.o."` | TEXT_CONTENT | 0 | Zachować |
| 7868:20551 | `forms/course-short/consent/checked` | STRING | `"false"` | — | 0 | Zachować typ do weryfikacji kontraktu |
| 7868:20553 | `forms/course-short/consent/show-error` | BOOLEAN | `false` | ALL_SCOPES | 0 | Zachować |
| 7868:20552 | `forms/course-short/consent/state` | STRING | `"default"` | — | 0 | Zachować |
| 7868:20538 | `forms/course-short/date/show-error` | BOOLEAN | `false` | ALL_SCOPES | 0 | Zachować |
| 7868:20537 | `forms/course-short/date/state` | STRING | `"default"` | — | 0 | Zachować |
| 7868:20536 | `forms/course-short/date/value` | STRING | `"18, 19 i 25.07.2026 · online"` | TEXT_CONTENT | 0 | Zachować |
| 7868:20546 | `forms/course-short/email/show-error` | BOOLEAN | `false` | ALL_SCOPES | 0 | Zachować |
| 7868:20545 | `forms/course-short/email/state` | STRING | `"default"` | — | 0 | Zachować |
| 7868:20544 | `forms/course-short/email/value` | STRING | `"np. anna@przyklad.pl"` | TEXT_CONTENT | 0 | Zachować |
| 7868:20555 | `forms/course-short/fail-next-send` | BOOLEAN | `false` | ALL_SCOPES | 0 | Zachować |
| 7868:20550 | `forms/course-short/message/state` | STRING | `"default"` | — | 0 | Zachować |
| 7868:20549 | `forms/course-short/message/value` | STRING | `"np. Proszę o fakturę na firmę."` | TEXT_CONTENT | 0 | Zachować |
| 7868:20541 | `forms/course-short/name/show-error` | BOOLEAN | `false` | ALL_SCOPES | 0 | Zachować |
| 7868:20540 | `forms/course-short/name/state` | STRING | `"default"` | — | 0 | Zachować |
| 7868:20539 | `forms/course-short/name/value` | STRING | `"np. Anna Nowak"` | TEXT_CONTENT | 0 | Zachować |
| 7868:20548 | `forms/course-short/phone/state` | STRING | `"default"` | — | 0 | Zachować |
| 7868:20547 | `forms/course-short/phone/value` | STRING | `"np. 600 100 200"` | TEXT_CONTENT | 0 | Zachować |
| 7868:20554 | `forms/course-short/summary` | STRING | `"Uzupełnij lub popraw: "` | TEXT_CONTENT | 0 | Zachować |
| 7868:20504 | `forms/general/company/state` | STRING | `"default"` | — | 0 | Zachować |
| 7868:20503 | `forms/general/company/value` | STRING | `"np. Przykładowa sp. z o.o."` | TEXT_CONTENT | 0 | Zachować |
| 7868:20513 | `forms/general/consent/checked` | STRING | `"false"` | — | 0 | Zachować typ do weryfikacji kontraktu |
| 7868:20515 | `forms/general/consent/show-error` | BOOLEAN | `false` | ALL_SCOPES | 0 | Zachować |
| 7868:20514 | `forms/general/consent/state` | STRING | `"default"` | — | 0 | Zachować |
| 7868:20507 | `forms/general/email/show-error` | BOOLEAN | `false` | ALL_SCOPES | 0 | Zachować |
| 7868:20506 | `forms/general/email/state` | STRING | `"default"` | — | 0 | Zachować |
| 7868:20505 | `forms/general/email/value` | STRING | `"np. anna@przyklad.pl"` | TEXT_CONTENT | 0 | Zachować |
| 7868:20517 | `forms/general/fail-next-send` | BOOLEAN | `false` | ALL_SCOPES | 0 | Zachować |
| 7868:20512 | `forms/general/message/show-error` | BOOLEAN | `false` | ALL_SCOPES | 0 | Zachować |
| 7868:20511 | `forms/general/message/state` | STRING | `"default"` | — | 0 | Zachować |
| 7868:20510 | `forms/general/message/value` | STRING | `"np. Który kurs wybrać na początek?"` | TEXT_CONTENT | 0 | Zachować |
| 7868:20502 | `forms/general/name/show-error` | BOOLEAN | `false` | ALL_SCOPES | 0 | Zachować |
| 7868:20501 | `forms/general/name/state` | STRING | `"default"` | — | 0 | Zachować |
| 7868:20500 | `forms/general/name/value` | STRING | `"np. Anna Nowak"` | TEXT_CONTENT | 0 | Zachować |
| 7868:20509 | `forms/general/phone/state` | STRING | `"default"` | — | 0 | Zachować |
| 7868:20508 | `forms/general/phone/value` | STRING | `"np. 600 100 200"` | TEXT_CONTENT | 0 | Zachować |
| 7868:20516 | `forms/general/summary` | STRING | `"Uzupełnij lub popraw: "` | TEXT_CONTENT | 0 | Zachować |
| 7591:185192 | `legacy/Kursy/DTP i druk/DTP i druk` | BOOLEAN | `true` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7591:185194 | `legacy/Kursy/DTP i druk/Grafika 3D` | BOOLEAN | `false` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7591:185193 | `legacy/Kursy/DTP i druk/Grafika i marketing` | BOOLEAN | `false` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7591:185191 | `legacy/Kursy/DTP i druk/Najbliższe` | BOOLEAN | `false` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7591:185195 | `legacy/Kursy/DTP i druk/Web design` | BOOLEAN | `false` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7591:185190 | `legacy/Kursy/DTP i druk/Wszystkie` | BOOLEAN | `false` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7591:185204 | `legacy/Kursy/Grafika 3d/DTP i druk` | BOOLEAN | `false` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7591:185206 | `legacy/Kursy/Grafika 3d/Grafika 3D` | BOOLEAN | `true` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7591:185205 | `legacy/Kursy/Grafika 3d/Grafika i marketing` | BOOLEAN | `false` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7591:185203 | `legacy/Kursy/Grafika 3d/Najbliższe` | BOOLEAN | `false` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7591:185207 | `legacy/Kursy/Grafika 3d/Web design` | BOOLEAN | `false` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7591:185202 | `legacy/Kursy/Grafika 3d/Wszystkie` | BOOLEAN | `false` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7591:185198 | `legacy/Kursy/Grafika i marketing/DTP i druk` | BOOLEAN | `false` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7591:185200 | `legacy/Kursy/Grafika i marketing/Grafika 3D` | BOOLEAN | `false` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7591:185199 | `legacy/Kursy/Grafika i marketing/Grafika i marketing` | BOOLEAN | `true` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7591:185197 | `legacy/Kursy/Grafika i marketing/Najbliższe` | BOOLEAN | `false` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7591:185201 | `legacy/Kursy/Grafika i marketing/Web design` | BOOLEAN | `false` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7591:185196 | `legacy/Kursy/Grafika i marketing/Wszystkie` | BOOLEAN | `false` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7591:185186 | `legacy/Kursy/Najbliższe/DTP i druk` | BOOLEAN | `false` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7591:185188 | `legacy/Kursy/Najbliższe/Grafika 3D` | BOOLEAN | `false` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7591:185187 | `legacy/Kursy/Najbliższe/Grafika i marketing` | BOOLEAN | `false` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7591:185185 | `legacy/Kursy/Najbliższe/Najbliższe` | BOOLEAN | `true` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7591:185189 | `legacy/Kursy/Najbliższe/Web design` | BOOLEAN | `false` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7591:185184 | `legacy/Kursy/Najbliższe/Wszystkie` | BOOLEAN | `false` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7591:185211 | `legacy/Kursy/Web design/DTP i druk` | BOOLEAN | `false` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7591:185213 | `legacy/Kursy/Web design/Grafika 3D` | BOOLEAN | `false` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7591:185212 | `legacy/Kursy/Web design/Grafika i marketing` | BOOLEAN | `false` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7591:185210 | `legacy/Kursy/Web design/Najbliższe` | BOOLEAN | `false` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7591:185214 | `legacy/Kursy/Web design/Web design` | BOOLEAN | `true` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7591:185209 | `legacy/Kursy/Web design/Wszystkie` | BOOLEAN | `false` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7562:19361 | `legacy/Kursy/Wszystkie/DTP i druk` | BOOLEAN | `true` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7562:19363 | `legacy/Kursy/Wszystkie/Grafika 3D` | BOOLEAN | `true` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7562:19362 | `legacy/Kursy/Wszystkie/Grafika i marketing` | BOOLEAN | `true` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7562:19360 | `legacy/Kursy/Wszystkie/Najbliższe` | BOOLEAN | `true` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7562:19364 | `legacy/Kursy/Wszystkie/Web design` | BOOLEAN | `true` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7562:19359 | `legacy/Kursy/Wszystkie/Wszystkie` | BOOLEAN | `true` | ALL_SCOPES | 0 | Potencjalne wycofanie po kontroli użycia |
| 7562:19387 | `lists/courses/filter` | STRING | `"All"` | TEXT_CONTENT | 0 | Zachować |
| 7562:19388 | `lists/courses/visible-count` | FLOAT | `6` | — | 0 | Zachować |
| 7562:19391 | `lists/gallery/filter` | STRING | `"All"` | TEXT_CONTENT | 0 | Zachować |
| 7717:21243 | `lists/gallery/lightbox/index` | FLOAT | `1` | — | 0 | Zachować |
| 7722:19336 | `lists/gallery/lightbox/viewport` | STRING | `"Desktop"` | — | 0 | Zachować |
| 7562:19392 | `lists/gallery/visible-count` | FLOAT | `6` | — | 0 | Zachować |
| 7562:19389 | `lists/teachers/filter` | STRING | `"All"` | TEXT_CONTENT | 0 | Zachować |
| 7562:19390 | `lists/teachers/visible-count` | FLOAT | `6` | — | 0 | Zachować |
| 7662:21384 | `paths/enrollment/active` | STRING | `"roczne"` | TEXT_CONTENT | 0 | Zachować |
| 7662:21385 | `paths/funding/active` | STRING | `"urzad-pracy"` | TEXT_CONTENT | 0 | Zachować |
| 7677:20847 | `pricing/annual/full-note` | STRING | `"Płatność jednorazowa za cały kurs"` | TEXT_CONTENT | 0 | Zachować |
| 7677:20844 | `pricing/annual/installment` | STRING | `"739 zł / miesiąc"` | TEXT_CONTENT | 0 | Zachować |
| 7677:20846 | `pricing/annual/installments-note` | STRING | `"11 rat 0% · razem 8 129 zł"` | TEXT_CONTENT | 0 | Zachować |
| 7677:20843 | `pricing/annual/payment` | STRING | `"raty"` | TEXT_CONTENT | 0 | Zachować |
| 7677:20845 | `pricing/annual/total` | STRING | `"8 129 zł"` | TEXT_CONTENT | 0 | Zachować |
| 7677:20849 | `pricing/short/payment-note` | STRING | `"Cała kwota przed rozpoczęciem kursu"` | TEXT_CONTENT | 0 | Zachować |
| 7677:20848 | `pricing/short/total` | STRING | `"880 zł brutto"` | TEXT_CONTENT | 0 | Zachować |
