# Sekcje do zamiany na komponenty (desktop)

Type: living
Status: draft

Plik `KEeYXa2v9EHcMh95C4xxpc`, odczyt 2.12.2026, 11 ekranów z `Desktop / 1440 px`. Metoda: impeccable `extract` (komponent tylko dla wzorca użytego co najmniej 3 razy w tym samym celu) i site-architecture (strony-wzory mnożą się na wiele podstron). E1 wykonane 2.12 po decyzjach właściciela: 1 = wariant A (Card), 2 = tak, 3 = mapa jako komponent (rozdz. 5).

## 1. Stan

Na 11 ekranach jest 18 sekcji zrobionych jako luźne ramki; pozostałe sekcje są instancjami. 14 z 18 ma ten sam układ: blok nagłówka (badge, tytuł, opis) i siatka kart, czasem z przyciskiem pod spodem.

| Ekran | Ramka | Karty | Kolumny |
|---|---|---|---|
| Strona główna | Annual courses | 4 × Card / Course | 2 |
| Strona główna | Short courses | 2 × Card / Course | 2 |
| Rekrutacja | Annual courses | 4 × Card / Course | 2 |
| O nas | Annual courses | 4 × Card / Course | 4 |
| Dla firm | Training topics | 6 × Card / Course | 3 |
| Kurs roczny — wzór | Audience | 4 × Card (Grey) | 4 |
| Kurs krótki — wzór | Audience | 4 × Card (Grey) | 4 |
| Kurs roczny — wzór | Enrollment steps | 4 × Card (Grey) | 4 |
| Dla firm | Cooperation steps | 3 × Card (Grey) | 3 |
| Rekrutacja | Enrollment steps | 4 × Card / Step (biblioteka zewnętrzna) | 4 |
| Dofinansowanie | Funding steps | 4 × Card / Step (biblioteka zewnętrzna) | 4 |
| O nas | Teaching approach | 3 × Card / Feature | 3 |
| O nas | Teachers | 3 × karta nauczyciela (`Card/Default`) + przycisk | 3 |
| O nas | Gallery | 3 × `Card/gallery` + przycisk, nagłówek do lewej, odstęp 24 | 3 |

Pozostałe 4: Awards (O nas), Miejsce nauki (Kontakt; ukryta kopia na O nas), Hero (Kadra), School details (Kontakt).

Dlaczego to pilne: Kurs roczny i Kurs krótki to wzory. Z mapy strony powstaną z nich 4 strony kierunków i kilkanaście kursów krótkich. Każda luźna ramka na wzorze zostanie skopiowana na każdą z tych stron, a zmiana w systemie do nich nie dotrze.

## 2. Propozycja

| # | Pr. | Co | Zastępuje | Użycia |
|---|---|---|---|---|
| E1 | P1 | Nowy `Section / Cards` (desktop) na stronie Cards, odpowiednik istniejącego `Section / Cards / Mobile` | 14 ramek z tabeli wyżej | 14 |
| E2 | P2 | Instancja `Section / Media split` (media=right, content=list); mapa jako komponent `media/…`, żeby dało się ją wybrać we właściwości `image` | Miejsce nauki | 2 |
| E3 | P2 | Instancja `Section / Media split` (media=left); lista numerowana wymaga nowej wartości `content`, jeśli `list` jej nie pokaże | Awards | 1, ale ten sam wzór co E2 |
| E4 | P3 | Sprawdzić `Section / Hero` Type=Course z kartami Card / Highlight; jeśli nie pasuje, ramka zostaje | Hero (Kadra) | 1 |
| — | — | Zostaje ramką: jedno użycie, inny cel | School details (Kontakt) | 1 |
| — | — | Poza zakresem (decyzja: bez bloga) | Article list, Article body | — |

### E1: API `Section / Cards`

| Właściwość | Wartości |
|---|---|
| `type` (wariant) | `courses` (Card / Course), `highlights` (Card Grey: dla kogo, kroki współpracy), `steps` (kroki zapisu i dofinansowania), `features` (Card / Feature), `teachers`, `gallery` |
| `columns` (wariant) | courses: 2, 3, 4; highlights: 3, 4; steps: 4; features, teachers, gallery: 3 (razem 10 wariantów) |
| `show-badge`, `show-description`, `show-button` | boolean |
| `show-card-N` | ukrywanie kart ponad liczbę bazową (np. 2 z 4) |

