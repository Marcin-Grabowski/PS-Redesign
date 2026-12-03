# Makieta hi-fi mobile 360 — błędy i kolejność zmian

Type: snapshot

Plik [PS-Lo-Fi](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi), strona Mobile, stan 25.11.2026. Tylko odczyt: zrzuty ekranów i skrypt sprawdzający warstwy. W Figmie nic nie zmieniono.

Metoda: rama `design-critique` (pierwsze wrażenie, użyteczność, hierarchia, spójność, dostępność) i tabela priorytetów `ui-ux-pro-max` (1 dostępność, 2 dotyk, 5 układ, 6 typografia i kolor, 8 formularze, 9 nawigacja). Skrypt wyszukiwania i baza reguł `ui-ux-pro-max` nadal nie są zainstalowane (jest tylko `SKILL.md`), więc reguły pochodzą z tej tabeli, nie z bazy.

## Co jest na stronie Mobile

| Ekran | node-id | Stan |
|---|---|---|
| Home („Home -mobike]”) | `6999:87331` | pełny ekran, 11 sekcji |
| Lista kursów krótkich - mobile | `7022:102286` | pełny ekran |
| Kurs krótki <wzór> - mobile | `7056:22145` | pełny ekran, Blender |
| Kurs krótki <wzór> - mobile (duplikat) | `7107:48181` | hero z „Dla firm” wklejony w stronę Blendera, bez paska „Zapisz się” |
| Wzór kursu rocznego - mobile | `7056:24378` | pełny ekran, Web Designer UI/UX |
| „Oferta dla firm=” | `7107:47021` | ramka desktop 1440 na stronie Mobile |

Brakuje (plan F1–F16): Jak się zapisać, Kontakt, Dofinansowanie, Dla firm, O szkole, Kadra, Prace absolwentów, Blog – lista i artykuł, strona prawna, 404, 2× „Dziękujemy”.

Dobre: wszystkie teksty na 5 ekranach mają styl albo zmienną (0 bez stylu), żaden tekst nie ma mniej niż 12 px, ekrany są z instancji `Section / … / Mobile`, nic nie wystaje poza 360 px poza karuzelą opinii, która to robi celowo.

## Błędy

Ważność: 🔴 blokuje akceptację (zła informacja albo widoczna zaślepka) · 🟡 utrudnia decyzję albo łamie decyzję właściciela · 🟢 porządki.

### A. Zaślepki i zepsuta treść (w komponentach, więc wracają na każdym ekranie)

| # | Gdzie | Błąd | Ważność | Poprawka |
|---|---|---|---|---|
| A1 | `Carousel / Reviews / Mobile` (Home) | Karta opinii ma tytuł „<title>” i tekst „Sekcja Card jest uporządkowana według Twojego układu…” | 🔴 | Wpisać zmyśloną opinię (w Figmie dozwolone, decyzja 30.10) |
| A2 | Ocena Google: hero Home, opinie | „49.5 (156 opinii)”; w decyzjach „4.9 / 5.0 (ponad 280 opinii)” | 🔴 | „4,9 (ponad 280 opinii)” w jednym miejscu komponentu |
| A3 | `Section / Cards / Mobile` Features (kurs krótki) | Rozsypany tekst: „…podstawy 3D, które możeUzupełnisz swoje umiejętności… 3D.sz wykorz…” | 🔴 | Przepisać opis karty |
| A4 | Kurs roczny, sekcja narzędzi | Cztery karty „miejsce / interfejsy i prototypy” | 🔴 | Nazwy narzędzi: Figma, WordPress, Webflow, HTML/CSS |
| A5 | Pasek parametrów (Home, kurs roczny) | Cztery różne fakty z tą samą ikoną globusa | 🟡 | Ikony jak na kursie krótkim: zegar, kalendarz, lokalizacja, dyplom |
| A6 | Opinie na Home | Nagłówek „Opinie uczestniczek kursu Web Design” na stronie głównej | 🟡 | „Opinie kursantów” bez nazwy kursu |
| A7 | Zdjęcia | To samo zdjęcie (osoba przy biurku) w 3 sekcjach listy kursów i kursu; laptop z kodem w hero Blendera i Web Designera | 🟡 | Na kursie zdjęcie z danego kierunku (render 3D, makieta UI); jedno zdjęcie raz na ekran |
| A8 | Karty kursów rocznych (Home) | „Grafika  3D” (dwie spacje), „w Blenderze, Mai i ZBrushu” („Mayi”); nazwy „UI/UX Web Designer”, „Grafik reklamy” zamiast „Web Designer UI/UX”, „Graphic Designer” z mapy strony | 🟢 | Nazwy z [site-map.md](../architecture/site-map.md) |
| A9 | Duplikat `7107:48181` | Hero „Szkolenia graficzne dla Twojego zespołu”, „Zamów wycene” (bez „ę”) w stronie Blendera | 🟢 | Rozstrzyga D6; ten ekran nie nadaje się na wzór |

