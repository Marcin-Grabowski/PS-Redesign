# Sekcje z zakładkami — wzorzec (03.11.2026)

Type: living
Status: in review

Plik: [PS-Lo-Fi](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi), strona „Ekrany i sekcje”.

## Wzorzec

Sekcja z zakładkami składa się z trzech warstw:
- **`Tabs`**, czyli zakładki u góry;
- **panel**, czyli wymienna instancja z rodziny `Panel / …`;
- **ramka sekcji** z tłem `magenta-glow`.

Warianty sekcji służą tylko do przełączania zakładek w prototypie. Treść każdej zakładki to nadpisania w instancji panelu, a nie osobna kopia warstw.

| Sekcja na płótnie | Komponent | Właściwości |
|---|---|---|
| Sekcja: Dofinansowanie – zakładki (Funding tabs) | `Section / Funding tabs` | `Active tab` (urzad-pracy, kfs, pozyczka, sponsoring, pracodawca, ulga-podatkowa), `Content` (podmiana panelu), `Show tabs` |
| Sekcja: Lista zapisów (Enrollment list) | `Section / Enrollment list` | `Type` (kursy-roczne, kursy-krotkie) |
| Sekcja: Panele treści (Panel) | `Panel / Text + accordion` | `Show badge`, `Show stats`, `Show cta`, `Show helper-text` |
| | `Panel / Text + media` | `Show badge`, `Show helper-text`, `Show media` |

`Tabs` (dawniej `Button-group`): `Active=1…6`. Zakładki używa 31 instancji w całym pliku.

## Co się zmieniło

- **Funding tabs:** zestaw nie miał nazwy, teraz to `Section / Funding tabs`. Właściwość `Tab` → `Active tab`. Lista paneli do podmiany zawiera teraz tylko dwa panele.
- **Panel / Text + accordion:** powstał z `Funding tabs / Content – akordeon fakty`.
  - Usunąłem ukryte wewnętrzne zakładki `category-tabs`.
  - Dodałem tekst pomocniczy z przełącznikiem `Show helper-text` (domyślnie wyłączony), przeniesiony z panelu `akordeon`.
- **Funding tabs / Content – akordeon:** usunięty, bo nie miał użyć, a jego funkcję przejął panel powyżej.
- **Funding tabs / Content – lista** → `Panel / Text + media`.
- **Enrollment list:**
  - ramka „nie wiem. jak nazewać” w obu wariantach zastąpiona instancją `Panel / Text + accordion`, z przeniesioną treścią: plakietka, nagłówek, lead, kafelki, CTA i akordeon;
  - ramki zewnętrzne `contariner` i `Frame 1000004005` → `container`;
  - warianty `Kursy roczne / Kursy krótkie` → `kursy-roczne / kursy-krotkie`.
- **Panele:** przeniesione z luźnej grupy „Funding tabs / Content” do sekcji „Sekcja: Panele treści (Panel)”.

Po zmianach wszystkie instancje na ekranach mają komponent główny.

## Otwarte

- **Zakładki w wariancie `kursy-krotkie`** mają strzałki i są szersze niż w `kursy-roczne`. Do decyzji: osobny wariant `Tabs` czy ujednolicenie.

## Aktualny stan: komponenty płaskie (03.11.2026)

> Ta sekcja zastępuje opisy niżej tam, gdzie mówią o `Panel / Text + accordion`.

Na prośbę projektanta sekcje są płaskie: zawierają własne warstwy, bez zagnieżdżonego komponentu-panelu. Zagnieżdżone zostają tylko małe wspólne elementy: `Badge`, `button`, `Accordion`, `Card / social-proof` i `Tabs`.

- **`Section / Text + accordion`:**
  - `Surface=dark` i `Surface=light` mają identyczną budowę: kontener (padding 96/48, gap 32) → ramka „Panel / Text + accordion” (gap 128) → kolumna tekstu (max-width 405) + akordeon;
  - padding sekcji: 128 u góry i na dole, 32 po bokach;
  - wersje różnią się tylko tłem: dark ma gradient, plamy, zaokrąglenie i cień.
- **`Section / Tabbed panel`, `Section=zapisy`:** panel w obu wariantach to też zwykła ramka.
- **`Section / Tabbed panel`, `Section=dofinansowanie`:** w 6 wariantach panel tekst + zdjęcie to zwykła ramka `content`. Właściwość `Content` (podmiana panelu) usunięta, bo nie ma już czego podmieniać. Zostały `Show tabs`, `Section` i `Active tab`.
- **`Panel / Text + accordion` i `Panel / Text + media`:** oba komponenty usunięte razem z pustą sekcją „Sekcja: Panele treści (Panel)”, bo po spłaszczeniu nic ich nie używało.