- Padding sekcji w komponencie: `padding/section/y` 96. Wartości zależne od sąsiada (48, 160) zostają nadpisaniem na ekranie, jak w decyzji z 30.11 (14.17).
- Blok nagłówka zostaje częścią sekcji, bez osobnego komponentu (zasada: sekcje płaskie, zagnieżdżamy tylko małe elementy).
- Karty zostają instancjami istniejących komponentów; ich właściwości i teksty to nadpisania.

## 3. Do decyzji

1. Kroki: Kurs roczny używa `Card` (Grey), a Rekrutacja i Dofinansowanie `Card / Step` z biblioteki zewnętrznej. Propozycja: jedna karta kroków, lokalna. A) `Card` Grey wszędzie; B) lokalna kopia `Card / Step`.
2. Galeria na O nas ma nagłówek do lewej i odstęp kart 24, reszta: środek i 32. Propozycja: środek i 32 (zmiana widoczna na jednym ekranie).
3. Mapa na Kontakcie: zrobić z niej komponent `media/map-…`, żeby E2 było instancją.

## 4. Migracja (po akceptacji)

1. Zrzuty 11 ekranów i zapis akcji prototypu w tych 14 ramkach (103 akcje, w tym 42 przejścia do stron).
2. E1: komponent z kopii ramki Audience (Kurs roczny), kolejne warianty z kopii pozostałych ramek; zmienne i style bez zmian.
3. Na każdym ekranie: instancja w miejscu ramki, przeniesione teksty, warianty kart i akcje; stara ramka ukryta z dopiskiem „(stara)”, bez usuwania. Usunięcie dopiero z zatwierdzoną listą.
4. Kontrola: zrzut każdego ekranu przed i po (różnice tylko w punktach z rozdz. 3), liczba akcji i ich cele bez zmian, źródła instancji.
5. Dokumentacja: `design-system.md`, `decisions.md`, `figma-links.md`.

## 5. Wykonane 2.12

**Decyzje:** kroki na `Card` (lokalna karta zamiast `Card / Step` z biblioteki zewnętrznej); galeria wyrównana do reszty; mapa `Mapa` → `media/map-krakow-kosynierow` w sekcji Media na Brand & media.

**Komponent:** `Section / Cards` (`8467:4529`) na stronie Cards, 8 wariantów (`cards` = basic, course, feature, teacher, gallery × `columns` = 2, 3, 4), właściwości `heading`, `description`, `show-badge`, `show-description`, `show-button`; Badge i Button wystawione (exposed). Grupa tytułu: maks. szerokość ze zmiennej `component/section-header/heading-max-width` (842).

**Ekrany:** 14 ramek zastąpionych instancjami w tym samym miejscu; oryginały ukryte z dopiskiem „(stara)”, nic nie usunięte.

| Sekcja | Wynik porównania pikseli (oryginał ↔ instancja) |
|---|---|
| Strona główna: Annual courses, Short courses; Kurs roczny: Audience; Kurs krótki: Audience; Rekrutacja: Annual courses; Dla firm: Cooperation steps; O nas: Annual courses, Teaching approach, Gallery | identyczne (0 różnych pikseli) |
| Rekrutacja: Enrollment steps; Dofinansowanie: Funding steps | zmiana zamierzona (decyzja 1): `Card` z numerem zamiast `Card / Step`; wysokość 570 → 568 i 618 → 568 |
| O nas: Teachers | tytuł w jednym wierszu (zasada 842 px z 25.11); sekcja 810 → 762 |
| Kurs roczny: Enrollment steps | opis łamie się przy 624 px zamiast 566 (szerokości opisu nie da się nadpisać w instancji; zasada 624 px z 25.11) |
| Dla firm: Training topics | jednowierszowy opis w karcie „Wizualizacje 3D” 12 px wyżej (stała wysokość tekstu nie daje się nadpisać w instancji) |

**Prototyp:** w każdej sekcji te same akcje co w oryginale (także na ukrytych przyciskach), z wyjątkiem 4 akcji prowadzących do usuniętego wariantu `lista nauczycieli` (`5385:20420`), których Figma nie pozwala skopiować. Widoczne części 11 ekranów: 768 akcji z celem, 4 bez celu (wcześniej 8).