### B. Ta sama akcja, różne nazwy i kolory (prawo Jakoba, spójność)

| # | Gdzie | Błąd | Ważność | Poprawka |
|---|---|---|---|---|
| B1 | Kurs krótki | Hero i cennik: „Zapytaj o termin”; pasek: „Zapisz się”; prowadząca: „Zapisz się na kurs” — trzy nazwy jednej akcji | 🔴 | Wszędzie „Zapisz się”. Hero dostaje termin i 870 zł (po D4) |
| B2 | Kurs roczny | „Zapisz się na kurs”, „Zapisz się”, „Zapisz się w systemie ratalnym”, „Wyślij zapytanie o zapis” | 🟡 | „Zapisz się” w hero, pasku i cenniku; w formularzu „Wyślij zgłoszenie” |
| B3 | Lista kursów, hero | Przycisk główny ciemnośliwkowy, na innych ekranach magentowy | 🟡 | Jeden wariant `default` |
| B4 | Lista kursów, hero | „Zapytaj o termin” obok „Zobacz najbliższe terminy”, choć karty pokazują już daty | 🟡 | Zostawić jeden przycisk (przewija do listy) |
| B5 | Kurs krótki, hero | „- Zobacz program” (myślnik) | 🟢 | „Zobacz program” |
| B6 | Nadtytuły sekcji | Cztery style: „Kursy roczne” śliwkowy, „O szkole” magentowy, „OPINIE” wersalikami, „Kontakt” jako odznaka | 🟢 | Jeden styl `caption/medium`, jeden kolor, bez wersalików |

### C. Hierarchia i decyzja zakupowa

| # | Gdzie | Błąd | Ważność | Poprawka |
|---|---|---|---|---|
| C1 | `Section / Pricing / Mobile` (oba kursy) | Karta „Do 100% pokrycia kosztów” ma ten sam ciężar co karta ceny — wygląda jak drugi plan cenowy (audyt Jakoba pkt 4) | 🟡 | Dofinansowanie jako pasek pod ceną z linkiem do `/dofinansowania/` |
| C2 | Cennik | Karty mają cień; decyzja 16.11: karty szare, bez obramowania i cienia | 🟡 | Usunąć cień |
| C3 | Cennik, kurs krótki | „Zapytaj o pomoc w dofinansowaniu” dotyka krawędzi przycisku | 🟢 | Krótsza etykieta „Zapytaj o dofinansowanie” albo przycisk `secondary` |
| C4 | Cennik, kurs roczny | „Kraków / ul. Kosynierów 15B” w karcie ceny, a obok tekst „online i w Krakowie ta sama stawka” | 🟢 | Usunąć adres z karty ceny |
| C5 | Home, kursy krótkie | Jedna karta kursu (InDesign średniozaawansowany, spoza 16 ★), „Zapytaj o termin” wbrew decyzji z 24.11 | 🟡 | 3–4 kursy z ★ z „Najbliższy termin” albo same 4 kategorie z linkiem do katalogu |
| C6 | Home i lista, dół | Ciemna karta CTA i od razu ciemny baner „Dla firm” — dwa ciężkie bloki pod rząd | 🟢 | Baner firmowy na jasnym tle `neutral/100` |
| C7 | Hero Home | Dwie odznaki o tym samym („Nabór… do 30 września”, „Start: koniec września”), zdjęcie ~480 px przed sekcją kursów | 🟢 | Jedna odznaka; niższe zdjęcie (np. 4:3) |

### D. Nawigacja