Przy każdym odpięciu treść instancji na ekranach (13 w Text + accordion, 1 w zapisach, 3 w dofinansowaniu: „Dofinansowanie”, „Dla firm”, „O szkole”) została zapisana i przywrócona. Wszystkie instancje mają komponent główny.

Max-width i inne parametry układu ustawia się w komponencie głównym. W instancjach na ekranach Figma ich nie udostępnia.

## Motyw przewodni: tekst + akordeon (03.11.2026)

Układ „tekst + akordeon” ma jedno źródło: **`Panel / Text + accordion`**. Korzystają z niego dwa zestawy:
- **`Section / Text + accordion`** (dawny Split, wcześniej bez nazwy): `Surface = light` (jasne tło, dawne `faq` i `curriculum`) albo `Surface = dark` (karta z gradientem, dawne `funding`);
- **`Section / Tabbed panel`**: zapisy.

W panelu:
- **Kafelki:** dwie instancje `Card / social-proof` z ikoną domyślnie ukrytą i wartością w kolorze `color/text/brand`. Zastąpiły ramki `stat`.
- **CTA i plakietka:** wystawione do panelu właściwości (exposed instances), więc wariant przycisku (primary albo Secondary) i etykietę plakietki ustawia się bez zagłębiania w warstwy.
- **Przełączniki:** `Show badge`, `Show stats`, `Show cta`, `Show helper-text`.

**Migracja.** 13 instancji na ekranach przeszło na `Surface=light`: strony kursów rocznych, „Kurs krótki”, „Dofinansowanie”, „Dla firm”. Przed przebudową zapisałem treść każdej instancji (plakietka, nagłówek, lead lub dawny `description`, kafelki, przycisk, akordeon), a potem wpisałem ją do panelu. Wariant `curriculum` usunąłem, gdy nie miał już instancji. Wszystkie instancje w pliku mają komponent główny.

**Do sprawdzenia:**
- **Kafelki w dawnych `curriculum`** pokazują teksty z oryginału („Fetured / Fetured info”, karta innego typu niż w komponencie). Na „Dla firm” (sekcja „Pytania przed szkoleniem”) kafelki są widoczne. Jeśli w oryginale były ukryte, wyłącz `Show stats` w tej instancji.
- **Zakładki w `Section / Tabbed panel`** (zapisy) są obecnie w środku karty, a nie nad nią. Wygląda to na ręczną zmianę, której nie ruszałem.

## Jeden komponent: Section / Tabbed panel (03.11.2026)

`Section / Funding tabs` (wersja A) i `Section / Enrollment list` (wersja B) to teraz jeden zestaw **`Section / Tabbed panel`** w sekcji „Sekcja: Zakładki z panelem (Tabbed panel)”.

| Właściwość | Wartości |
|---|---|
| `Section` | `dofinansowanie` (panel `Text + media`), `zapisy` (panel `Text + accordion`) |
| `Active tab` | urzad-pracy, kfs, pozyczka, sponsoring, pracodawca, ulga-podatkowa (dla `dofinansowanie`); kursy-roczne, kursy-krotkie (dla `zapisy`) |
| `Show tabs` | pokazuje albo ukrywa zakładki w obu sekcjach |
| `Content` | podmiana panelu |

- **Układ:** we wszystkich 8 wariantach zakładki są na górze sekcji, a pod nimi, w odstępie 32, karta z gradientem. Padding sekcji: 32 u góry, 64 na dole.
- **Bez utraty powiązań:** warianty zostały przeniesione, a nie zbudowane od nowa. Instancje na ekranach „Dofinansowanie”, „Dla firm”, „O szkole” i „Jak się zapisać” są nadal podpięte. Wszystkie 166 interakcji prototypu wskazuje na istniejące warianty.
- **Puste elementy usunięte:** pusty zestaw `Section / Enrollment list` i pusta sekcja „Lista zapisów” zniknęły.
- **Ograniczenie:** zestaw jest „rzadki”. Nie każda kombinacja `Section` × `Active tab` istnieje, np. `zapisy` + `kfs`. Figma pokaże w panelu tylko istniejące warianty.