**E2:** zrobione przez właściciela jako nowy komponent `Section / Media split — Miejsce nauki` (`8460:70798`), przeniesiony na stronę Media split. Nie używa `media/map-krakow-kosynierow` (0 instancji mapy).

**Dokończone 2.12 (po „wykonaj”):**

- **E3 Awards (O nas):** lista ma znaczniki check, nie numery, więc wystarczył istniejący wariant `Section / Media split` media=left, content=list, viewport=desktop. Instancja `8503:5` w miejscu ramki; oryginał `7410:78521` ukryty jako „(stara)”. Zdjęcie to nowy komponent `media/awards-orly-edukacji` (`8503:4`, kopia ramki zdjęcia, Brand & media › Media), wybrany we właściwości `image`. Porównanie pikseli: zdjęcie identyczne. Blok tekstu 16 px niżej, bo zniknął pusty wiersz listy (wyśrodkowanie jak w komponencie), a znaczniki to ikona z `List / Item` (jak w innych listach). Po decyzji właściciela („2 tak”) wcięcie tekstu wyrównane do komponentu (32 px od zdjęcia, jak w innych Media split). Awards mobile (`8250:20060`) zostaje w planie z rozdz. 6: nowy wariant nie jest potrzebny na żadnej szerokości.
- **E4 hero Kadry:** zrobione przez właściciela (rozdz. 6, „Wykonano — Kadra”).
- **Ramki „(stara)” z E1:** 12 usuniętych (2 ze Strony głównej usunął wcześniej właściciel). Przed usunięciem 6 kotwic przewijania (Kurs roczny ×3, Kurs krótki ×2, Rekrutacja ×1) wciąż wskazywało ukryte ramki; przepięte na nowe instancje. Kotwica „Dla kogo” na Kursie rocznym wskazywała blok tytułu w środku sekcji; podwarstwa instancji nie może być celem, więc teraz wskazuje całą sekcję (przewija 160 px wyżej).
- **Mapa:** w `Section / Media split — Miejsce nauki` prostokąt z mapą zastąpiony instancją `media/map-krakow-kosynierow` (ten sam obraz); Kontakt desktop: 0 różnych pikseli.
- **Kontrola:** strona Desktop, widoczne części: 840 akcji z celem, 0 bez celu, 0 wskazujących ukryte ramki. Ukryte kopie: Awards (ta praca) i Hero Kadry (właściciel).

**Zostało:** ukryta kopia „Miejsce nauki” na O nas (`7442:116383`) i dwie ramki „(stara)” wyżej; właściciel usuwa je sam. Reszta w planie mobile/desktop (rozdz. 6).

## 6. Wspólne sekcje mobile i desktop — plan migracji

Odczyt Figmy 2.12.2026. Porównano bezpośrednie, widoczne dzieci 11 ekranów w grupie Mobile / 390 px (`8250:10454`) i 11 odpowiadających im ekranów Desktop / 1440 px (`6530:77736`). Dla instancji sprawdzono ID komponentu głównego lub jego zestawu. Poza tabelą są archiwalne makiety 360, blog, trzy nakładki menu i dwie listy wyboru formularza. Z tych nakładek nadal korzysta prototyp.

### Ramki do podmiany na instancje

Na mobile jest 79 widocznych instancji najwyższego poziomu (w tym nagłówki i paski CTA), 21 ramek sekcji i 23 ramki kotwic. Kotwice są celami przewijania i zostają na ekranach. Obecność instancji wewnątrz sekcji nie wystarcza: np. katalog ma luźną ramkę z instancją listy w środku.

| Ekran mobile | Liczba | Sekcje i ID ramek do podmiany |
|---|---:|---|
| Dla firm | 3 | Training topics (`8250:17299`), Cooperation steps (`8250:17315`), Funding overview (`8267:22662`) |
| O nas | 6 | Teaching approach (`8250:20048`), Awards (`8250:20060`), Teachers (`8250:20086`), Gallery (`8250:20114`), Funding overview — Dokumenty (`8267:22776`), Annual courses (`8250:20141`) |
| Kontakt | 3 | Hero (`8267:22833`), Media split — Miejsce nauki (`8250:20855`), School details (`8250:20872`) |
| Galeria | 0 | Wszystkie widoczne sekcje są instancjami. |
| Kadra | 2 | Hero (`8250:22356`), List / Teachers (`8267:23190`) |
| Kurs roczny — wzór | 3 | Audience (`8250:12141`), Media split (`8265:26383`), Enrollment steps (`8250:12159`) |
| Lista kursow | 1 | List / Courses (`8308:144356`) |
| Kurs krótki — wzór | 1 | Audience (`8250:16060`) |
| Rekrutacja | 1 | Annual courses (`8250:18098`) |
| Dofinansowanie | 0 | Wszystkie widoczne sekcje są instancjami. |
| Strona główna | 1 | Funding overview (`8273:21072`) |