| # | Gdzie | Błąd | Ważność | Poprawka |
|---|---|---|---|---|
| D1 | Home, lista kursów | `Header / mobile` nie jest przypięty (`numberOfFixedChildren = 0`); na kursach jest | 🟡 | Przypiąć jak na kursach |
| D2 | Lista kursów | Paginacja „‹ 1/5 ›” w okrągłych przyciskach = karuzela (audyt Jakoba pkt 8); 5 stron = 30 kursów, a w makiecie ma być 16 (6/6/4) | 🟡 | „Pokaż więcej (6 z 16)” albo „1 2 3” |
| D3 | Lista kursów | Filtr to jedna lista rozwijana „Wszystkie” — kategorii nie widać bez kliknięcia | 🟡 | Przewijane chipy: Wszystkie, Web design, Grafika i marketing, DTP i druk, Grafika 3D |
| D4 | Lista kursów | Odznaka „Kursy specjalistyczne ›” nad H1 „Kursy krótkie”; brak okruszków | 🟢 | Okruszki „Strona główna › Kursy krótkie” |
| D5 | Stopka mobile | „Kadra” na górnym poziomie (w mapie: kolumna Szkoła), dodatkowy link „RODO” (w mapie tylko 2 strony prawne), „Zapisy” przesunięte w lewo | 🟢 | Grupy jak w mapie: Kursy, Zapisy, Szkoła, Kontakt |
| D6 | `Header / mobile`, stany otwarte | Brak ikony zamknięcia, „Zapisz sie teraz” (audyt 23.11 pkt 2–3) | 🟢 | Nie sprawdzałem ponownie; poprawić przy F5 |

### E. Formularz i kontakt

| # | Gdzie | Błąd | Ważność | Poprawka |
|---|---|---|---|---|
| E1 | `Section / Contact / Mobile` | „Pokaż numer telefonu” jako główny przycisk (audyt Jakoba pkt 5) | 🔴 | Numer widoczny, link `tel:` |
| E2 | Formularz | Zgoda RODO pod przyciskiem „Wyślij” | 🟡 | Zgoda nad przyciskiem |
| E3 | Formularz | Pole „Kurs” ucina tekst („…Web Designer UI/U”), ma inny brzeg i wcięcie niż reszta | 🟡 | Ten sam komponent `Input` lub `Select`, pełna szerokość |
| E4 | Formularz | 6 pól, „Temat” powtarza „Kurs” | 🟢 | Usunąć „Temat” |
| E5 | CTA „Nie wiesz, który kurs wybrać?” | Dwa numery zwykłym tekstem, numer łamie się w środku | 🟡 | Dwa linki `tel:` w osobnych wierszach |

### F. Dostępność i dotyk

| # | Gdzie | Błąd | Ważność | Poprawka |
|---|---|---|---|---|
| F1 | Stopka, linki kart | Cel dotyku 24–26 px wysokości (zalecane 44) | 🟢 | Wiersze stopki 44 px; cała karta kursu jako link |
| F2 | Paginacja | Nieaktywna strzałka jasnoróżowa na białym — słaby kontrast, wygląda jak zepsuta | 🟢 | Stan `disabled` z `neutral` albo ukryć |
| F3 | Formularz | Pola ok. 40 px wysokości | 🟢 | 44 px |
| F4 | Pasek „Zapisz się” | W ramce statycznej zasłania zdjęcie hero (y=727) | 🟢 | Tylko prezentacja; w prototypie pokazać po przewinięciu hero |

## Kolejność zmian

Zasada: najpierw komponenty, potem akceptacja wzorów, dopiero potem nowe ekrany. Brakujące strony powstaną z tych samych `Section / … / Mobile`, więc błąd zostawiony w komponencie skopiuje się na każdy nowy ekran.

1. **Decyzje (dziś):** D6 — zostaje `7056:22145`; duplikat `7107:48181` ma wklejony hero „Dla firm”. D4 — akceptacja hero kursu na desktopie. Do tego: co znaczy „zaakceptowany ekran” (np. brak 🔴 i 🟡 z tej listy, treść z copy-decku albo oznaczona jako przykład).
2. **Komponenty, 🔴:** A1–A4, A2 (ocena), B1, E1. Jedna poprawka w komponencie naprawia wszystkie ekrany.
3. **Komponenty, 🟡:** C1–C2 (cennik), A5 (ikony), B2–B3, B6, D2–D3 (lista), E2–E3, E5, D1.
4. **Akceptacja 4 wzorów:** Home, Lista kursów krótkich (16 kart = F1), Kurs krótki, Kurs roczny. Zdjęcia (A7) i treść (A8, C5, C7) przy okazji.
5. **Brakujące ekrany według drogi do zapisu:** Jak się zapisać (`/rekrutacja/`, cel każdego „Zapisz się”) → Kontakt → Dofinansowanie → Dla firm (po D7) → O szkole → Kadra → Prace absolwentów → Blog → strony pomocnicze (404, „Dziękujemy”, prawna).
6. **Porządki 🟢** na końcu albo przy okazji ekranu, który i tak ruszasz: D4–D6, F1–F4, C3–C4, C6, nazwa „Home -mobike]”, ramka „Oferta dla firm=” na stronę Deskotop.

## Wykonane 25.11 (błędy 🔴)