## Zakładki nad kartą (03.11.2026)

Lista zapisów (`Section / Enrollment list`, warianty `kursy-roczne` i `kursy-krotkie`) ma teraz układ jak Galeria na ekranach:
- zakładki `Tabs` na górze sekcji, wyśrodkowane, na jasnym tle;
- pod nimi, w odstępie 32, karta z gradientem i panelem `Panel / Text + accordion`.

Zakładki zostały przeniesione, a nie zbudowane od nowa. Dzięki temu zostało 8 interakcji prototypu w każdym wariancie, w tym przełączanie „Kursy roczne” ⇄ „Kursy krótkie”, a instancja na ekranie „Jak się zapisać” przejęła zmianę bez utraty treści.

`Section / Funding tabs` ma jeszcze zakładki w środku karty. Ten sam zabieg można powtórzyć dla 6 wariantów.

## Opis w akordeonie

`Accordion-item` ma przełącznik `Show description` (domyślnie włączony, więc istniejące użycia się nie zmieniły). Steruje pierwszą warstwą `Description` w obu stanach. Na ekranie „Home” wróciło zdanie „Sekretariat pomoże przygotować dokumenty do wniosku.”.

Uwaga: w obu stanach `Accordion-item` są dwie identyczne warstwy `Description`. Druga wygląda na pozostałość i można ją usunąć po sprawdzeniu, czy nigdzie nie jest używana.

## Split funding na wspólnym panelu (03.11.2026)

`Split variant=funding` (sekcja „Tekst + akordeon lub media”) korzysta teraz z `Panel / Text + accordion` zamiast własnej ramki `content` i akordeonu.
- Ustawienia panelu: `Show stats` wyłączone, `Show helper-text` włączone.
- CTA to przycisk `variant=Secondary`.
- Teksty, plakietka i tekst pomocniczy mają kolor `color/text/inverse`.
- Ukryta lista cech (`feature-list`) nie została przeniesiona, bo nie była widoczna.
- Tło, plamy i paddingi kontenera zostały bez zmian.

Na ekranie „Home” przywróciłem treść akordeonu („Pracuję lub prowadzę działalność”, „Szukam pracy…”, „Szkolę pracowników”), z wyjątkiem opisu wymienionego wyżej.
- **Drugi komponent `Button-group`** (pojedynczy, nie zestaw) siedzi jeszcze w kilku instancjach jako `category-tabs`. Do scalenia z `Tabs`.

## Ścieżki: Dofinansowanie i Jak się zapisać — propozycja (27.11.2026)

Status: wykonane 27.11.2026, wariant A ze zmiennymi boolean właściciela (szczegóły w „Wykonane” na końcu rozdziału). Opis poniżej to propozycja sprzed decyzji; zalecana w niej zmienna tekstowa nie została wybrana.

### Stan w pliku

Sekcja „Dofinansowania - rekruatacja” (`7501:124501`, strona Deskotop) ma trzy poziomy:
1. `new` (`7442:121485`): tło z gradientem, plakietka, nagłówek i instancja poziomu 2.
2. `dofiansowania lub rekrutacja` (`7501:124005`): `Tabs` i panel podmieniany właściwością `Instance#7541:13`.
3. Panel: `dofinansownia sposoby` (`7501:124122`, `Property 1` = Default, Variant2…6) albo `rekrutacja` (`7541:154366`, `Property 1` = roczne, krotkie).

Instancje na ekranach: Dofinansowanie `7501:125603`, Rekrutacja `7501:124986`.