### Docelowe rodziny i kolejność prac

Komponenty główne umieścić na istniejących stronach biblioteki według funkcji. Na ekranach pozostawić instancje z treścią danej strony. Użyć istniejących trybów zmiennych dla odstępów i typografii. Gdy układ lub interakcja zmienia się między szerokościami, dodać do rodziny właściwość wariantu `viewport=mobile|desktop`. Zmiana szerokości ramki w Figmie sama nie przełącza wariantu. W obu wariantach utrzymać zgodne nazwy warstw i właściwości, żeby zachować nadpisania.

| Etap | Rodzina | Co połączyć i jak wykorzystać ramki z tabeli |
|---|---|---|
| 1 | Cards | Połączyć `Section / Cards / Mobile` i `Steps / Mobile` z desktopowym Cards (`8467:4529`). Dwie sekcje Home już są instancjami mobile. Podmienić 10 ramek: Training topics, Cooperation steps, Teaching approach, Teachers, Gallery, Annual courses ×2, Audience ×2 i Enrollment steps. Zachować rodzaje kart, liczbę pozycji, kolejność i przycisk. Galeria kart na O nas i pełna lista galerii to dwa osobne zastosowania. |
| 1 | Funding overview | Trzem ramkom na Home, Dla firm i O nas przypisać mobilny układ istniejącej rodziny. „Dokumenty” na O nas ma własną treść i odsyłacze. |
| 2 | Social proof, Reviews, Text + accordion, Pricing | Każdą parę desktop/mobile zebrać w osobną rodzinę. W Pricing zachować rozróżnienie kurs roczny/krótki i stany płatności, w Reviews przewijanie, w FAQ stan otwartego pytania. Mobilne Enrollment paths i Funding paths korzystają teraz z Text + accordion; przypisać je do odpowiednich rodzin ścieżek z desktopu, zachowując mobilny akordeon. |
| 2 | Media split | School intro i Career paths połączyć z Media split zgodnie z ich odpowiednikami na desktopie. Luźną sekcję na kursie rocznym („Czego nauczysz się na kursie?”) zbudować ze zdjęcia, tekstu i małych kart narzędzi. Obecnie zawiera całą sekcję Cards. Osobno scalić parę Instructor i podłączyć mobilne „Miejsce nauki” do istniejącego komponentu z mapą. Awards wymaga wariantu z listą numerowaną na obu szerokościach. |
| 2 | List / Courses, List / Teachers | Nadać dwóm ramkom mobilnym źródła w odpowiednich rodzinach desktopowych. Zachować filtr i paginację katalogu oraz nagłówek i kolejność kadry. List / Gallery na ekranie Galeria ma już wspólne źródło. |
| 3 | Hero | Połączyć desktopowy zestaw `6440:44882`, mobilny zestaw `7047:21659` i pojedynczy mobilny komponent o identycznej nazwie jak desktop (`8460:73801`). Na Kontakcie wykorzystać układ Contact split z formularzem pod treścią. Hero Kadry na obu szerokościach jest ramką: dopasować wariant z kartami, a jeśli struktura tego wymaga, dodać typ dla Kadry. |
| 3 | School details | Dane szkoły na Kontakcie są ramką na obu szerokościach. Utworzyć płaską sekcję School details, użyć jej dwukrotnie, zachować kolejność danych i klikalne odsyłacze. Rozszerza to wcześniejszą rekomendację pozostawienia ramki na desktopie. |
| 4 | Nawigacja i CTA | Nagłówki desktop i mobile mają odrębne źródła. Scalić w rodzinę Header po sprawdzeniu przejść do trzech mobilnych nakładek korzystających z `oldHeader / mobile`. Mobilny Business banner włączyć do istniejącej rodziny CTA final. Sticky CTA mobile i desktopową Anchor nav zachować osobno: jedna służy zapisowi, druga przejściom między sekcjami. |