Zmiany w komponentach z sekcji „09 Mobile 360 (Home)” i na ekranie `7056:22145`. Sprawdzone na zrzutach.

| # | Co zmieniono |
|---|---|
| A1 | `Carousel / Reviews / Mobile`: 6 zmyślonych opinii (imię, kurs, 1–2 zdania). Na Home nadpisane treści kart zastąpione tymi samymi tekstami |
| A6 | Przy okazji A1: nagłówek opinii na Home „Opinie uczestniczek kursu Web Design” → „Opinie słuchaczy w Google”, jak w komponencie |
| A2 | Ocena w `Section / Hero / Mobile` (Home) i w opiniach: „★★★★★ 4,9 (280+ opinii)”. Wersja „ponad 280 opinii” nie mieści się w wierszu z logo Google na 360 px |
| A3 | `Section / Cards / Mobile` Features, karta „Rozwijasz umiejętności graficzne”: nowy opis |
| A4 | Błąd był w sekcji „Gdzie możesz pracować” (`Section / Career paths / Mobile`, Layout=Cards), nie w narzędziach. Karty: Agencja interaktywna, Software house, Dział marketingu, Własna działalność |
| B1 | Kurs krótki `7056:22145`: „Zapisz się” w hero, programie, u prowadzącej, w cenniku i w banerze na dole; nagłówek banera „Zapisz się na najbliższą edycję kursu”. Przy okazji B5: „Zobacz program” bez myślnika |
| E1 | `Section / Contact / Mobile`: „Pokaż numer telefonu” → „Zadzwoń: +48 504 068 626” (kurs roczny dziedziczy) |

Nie ruszałem duplikatu `7107:48181` (czeka na D6).

### Desktop, 25.11

| # | Co zmieniono |
|---|---|
| A2 | `Section / Hero` Type=Home (strona Sections): „★★★★★ 4,9 (ponad 280 opinii)”, gwiazdki złote, tekst w kolorze ze zmiennej |
| A3 | Opis karty „Rozwijasz umiejętności graficzne” na ekranie O szkole |
| A4 | `Section / Career paths` Layout=Cards: karty miejsc pracy (Agencja reklamowa, Studio 3D, Wydawnictwo i drukarnia, Software house), zgodnie z nagłówkiem komponentu „Gdzie możesz pracować”. Na O szkole nagłówek brzmi „Jakich obszarów grafiki uczymy?”, więc tam karty to kierunki: Grafika 3D, Web design, Grafika DTP, Grafika reklamowa |
| E1 | `Section / Contact` Type=Course i Type=Business: „Zadzwoń: +48 504 068 626” |
| B1 | Bez zmian: desktopowy kurs krótki ma już jedną nazwę „Zapisz się na kurs” |
| A1 | Nie ruszałem: `Carousel / Review track` jest w przebudowie (slide=1 ma już `Card / Review`, slide=2–4 stare karty z „<title>”). Opinie wpisać po przebudowie toru, opis niżej |

Nowe znalezisko: na O szkole w odpiętej ramce `Section / Funding` jest lista 4 kart z kursu Blender („Blender po raz pierwszy”, „Chcesz tworzyć wizualizacje”…). Treść nie pasuje do strony.

## Karuzela opinii — dlaczego karty nie mogą być Fill

Stan `Carousel / Review track` (`7028:16064`) i `Carousel / Review track mobile` (`7035:117050`):

- ramka `track` nie ma auto layoutu (`layoutMode = NONE`). Opcja Fill istnieje tylko dla dzieci ramki z auto layoutem, więc Figma jej nie pokazuje;
- karty stoją w stałych pozycjach, a slajdy 2–4 to ręczne przesunięcie każdej karty o 435 px. Po podmianie karty trzeba ją ustawić ręcznie w każdym wariancie;
- slide=1 ma karty 419 × 240 z odstępem 16, slide=2–4 karty 411 × 252 z odstępem 24, więc przy Smart Animate karty skaczą;
- `viewport` i `track` nie przycinają treści (`clipsContent = false`), więc karty spoza kadru są widoczne.

Fill w poziomie i tak nie zadziała w karuzeli: w poziomym auto layoucie Fill dzieli szerokość toru na wszystkie karty (1280 / 6 ≈ 200 px). Szerokość karty ma być stała, a Fill przydaje się tylko w pionie, żeby karty miały równą wysokość.

Rozwiązanie (wzorzec karuzeli w Figmie, odpowiada `Carousel` z shadcn, czyli Embla, `basis-1/3`):