| # | Problem | Skutek |
|---|---|---|
| 1 | Instancja `new` na ekranie nie ma żadnej właściwości. Nagłówek, plakietka, wybór panelu i zakładki leżą 2–3 poziomy niżej. | Każdą zmianę robi się klikaniem w głąb. Łamie zasadę płaskich sekcji. |
| 2 | `Property 1` = Default, Variant2…6 nie odpowiada zakładkom ani zmiennym. | Nie da się podpiąć zmiennej ani rozpoznać wariantu po nazwie. |
| 3 | Kliknięcie zakładki zmienia tylko stan `Tabs` (`Change to` wewnątrz `Tabs`). Panel pod spodem się nie zmienia. Zmienne z kolekcji `Lista dofiansowania` (6) i `rekrutacja` (2) nie są nigdzie podpięte ani ustawiane. | Prototyp nie przełącza treści. |
| 4 | Wszystkie 8 wariantów ma ten sam tekst zastępczy: „Praktyczne nauczanie, od pierwszych zajęć”, dwa identyczne opisy, 3 × „Uczysz się w małych grupach…”. Mają też to samo zdjęcie. Na Rekrutacji nagłówek sekcji brzmi „Sprawdź, jak sfinansować kurs w Twojej sytuacji”. | Strona nic nie mówi, a Rekrutacja pokazuje tekst z Dofinansowania. |
| 5 | `Tabs` ma 6 zakładek także na Rekrutacji (4 ukryte nadpisaniami). Etykiety: „porzyczk 0%”, „prowadzacy dzialanosc”, „name”. | Zakładki nie pasują do panelu. |
| 6 | Lista: `item-1` i `item-2` to luźne ramki, `row-3`…`row-6` to instancje `List / Item`. Nie ma przełącznika liczby punktów. | 3, 4 albo 6 punktów ustawia się ręcznie w warstwach. |
| 7 | `Section / Funding / Panel` (`6322:85619`, 6 tych samych zakładek) ma 3 instancje na ekranach desktop i 1 na stronie „Stare”. | Dwa komponenty na tę samą treść. Decyzja, który zostaje, później. |

### Jak użyć zmiennych

- **Jedna zmienna tekstowa na sekcję zamiast zmiennej boolean na każdą zakładkę.** Wartość zmiennej jest nazwą wariantu. Tak działają już `Section List Teachers / Stan` i `Section List Gallery / Stan` (`Wybrana kategoria`).
  - Kolekcja `Lista dofiansowania` → `Section Funding paths / Stan`, zmienna `Aktywna ścieżka`: `urzad-pracy`, `kfs`, `pozyczka`, `pracodawca`, `sponsor`, `koszty-firmy`; domyślnie `urzad-pracy`.
  - Kolekcja `rekrutacja` → `Section Enrollment paths / Stan`, zmienna `Aktywna ścieżka`: `roczne`, `krotkie`; domyślnie `roczne`.
- **Podpięcie:** zmienna na właściwości wariantu `Active tab` instancji na ekranie. Figma to przyjmuje (sprawdzone na tymczasowej instancji).
- **Kliknięcie zakładki:** `Set variable` (jedna akcja) oraz istniejące `Change to` w `Tabs` dla stanu aktywnego, tak jak w Galerii i Kadrze. Akcję da się dodać na zakładce wewnątrz zagnieżdżonych `Tabs` bez zmiany komponentu `Tabs` (sprawdzone).
- **Dlaczego nie booleany:** boolean przełącza tylko widoczność, więc nie wybiera jednego z 6 wariantów. Każde kliknięcie musiałoby ustawić wszystkie 6 zmiennych, czyli 36 akcji na sekcję, jak w `Lista kursów / Prototyp`.
- **Gdzie zmienna daje więcej niż same warianty:** przy przyciskach spoza sekcji. Na Rekrutacji przyciski w hero „Kurs roczny · 4 kroki” i „Kurs krótki · 3 kroki” robią `Set variable` i `Scroll to` do sekcji (audyt 27.11, pkt 6). Na Dofinansowaniu tak samo działa „Sprawdź swoją sytuację” w hero. Tę samą zmienną może potem czytać wersja mobile.
- **Tekst zakładek w wariantach, nie w nadpisaniach na ekranie.** Przy przełączaniu wariantu w prototypie Figma przenosi nadpisania między wariantami po nazwach warstw. Tekst wpisany w instancję na ekranie pokazałby się więc we wszystkich zakładkach. Treść zakładek wpisuję w warianty komponentu głównego, a na ekranie zostaje tylko wybór wariantu. Teksty wspólne dla sekcji (overline, H2, lead) są właściwościami tekstowymi: ich wartość z instancji zostaje przy zmianie zakładki.

### Budowa

**Wariant A (zalecany, płaski).** Dwa płaskie zestawy zamiast trzech poziomów:

| Zestaw | Właściwości | Powstaje z |
|---|---|---|
| `Section / Funding paths` | `Active tab` (6 wartości); tekst: `Overline`, `Heading`, `Lead` | `new` + `dofinansownia sposoby`; w każdym wariancie `Tabs` z aktywną jego zakładką |
| `Section / Enrollment paths` | `Active tab` (`roczne`, `krotkie`); tekst jak wyżej | `new` + `rekrutacja`; `Tabs` z 2 zakładkami |