**Korekta Contact, 2.12.** Pierwotnie siedem mobilnych instancji dziedziczyło tryb Desktop i boczne odstępy 80 px. Rodzina ma teraz cztery warianty (Course/Business × desktop/mobile). Na wszystkich siedmiu ekranach 390 px potwierdzono po 20 px z boków, po 48 px w pionie i szerokość formularza 350 px. Widoczne teksty i reakcje porównano ze stanem sprzed zmiany. Na siedmiu ekranach desktop boczne odstępy wynoszą 80 px.

**Już wspólne.** Contact (`6440:44149`), Footer (`7058:12616`), CTA final poza Business banner (`4325:3347`) oraz List / Gallery (`7620:19449`). Potwierdzeniem jest to samo ID źródła na obu ekranach. Widoczna nazwa instancji może nadal zawierać „Mobile”.

**Zmiana względem ustaleń.** Decyzja z 23.11 przewiduje oddzielne komponenty mobilne. Obecny cel odwraca tę zasadę. Przy przyjęciu planu zaktualizować wpis w rejestrze decyzji i regułę nazewnictwa. Wartości z 2.12 to 20 px marginesu mobile i 80 px desktop. W rodzinach użyć `padding/section/x`.

### Odbiór po wdrożeniu

1. Zacząć od Audience na obu wzorach kursów. Zapisać zrzuty, nadpisania tekstu, widoczność kart oraz typ, wyzwalacz i cel akcji. Przełączyć wariant w kopii testowej i sprawdzić, czy nadpisania przetrwały.
2. Migrować po rodzinie. Na aktywnych ekranach wstawiać instancję w tej samej kolejności, z tym samym pozycjonowaniem. Oryginały zachować poza aktywnym układem. Przepiąć także przychodzące odnośniki do wymienianych warstw.
3. Na 11 ekranach 390 px ponownie policzyć widoczne ramki sekcji: oczekiwane **0 zamiast 21**. Oddzielnie zweryfikować 23 kotwice i docelowe ID źródeł na 11 parach ekranów. Na desktopie do podmiany pozostają Awards, Hero Kadry i School details.
4. Porównać ekrany 390 i 1440 px przed i po: kolejność, zawijanie treści, marginesy, mapę, wysokość nagłówka i miejsce pod nim. Przejść w prototypie z Home przez katalog do zapisu, przetestować filtr, cennik, formularz, menu i kotwice. Zapisać różnice i ich przyczyny.

Weryfikacja obecnego audytu objęła typy węzłów, źródła instancji oraz podgląd mobilnego katalogu i sekcji narzędzi kursu rocznego. Powyższe kryteria odbioru dotyczą przyszłej migracji.

**Wykonano — Cards, etap 1, 2.12.** W `Section / Cards` (`8467:4529`) dodano 5 wariantów `columns=1, viewport=mobile`: basic (`8509:1407`), course (`8509:1533`, 6 kart), feature (`8509:1934`), teacher (`8509:2053`), gallery (`8509:2165`). Każdy to kopia wariantu desktop: te same nazwy warstw i właściwości (`heading`, `description`, `show-badge`, `show-description`, `show-button`), układ mobile wzięty z ekranów 390 (karty w kolumnie co 16, nagłówek → karty 32, karty → przycisk 32, przycisk na pełną szerokość), tryb zmiennych Semantic = Mobile. Trzy stare warianty Mobile 360 o innej budowie przeniesiono z zestawu do sekcji `Inbox / To review` na stronie Cards (`8509:1406`), bez usuwania: `course` (wcześniej Strona główna), `feature` (bez użyć) i `basic` z kartami Card / Highlight (nazwa „highlight”; nadal używa go sekcja narzędzi na Kursie rocznym, do przebudowy w etapie 2 Media split). `short course` i `steps` zostały w zestawie.

Podmieniono 10 ramek z tabeli i mobilną sekcję Annual courses na Stronie głównej (dotąd instancja starego wariantu). Oryginały są ukryte jako „(stara)”. Porównanie pikseli 390 px: identyczne Training topics, Cooperation steps, Teaching approach, oba Audience, Annual courses na O nas i Rekrutacji oraz sekcja narzędzi na Kursie rocznym (stary wariant poza zestawem). Zmiany zasadowe: Teachers i Gallery na O nas są o 16 px niższe (nagłówek → karty 32 zamiast 48, wzór z 25.11). Kroki zapisu na Kursie rocznym i Annual courses na Stronie głównej mają wyśrodkowany nagłówek zamiast wyrównanego do lewej, jak pozostałe sekcje mobile i desktop. Akcje prototypu w każdej sekcji są takie jak w oryginale. Linki z zewnątrz do podmienianych ramek: 0. Na stronie Mobile 769 akcji z celem, 0 bez celu. Na 11 ekranach 390 px zostało 9 luźnych ramek sekcji: Funding overview ×3, Awards, Hero, Miejsce nauki i School details na Kontakcie, Media split na Kursie rocznym, List / Courses.

