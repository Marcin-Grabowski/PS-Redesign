# Audyt strony kursu rocznego — desktop i mobile (zweryfikowany)

Type: snapshot

Ekrany w [PS-Lo-Fi](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi):
- desktop: „Wzór kursu rocznego” (`6655:56172`, 1440 × 8348);
- mobile: „Wzór kursu rocznego - mobile” (`7056:24378`, 360 × 13 557).

Każdy punkt sprawdzony w pliku 23.11.2026, na odczycie warstw (teksty, warianty, rozmiary). Punkty odniesienia: `PRODUCT.md`, `docs/strategy/copy-deck.md` („Kurs roczny (Szablon A)”). Wcześniejsza wersja: [archiwum](../archive/2026-11-23-audit-kurs-roczny-v1.md). Nic w Figmie nie zmieniono.

## Zmiany względem pierwszej wersji

- **Prowadząca:** sekcja `Section / Media split / Instructor` (`6961:36545`) istnieje, ale stoi na ekranie **Kurs krótki <wzór>**. Na stronie kursu rocznego jej nie ma, a menu kotwic ma pozycję „Prowadząca”. Problem zostaje.
- **Dowody zaufania:** MEN i RIS są wymienione w cenniku. Brakuje tylko rejestru nr 277460, „od 1998”, Orłów Edukacji i statusu słuchacza (ZUS, KRUS). Punkt przeniesiony do P2.
- **Rytm zjazdów:** jest w opisie hero („co drugi weekend”).
- **Nowy błąd:** na mobile menu kotwic pokazuje 3 dodatkowe zakładki „Home”. Usunięty punkt: „menu kotwic nie przykleja się na mobile” (nie da się tego sprawdzić odczytem pliku).

## P1 — psuje stronę albo wprowadza w błąd

| # | Problem | Gdzie | Stan w pliku | Poprawka |
|---|---|---|---|---|
| 1 | Teksty zastępcze w kartach „Gdzie możesz pracować” | obie | 4 karty: „miesjce” ×1, „miejsce” ×3, pod spodem „interfejsy i prototypy” | Wpisać 4 stanowiska albo usunąć sekcję. |
| 2 | Kotwica „Prowadząca” bez sekcji | obie | brak sekcji Instructor na stronie | Wstawić `Section / Media split / Instructor` (desktop) i `… / Instructor / Mobile` z kadrą kierunku z copy-deck. Albo usunąć kotwicę. |
| 3 | Menu kotwic na mobile: 3 zakładki „Home” | mobile (też Kurs krótki - mobile) | zakładki: Dla kogo, Umiejętności, Program, Prowadząca, Cena, FAQ, Home, Home, Home | Ukryć linki 7–9, jak na desktopie. Błąd powstał przy składaniu makiet mobile. |
| 4 | Sprzeczne informacje o cenie | obie (na mobile w zwiniętym pytaniu FAQ) | cennik: „739 zł / miesiąc”, „Całość: 8 129 zł”; FAQ: „Aktualną cenę… potwierdzisz w sekretariacie” | Zostawić jedną wersję. Copy-deck: cen kursów rocznych nie ma na stronie szkoły. |
| 5 | „Do 100% pokrycia kosztów” bez zastrzeżenia obok | obie | zastrzeżenie (12 px) tylko pod nagłówkiem FAQ | Dodać linię zastrzeżenia pod kwotą (`PRODUCT.md`: informacje o dofinansowaniu wymagają zastrzeżenia). |

## P2 — osłabia decyzję o zapisie