Lista w panelu: 6 × `List / Item` z przełącznikami `show-item-4`…`show-item-6` (domyślnie 3 punkty).

**Wariant B.** Zostają trzy poziomy. Właściwości dostają nazwy, właściwości zagnieżdżonych instancji są wystawione na `new` („expose”), a `Tabs` przechodzi do paneli. Mniej przebudowy, ale panele zostają zagnieżdżone.

### Treść (copy-deck, 27.11)

- **Funding paths:** overline „Ścieżki finansowania”, H2 „Skąd wziąć pieniądze na kurs?”, lead z copy-decku. Zakładki: Urząd pracy, KFS, Pożyczka, Pracodawca, Sponsor, Koszty firmy. W panelu plakietka to źródło, nagłówek to sytuacja, a opis to treść ścieżki. Lista jest ukryta, bo copy-deck nie ma punktów. Pod spodem przycisk „Zadaj pytanie” i zastrzeżenie.
- **Enrollment paths:** zakładki „Kurs roczny · 4 kroki” i „Kurs krótki · 3 kroki”. W panelu H2 „Zapis na kurs roczny w 4 krokach” albo „Zapis na kurs krótki w 3 krokach”, lead, lista kroków (4 albo 3). Przyciski: „Pobierz formularz zgłoszeniowy” albo „Zobacz kursy krótkie”. Nad zakładkami overline „Zapisy”; copy-deck nie ma osobnego H2 dla całej sekcji, więc nagłówek sekcji zostaje ukryty.

### Wykonane (27.11.2026)

Decyzja właściciela: wariant A i zmienne boolean bez zmian. Boolean nie wybiera wariantu, więc każda sekcja to jeden płaski komponent z panelami, a nie zestaw wariantów `Active tab`.

| Komponent | node-id | Właściwości |
|---|---|---|
| `Section / Funding paths` | `7554:46175` | `Heading`, `show-heading`, `Lead`, `show-lead`; `show-urzad-pracy`, `show-kfs`, `show-pozyczka`, `show-pracodawca`, `show-koszty-firmy`, `show-sponsor`; `Zdjęcie <ścieżka>` × 6; plakietka wystawiona (exposed) |
| `Section / Enrollment paths` | `7555:46221` | jak wyżej, panele `show-roczne`, `show-krotkie`; `show-heading` i `show-lead` domyślnie wyłączone |

Oba leżą w sekcji „Dofinansowania - rekruatacja” (`7501:124501`), obok starych komponentów.

- **Budowa:** gradient, plakietka i nagłówek z `new`; pod nimi panel na każdą ścieżkę: `Tabs` z aktywną zakładką tej ścieżki + kolumny tekst/zdjęcie z `dofinansownia sposoby` albo `rekrutacja`. Lead nagłówka 624 px ze zmiennej `component/section-header/lead-max-width`, blok 842 px (decyzja z 26.11).
- **Zmienne:** na ekranie każda właściwość `show-…` jest podpięta pod boolean o tej samej roli. Mapowanie: `urzad-pracy`, `kfs`, `przyczka` → Pożyczka, `pracodawca`, `prowadzacy dzialanosc` → Koszty firmy, `name` → Sponsor; `roczne`, `krotkie`.
- **Prototyp:** kliknięcie zakładki ustawia wszystkie zmienne sekcji (6 akcji na Dofinansowaniu, 2 na Rekrutacji): swoją na `true`, resztę na `false`. Najechanie zostało bez zmian. Komponent `Tabs` nie był zmieniany; akcje są nadpisaniami w nowych komponentach.
- **Ekrany:** instancje `new` na Dofinansowaniu (`7501:125603`) i Rekrutacji (`7501:124986`) podmienione na nowe komponenty, nadpisania wyczyszczone (`reset overrides`), więc tekst pochodzi z komponentu.
- **Treść:** z copy-decku (27.11). Dofinansowanie: kolejność zakładek jak u właściciela (Urząd pracy, KFS, Pożyczka, Pracodawca, Koszty firmy, Sponsor), nagłówek ścieżki w stylu `heading/h3/semibold`, lista ukryta, pod przyciskiem „Zadaj pytanie” zastrzeżenie. Rekrutacja: kroki jako lista (4 i 3), pod „Pobierz formularz zgłoszeniowy” zdanie o naborze.
- **Lista:** wszystkie wiersze to `List / Item`; luźne ramki `item-1` i `item-2` zastąpione kopiami wiersza.
- **Sprawdzone:** każdy z 8 paneli po włączeniu ma 1280 px szerokości; każda zakładka ustawia właściwą zmienną; zrzuty obu sekcji. Interakcji w prototypie nie da się uruchomić przez API, więc kliknięcie w trybie Present warto sprawdzić ręcznie.