Do decyzji przy kolejnych etapach: mobilne kroki zapisu i dofinansowania (Rekrutacja, Dofinansowanie) nadal używają wariantu `steps` z `Card / Step` z biblioteki zewnętrznej, a na desktopie od 2.12 jest lokalna `Card` z numerem (decyzja 1).

**Wykonano — sekcje oznaczone przez właściciela, 2.12.** Ramki z dopiskiem „stwórz komponent” / „create component” i desktopowe School details zamieniono na instancje rodzin z wariantami viewport. Oryginały są ukryte jako „(stara)”. Porównanie pikseli: wszystkie sekcje identyczne (0 różnych pikseli).

| Sekcja | Rodzina i wariant |
|---|---|
| School details (Kontakt, desktop i mobile) | nowy zestaw `Section / School details` (`8526:97`) na stronie Contact, viewport=desktop/mobile |
| Miejsce nauki (Kontakt, mobile) | komponent właściciela połączony w zestaw `Section / Media split — Miejsce nauki` (`8526:1654`), viewport=desktop/mobile; mapa na mobile to też instancja `media/map-krakow-kosynierow` |
| Hero (Kontakt, mobile) | `Section / Hero`: nowy wariant Type=Contact split, viewport=mobile (`8527:35`) |
| List / Courses (Lista kursów, mobile) | `Section / List / Courses`: nowy wariant page=1, viewport=mobile (`8527:1018`); 5 nieużywanych stron Mobile 360 w `Inbox / To review` na stronie Lists |
| Funding overview (Strona główna, Dla firm, O nas — Dokumenty; mobile) | komponent właściciela jako `Section / Funding overview` viewport=mobile; nieużywany wariant Mobile 360 w `Inbox / To review` na stronie Funding; Show badge / Show description / Show button działają też na mobile |

Właściwości w nowych wariantach mobile powiązano po nazwach warstw. W Hero i List / Courses nazwy warstw mobile różnią się od desktopowych, więc teksty są tam nadpisaniami, a nie właściwościami (Hero: powiązane tylko `announcement`).

Na 11 ekranach 390 px została jedna luźna ramka: Awards (O nas). Sekcja narzędzi na Kursie rocznym jest instancją komponentu właściciela `Section / Media split` (`8522:86278`), który nie należy jeszcze do zestawu Media split. Oba przypadki czekają na decyzję: mobilne warianty media=left z content=list i content=cards już istnieją (Mobile 360) i są używane na Liście kursów i w Career paths.

**Wykonano — Media split mobile (wariant B), 2.12.** W `Section / Media split` (`7706:19937`) są nowe warianty `media=left, content=list, viewport=mobile` (`8531:3`) i `media=left, content=cards, viewport=mobile` (`8531:94`). Są kopiami wariantów desktop z tą samą budową i właściwościami, z układem mobile: zdjęcie na całą szerokość 4:3 (350×263), treść pod zdjęciem bez wcięcia, 6 pozycji widocznych domyślnie, przycisk na pełną szerokość. Stare warianty Mobile 360 z tymi wartościami są w `Inbox / To review` na stronie Media split (`8531:2`). Na nowe warianty przepięto Awards (O nas), Media split na Liście kursów, Career paths i sekcję narzędzi na Kursie rocznym (wcześniej komponent właściciela `8522:86278`). Oryginały są ukryte jako „(stara)”.

Zmiany widoczne, zgodnie z wariantem B: Lista kursów i Career paths mają nowy układ. Sekcja narzędzi ma zdjęcie na pełną szerokość zamiast 230 px. Awards ma tekst na pełnej szerokości (jak na desktopie po „2 tak”) i znaczniki z `List / Item`. Logo w `media/awards-orly-edukacji` jest w układzie automatycznym z marginesami: desktop bez zmian (0 różnych pikseli w części ze zdjęciem), a na mobile ma rozmiar z projektu 390 przez nadpisanie marginesów. Na ekranach desktop i mobile nie ma już luźnych ramek sekcji. W `Section / Media split` zostaje stary wariant mobile `media=right, content=list` (5 użyć), do przebudowy tą samą metodą.