```
slide=N (auto layout pionowy)
├─ window   — ramka bez auto layoutu, Fill w poziomie, wysokość stała, przycina treść
│  └─ track — auto layout poziomy, odstęp 24, szerokość Hug, wysokość stała;
│             x = −(N−1) × (szerokość karty + 24)
│     └─ Card / Review ×6 — szerokość stała, wysokość Fill
└─ controls
```

1. `track`: włączyć auto layout poziomy, odstęp 24 (zmienna `spacing`), szerokość Hug, wysokość stała (np. 252).
2. Karty: szerokość stała 411 na desktopie ((1280 − 2 × 24) / 3) i 320 na mobile; najlepiej jedna zmienna liczbowa z trybami Desktop / Mobile w `Semantic`. Wysokość Fill.
3. `window`: nowa ramka bez auto layoutu między `viewport` a `track`, Fill w poziomie, przycina treść. Dopiero w niej `track` można przesuwać po osi x.
4. Warianty slide=2…N różnią się tylko x toru (−435, −870…). Karty podmienia się raz, w slide=1, a pozostałe warianty skopiować z niego po zmianie. Przejście w prototypie: Smart Animate.
5. Albo bez wariantów: `window` z przewijaniem poziomym (Prototype → Overflow: Horizontal) i jeden wariant. Prościej, ale strzałki nie działają.

Kolejność: najpierw tor (pkt 1–4), potem wpisanie 6 opinii do `Card / Review` (te same co na mobile), na końcu mobile na `Card / Review`, żeby oba tory miały jedną kartę.

### Wykonane 25.11 (pkt 1–4, desktop i mobile)

| Element | Stan po zmianie |
|---|---|
| `Carousel / Review track` (desktop, 4 slajdy) | `viewport` › `window` (przycina, Fill w poziomie) › `track` (auto layout poziomy, odstęp ze zmiennej `VariableID:3854:16877` = 24, szerokość Hug, wysokość 216) › 6 × `Card / Review` 411 px, wysokość Fill. Przesunięcie toru: 0, −435, −870, −1305. Licznik „1/4”…„4/4” |
| `Carousel / Review track mobile` (6 slajdów) | ta sama budowa, karty 320 px, wysokość 240, przesunięcie co 344 px. Stare karty z ikoną podmienione na `Card / Review`. Warianty „slide=slide5/6” → „slide=5/6” |
| Treść kart | 6 zmyślonych opinii (inicjały, imię, kurs, cytat), te same na desktopie i mobile |
| Prototyp, desktop | strzałki prowadziły do złych slajdów (slajd 2 „wstecz” → slajd 3, „dalej” przewijało do karty). Teraz: „wstecz” → poprzedni, „dalej” → następny, Smart Animate. Mobile było poprawne |
| `Carousel / Reviews` (desktop) | pierwsza karta miała stare nadpisanie rozmiaru 419 × 240 — zresetowane; na Home, O szkole i „Oferta dla firm=” wszystkie karty mają 411 × 216 |
| Home desktop | nagłówek „Opinie uczestniczek kursu Web Design” → „Opinie słuchaczy w Google”, jak na mobile |

Poprawka po zgłoszeniu właściciela („karty na desktopie się nie mieszczą”): tor miał wysokość najdłuższej z wpisanych opinii (216), więc karta z dłuższym tekstem (np. świeża `Card / Review` z tekstem zastępczym, 240) była ucinana przez `window`. Teraz wysokość toru i `window` = najwyższa możliwa karta: opis w `Card / Review` ma już ucinanie po 4 wierszach, więc karta nigdy nie przekracza 240 px. Każda karta ma 240 px (Fill), na desktopie i mobile.

Zmienna (zgoda właściciela 25.11): `Semantic` › `component/carousel/card-width`, Desktop 411, Mobile 320, zakres Width/Height. Szerokość wszystkich kart w obu torach jest do niej przypięta. `Carousel / Review track mobile` ma ustawiony tryb `Semantic` = Mobile (jak inne komponenty `/ Mobile`). W `Carousel / Reviews` (desktop) zresetowane stare nadpisania tekstów kart. Na desktopie pod nagłówkiem opinii jest mały wiersz „Google ★★★★★ Opinie uczestników” bez oceny; tekst „4,9 / 5,0 (ponad 280 opinii)” istnieje w komponencie, ale nie jest widoczny.

## Otwarte pytania

- Czy na stronie głównej pokazywać pojedyncze kursy krótkie, czy tylko kategorie (C5)?
- Skąd „Do 100% pokrycia kosztów” i „Szkoła w rejestrze MEN” — czy szkoła to potwierdza? W kodzie bez źródła nie wolno tego użyć.