**Błąd w `Badge`:** w wariancie `variant=ghost, color=white, size=sm` tekst nie jest podpięty pod właściwość `label`. W nowych komponentach etykiety plakietek są wpisane bezpośrednio w warstwę. Poprawka w `Badge`: podpiąć tekst pod `label` we wszystkich wariantach `color=white`.

**Do zrobienia:**
- przyciski w hero Rekrutacji („Kurs roczny · 4 kroki”, „Kurs krótki · 3 kroki”) i Dofinansowania („Sprawdź swoją sytuację”): ustawienie zmiennych + `Scroll to` do sekcji (audyt 27.11, pkt 6 i 7);
- wersja mobile tych sekcji;
- nazwy zmiennych `przyczka` i `name` (literówka i nazwa zastępcza; zmiana nazwy nie psuje podpięć);
- z copy-decku do potwierdzenia: `{e-mail zapisów}`, termin „Nabór 2026/27 · do 30 września”;
- `Section / Funding / Panel` (`6322:85619`): ta sama treść, 3 instancje na ekranach desktop; który komponent zostaje.

### Do usunięcia po akceptacji

Nic nie jest usuwane bez zatwierdzonej listy. Po podmianie na ekranach nie mają już instancji poza sekcją „Dofinansowania - rekruatacja”:
- `new` (`7442:121485`);
- `dofiansowania lub rekrutacja` (`7501:124005`);
- `dofinansownia sposoby` (`7501:124122`);
- `rekrutacja` (`7541:154366`).

### Aktualizacja properties i prototypu (28.11.2026)

Właściciel przebudował obszar `7545:159950`: wydzielił dwa zestawy paneli, z 2 wariantami rekrutacji i 6 wariantami dofinansowania. Poniższy model opisuje bieżący stan i zastępuje wcześniejszą implementację przełączania paneli booleanami. Zachowano nową strukturę właściciela.

| Element | Bieżąca nazwa i właściwości |
|---|---|
| Sekcja rekrutacji `7648:35853` | `Section / Enrollment paths`, wariant `layout=default`; `heading`, `description`, `show-heading`, `show-description`, `panel` oraz wystawiona instancja panelu |
| Sekcja dofinansowania `7554:46175` | `Section / Funding paths`; `heading`, `description`, `show-heading`, `show-description` oraz wystawiona instancja panelu |
| Panel rekrutacji `7655:40329` | `Enrollment / Panel`; `path=roczne/krotkie`, `image`, `show-image`, `show-description` |
| Panel dofinansowania `7655:41354` | `Funding / Paths panel`; `path=urzad-pracy/kfs/pozyczka/pracodawca/koszty-firmy/sponsor`, `image`, `show-image`, `show-description` |

W kolekcji `Prototype` dodane dwie zmienne STRING: `paths/enrollment/active` (`VariableID:7662:21384`, domyślnie `roczne`) i `paths/funding/active` (`VariableID:7662:21385`, domyślnie `urzad-pracy`). Podpięte do `path` zagnieżdżonych paneli w źródłach sekcji. Zakładka ustawia właściwą zmienną i przechodzi do odpowiadającego wariantu; aktywna zakładka nie wykonuje przejścia do siebie. Samodzielne instancje paneli również mają przejścia między wariantami. Instancje sekcji tej samej rodziny współdzielą stan prototypu.

Poprawione nazwy `Component 1`, `Component 2`, `Property 1`, `dlugie`, `kortkie` i niejednoznaczne nazwy ścieżek. Naprawione błędne/puste cele zakładek, w tym zamiana Pożyczki z Pracodawcą. Zakładki korzystają z ciemnego wariantu istniejącego przycisku. Treści wariantów uzupełnione z istniejącego copy-decku: 4 kroki zapisu rocznego, 3 krótkiego i opisy sześciu ścieżek finansowania zamiast kopii rekrutacji.