### Kadra — interakcje do zachowania przy migracji

Sprawdzono reakcje prototypu w źródłowych ramkach Kadry 1440 i 390 px. Test kliknięć w odtwarzaczu pozostaje do wykonania.

| Element | Desktop 1440 | Mobile 390 | Wniosek do migracji |
|---|---|---|---|
| Hero | Profil dyrektorki i okruszek „Strona główna” prowadzący do Home desktop | Ten sam profil, bez widocznego okruszka | Dodać do rodziny Hero wariant profilu. Zachować treść i widoczność okruszków zależną od szerokości. |
| Lista kadry | Cztery zakładki dziedzin przełączają stan listy | „Wszystkie” otwiera mobilny wybór dziedziny | Wspólna sekcja List / Teachers z dwiema postaciami filtra. Przy odbiorze wybrać tę samą dziedzinę na obu ekranach i porównać osoby oraz powrót do „Wszystkie”. |
| Rozwinięcie listy | Przycisk zmienia stan na Filter=All, Cards=12 | Odpowiedni wariant mobilny także ma Filter=All, Cards=12 | Zachować tę zmianę stanu na obu szerokościach. |
| CTA końcowe | „Zobacz kursy” prowadzi do katalogu desktop, „Zadaj pytanie” do Kontaktu desktop | Te same etykiety prowadzą do mobilnego katalogu i Kontaktu | Zachować cele właściwe dla szerokości po podmianie instancji. |

**Wykonano — Kadra, 2.12.** Na ekranach 1440 i 390 px profil dyrektorki jest instancją rodziny Hero (warianty źródłowe `8489:1633` i `8489:2115`). Obie listy należą do rodziny List / Teachers z wariantami viewport. Dwie ramki mobilne i jedną desktopową zastąpiono instancjami, oryginały ukryto. Na obu ekranach wszystkie widoczne sekcje są teraz instancjami.

Po podmianie porównano widoczne warstwy trzech sekcji, ich geometrię, teksty i reakcje. Następnie w mobilnej liście poprawiono wybór dziedziny: pięć opcji w każdym z siedmiu rozwijanych stanów prowadzi do odpowiedniego zestawu kart. Sprawdzono 35 celów, dziedziczenie akcji otwarcia na ekranie, cele przycisków katalogu i kontaktu oraz render obu ekranów. Odtwarzacz w przeglądarce był niedostępny, więc test dotykiem i myszą pozostaje otwarty.

### Wykonane — biblioteka Mobile 360

Przeniesiono oryginalne komponenty z sekcji 09 Mobile 360 (Home) do 13 rodzin. Każda rodzina udostępnia właściwość viewport z wartościami desktop i mobile. Dawna sekcja biblioteki jest pusta. Identyfikatory komponentów głównych pozostały zachowane, również w przejściach między stronami katalogu i stanami płatności.

| Rodzina docelowa | Elementy z Mobile 360 |
|---|---|
| Hero | Zestaw Hero / Mobile oraz osobny komponent Hero |
| Cards | Cards i Steps |
| Media split | School intro i Career paths |
| Media split / Instructor | Instructor |
| Social proof, Carousel / Reviews | Odpowiednie komponenty mobilne |
| CTA final, Anchor nav | Business banner i mobilne kotwice |
| Text + accordion, Pricing | Oba motywy akordeonu i trzy stany cennika |
| Contact | Dawny formularz jako Type=Legacy obok aktualnych Course i Business |
| Funding overview, List / Courses | Sekcja finansowania i pięć stron katalogu |

Porównanie 11 ekranów desktop i 11 mobile objęło geometrię widocznych warstw, teksty i zapisane akcje. Przywrócono przełączenie z rat na płatność w całości na mobilnym wzorze kursu rocznego. Ponowny pomiar wszystkich 22 ekranów dał zgodność ze stanem przed migracją. Weryfikacja obejmuje konfigurację połączeń w pliku. Po tym etapie na stronach pozostaje 19 luźnych ramek sekcji mobile z inwentaryzacji.