| # | Problem | Gdzie | Stan w pliku | Poprawka |
|---|---|---|---|---|
| 6 | W pierwszym ekranie brakuje ceny, czasu trwania i wielkości grupy | obie | hero: „Kurs roczny”, „Trwa nabór” (bez roku); pasek: 200 godz., od podstaw, na żywo, dyplom | Pasek pod hero jak proof-bar z copy-deck: cena · forma · zjazdy · wrzesień–czerwiec · 10–12 osób. Odznaka: „Nabór 2026/27 trwa”. |
| 7 | Brakuje części dowodów zaufania z pozycjonowania | obie | są MEN i RIS (w cenniku); nie ma: rejestr 277460, od 1998, Orły Edukacji, status słuchacza | Jedna linia dowodów pod paskiem (copy-deck). |
| 8 | Przyciski główne obok siebie z tą samą wagą | obie | cennik: „Zapisz się w systemie ratalnym” i „Zapytaj o pomoc w dofinansowaniu” (oba `primary`); kontakt: „Pokaż numer telefonu” i „Wyślij zapytanie o zapis” (oba `primary`) | Na sekcję jeden `primary`. Pomoc w dofinansowaniu jako `secondary`, telefon jako link. |
| 9 | Cena całkowita drobnym drukiem | obie | „Całość: 8 129 zł” 12 px pod „739 zł / miesiąc” 40 px (mobile 30 px) | Kwota całkowita co najmniej 16 px, w osobnej linii. |
| 10 | Adres jako tytuł karty ceny | obie | „Kraków / ul. Kosynierów 15B” nad ceną, a lead mówi, że cena jest ta sama online i stacjonarnie | Tytuł karty „Raty 0%” (to oznaczenie już jest nad adresem), adres usunąć. |
| 11 | Brak opinii i prac absolwentów | obie | na stronie nie ma `Carousel / Reviews` ani galerii; copy-deck przewiduje „prace absolwentów” | Dodać opinie przy cenniku (w makiecie mogą być zmyślone) i 3–6 prac. |
| 12 | Nadtytuły nie pasują do sekcji | obie | „O szkole” nad „Co potrafisz po kursie” i nad „Gdzie możesz pracować” | „Umiejętności” (zgodnie z kotwicą) i „Praca po kursie”. |
| 13 | Kroki zapisu niezgodne z procesem | obie | makieta: wybierz formę → formularz → rozmowa → potwierdź udział; `PRODUCT.md`: formularz → dokumenty ze zdjęciami → rozmowa → opłata startowa na 1. zajęciach | Przepisać kroki według `PRODUCT.md`. |
| 14 | Strona mobile bardzo długa | mobile | 13 557 px (ok. 17 ekranów 800 px); cena od 7105 px, formularz od 11 547 px | Pasek zapisu na dole jest i działa. Skrócić: „Narzędzia” jako przewijany tor, FAQ do 4 pytań, połączyć „Co potrafisz” z „Narzędziami”. |

## P3 — porządki

| # | Problem | Gdzie | Stan w pliku | Poprawka |
|---|---|---|---|---|
| 15 | Linki w stopce mobile poniżej 44 px | mobile | 10 linków po 26 px, 1 po 24 px | Padding pionowy 9–10 px w linkach `Footer / Link Group`. |
| 16 | Okruszki po angielsku | desktop | „Home” (14 px) | „Strona główna”. |
| 17 | „O nas” w nagłówku, „O szkole” w stopce | obie | oba warianty w pliku | Jedna nazwa: „O szkole” (site-architecture.md). |
| 18 | Teksty bez stylu typografii | obie | desktop 19 / 181, mobile 20 / 176 | Podpiąć style. |
| 19 | Żargon w przycisku | obie | „Zobacz program źródłowy” | „Pobierz program (PDF)”. |

## Zweryfikowane jako w porządku

- „Zapisz się na kurs” jest w hero na obu wersjach, a na mobile dochodzi przyklejony pasek „739 zł / miesiąc · Zapisz się” (nagłówek i pasek są przypięte).
- Przyciski, zakładki i strzałki na mobile mają co najmniej 44 px. Wyjątkiem są tylko linki w stopce (punkt 15).
- Na mobile nie ma tekstów mniejszych niż 12 px.
- Na jednolitym tle kontrast tekstu spełnia 4,5:1 (gradientów i zdjęć nie mierzono).
- Dofinansowanie stoi obok ceny.

## Do potwierdzenia u szkoły

- cena 739 zł / 8 129 zł;
- „do 100%” dofinansowania;
- aktualna kadra kierunku Web Designer UI/UX.