Stare właściwości rekrutacji zachowane z prefiksem `legacy/`; stare panele pozostają ukryte. W tej poprawce nie usunięto żadnego elementu: 603/603 elementów z punktu odniesienia nadal istnieje. Dotychczasowe zmienne boolean pozostają w pliku. W czasie pracy właściciel niezależnie uprzątnął stare właściwości sekcji dofinansowania.

Kontrola: 8/8 rzeczywistych zmian wartości zmiennych przełącza źródłowe instancje paneli na właściwy komponent; 40/40 definicji kliknięć ma prawidłową zmienną i cel. Sprawdzone wiązania zdjęć, pojedyncza widoczna treść, Inter oraz podgląd wszystkich stanów (`7665:20983`). Instancja na Dofinansowaniu `7655:43720` dziedziczy nowy panel. Rekrutacja nie miała instancji sekcji na ekranach przy końcowej kontroli; źródło pozostaje gotowe do użycia. Placeholder `{e-mail zapisów}` pochodzi z copy-decku i nadal czeka na potwierdzenie treści.

### Poprawka interakcji zakładek (28.11.2026)

Po zgłoszeniu właściciela wykryto konflikt: wszystkie 40 przycisków zakładek miało `ON_HOVER → CHANGE_TO` do globalnego wariantu przycisku, który nie ma akcji wyboru ścieżki. Sama kontrola definicji kliknięć i zmiennych nie obejmowała tej dodatkowej zmiany komponentu przed kliknięciem.

W tych dwóch rodzinach paneli wyłączono przejścia hover; pozostawiono pojedynczy `ON_CLICK` z ustawieniem zmiennej i dotychczasowym przejściem do panelu. Wygląd aktywnej zakładki pozostaje bez zmian. Wspólne komponenty Button i Tabs nie były modyfikowane.

Weryfikacja po poprawce: 40/40 odtworzonych przez API akcji ustawienia zmiennej prowadzi do właściwego panelu, zawsze jest jedna aktywna zakładka i brak `ON_HOVER`. Instancja ekranowa Dofinansowania dziedziczy poprawione akcje. Nie wykonano testu wskaźnikiem w Present: próba dostępu do przeglądarki zwróciła `The browser access host is unavailable`. Weryfikacja API nie jest potwierdzeniem testu kliknięć w Present.

**Instancja we wskazanym prototypie Rekrutacji:** po otrzymaniu bezpośredniego linku do ekranu `3873:19195` znaleziono instancję `7655:38724` korzystającą ze starego, osobnego źródła `7648:36027` (`Section/Variant2`). Nie należała do nowego zestawu sekcji, dlatego poprzednie poprawki nie propagowały się do niej. Źródło tej instancji podmienione na `7555:46221`; zachowane ID instancji, pozycja y=769, rozmiar 1440×920, nagłówek, opis i zdjęcie. Zagnieżdżony panel jest podpięty do `paths/enrollment/active`. Sprawdzone przez API cztery kombinacje przejścia roczne/krotkie: właściwy nagłówek, dokładnie jedna aktywna zakładka, brak hover. Zrzut zaktualizowanej instancji poprawny. Ograniczenie testu Present pozostaje jak wyżej.

### Prototyp cennika (28.11.2026)

Obszar `6448:41316` zawiera `Pricing / Panel` (`7655:52480`) i `Section / Pricing` (`7677:21142`). Sekcja powstała przez konwersję istniejącej ramki `7655:50120` na komponent, z zachowaniem jej dzieci. Właściwości sekcji: `heading`, `description`, `show-heading`, `show-description`, `panel`; instancja panelu jest wystawiona do edycji. Przywrócono czytelny nagłówek na jasnym tle, szerokości 842/624 i istniejące zmienne Semantic.

| Wariant panelu | Cena | Przełącznik |
|---|---|---|
| `course=roczne, payment=raty` (`7655:52479`) | 739 zł / miesiąc; 11 rat 0%, razem 8 129 zł | Raty 0% aktywne |
| `course=roczne, payment=calosc` (`7655:52478`) | 8 129 zł za cały kurs | Płatność jednorazowa aktywna |
| `course=krotkie, payment=calosc` (`7655:52477`) | 880 zł brutto; całość przed startem | Ukryty |

Kwoty roczne pozostają przykładowymi danymi makiety, zgodnie z decyzją z 24.11. Cena i lista kursu krótkiego pochodzą z istniejącego ekranu Blendera: 14 godzin, ćwiczenia i certyfikat. Nie dodano rabatu za płatność jednorazową.

W kolekcji `Prototype` dodano siedem zmiennych STRING ze scope `TEXT_CONTENT`:

- `pricing/annual/payment` — `raty` lub `calosc`, domyślnie `raty`; podpięta do właściwości `payment` instancji rocznej.
- `pricing/annual/installment`, `total`, `installments-note`, `full-note` — cena i opis odpowiedniego wariantu rocznego.
- `pricing/short/total`, `payment-note` — cena i opis kursu krótkiego.

Zmienne służą prototypowi i treści; nie mają wymyślonych odpowiedników CSS. Zakładki nie zmieniają już `paths/enrollment/active`. Każda ma pojedynczy `ON_CLICK`: ustawia `pricing/annual/payment`, a przy zmianie stanu wykonuje `CHANGE_TO` do właściwego wariantu panelu. Nie mają `ON_HOVER`. Pierwotne połączenie `course` i `payment` w jednym zestawie blokowało wybór kursu krótkiego przy ustawionych ratach. Ten model zastępuje poprawka z 29.11 opisana poniżej.

Na desktopowych ekranach podłączone instancje sekcji: roczna `7678:34948` w ramce `7624:42517`, krótka `7678:35140` w ramce `6694:40639`. Zachowano ID ramek, opisy harmonogramów i poprzednie warstwy jako ukryte `legacy/pricing-content`. „Zapisz się na kurs” przewija do formularza danego kursu; przycisk pomocy przechodzi do Dofinansowania `3873:19478`. Te cele są nadpisaniami instancji ekranowych, ponieważ zależą od kontekstu strony.

Kontrola: 4/4 odtworzonych przez API akcji zmiany płatności na rzeczywistym ekranie rocznym wybiera właściwą cenę i jedną aktywną zakładkę. Kurs krótki pozostaje niezależny; cele CTA utrzymują się w obu stanach rocznych. Sprawdzone trzy warianty, siedem wiązań zmiennych, Inter i podgląd trzech instancji `7679:19777` oraz ekran krótki. Wszystkie 234 pozostałe elementy z punktu odniesienia zachowane; jedna ramka przekształcona w komponent. Testu kliknięć w Present nie wykonano z powodu niedostępnego dostępu do przeglądarki. Zakres obejmuje komponent i dwa ekrany desktopowe.

### Wybór kursu w properties cennika — poprawka 29.11.2026

Odtworzono zgłoszenie właściciela: samo `setProperties({course: 'krotkie'})` przy `payment=raty` zwracało błąd braku wariantu, zarówno w samodzielnej instancji, jak i przy płatności podpiętej do zmiennej. Przy `payment=calosc` wybór działał. Wcześniejszy test prototypu sprawdzał płatność, ale nie tę zmianę właściwości.

Aktualny model:

| Komponent | Właściwość i warianty |
|---|---|
| `Pricing / Panel` (`7655:52480`) | Tylko `course`: `roczne` (`7688:20862`) lub `krotkie` (`7655:52477`) |
| `Pricing / Annual payment` (`7688:20861`) | Tylko `payment`: `raty` (`7655:52479`) lub `calosc` (`7655:52478`) |

Istniejące dwa warianty roczne przeniesiono do zestawu płatności z zachowaniem ID i całej treści. W rocznym panelu znajduje się wystawiona instancja `Pricing / Annual payment`, podpięta do dotychczasowej zmiennej `pricing/annual/payment`. Wybór kursu nie ma już powiązania z płatnością. **Wystarczy zmienić samo `course` na `krotkie` lub `roczne`; nie trzeba wcześniej zmieniać płatności ani odpinać zmiennej.** Działa też właściwość wymiany `panel` w `Section / Pricing`.

Instancje źródłowe i podglądy zaktualizowane bez usuwania wcześniejszych komponentów. Zachowano zastany układ treści właściciela, w tym wysokość wariantu ratalnego 638 px. Nowa instancja sekcji właściciela `7684:37666` oraz bieżąca instancja na ekranie rocznym `7684:37831` dziedziczą poprawkę.

Weryfikacja przez API: 20/20 sprawdzeń wyboru kursu, niezależności od płatności i wymiany panelu w sekcji; dodatkowo 4/4 akcji przełącznika płatności oraz 2/2 zmian samego `course` na ekranie desktopowym. Stan zmiennej po testach przywrócony. Zrzut dwóch wariantów `Pricing / Panel` poprawny. Nie jest to test dropdownu wskaźnikiem w interfejsie Figmy.
