# Audyt strony kursu rocznego — desktop i mobile

Type: archive
Superseded by: docs/audits/2026-11-23-audit-kurs-roczny.md

Ekrany w [PS-Lo-Fi](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi):
- desktop: „Wzór kursu rocznego” (`6655:56172`, 1440 × 8348);
- mobile: „Wzór kursu rocznego - mobile” (`7056:24378`, 360 × 13 557).

Stan na 23.11.2026. Punkty odniesienia: `PRODUCT.md` (cel, obawy użytkowników, zasady), `docs/strategy/copy-deck.md` (specyfikacja „Kurs roczny (Szablon A)”). Nic w Figmie nie zmieniono.

## Wniosek

Struktura i komponenty są w porządku. Słabsza jest treść, która ma przekonać do zapisu:
- nad zgięciem brakuje ceny, terminu i czasu trwania;
- nie ma dowodów zaufania, które `PRODUCT.md` nazywa filarem pozycjonowania (rejestr, staż, status słuchacza);
- sekcja „Gdzie możesz pracować” ma teksty zastępcze;
- nie ma kadry i prac absolwentów, chociaż menu kotwic odsyła do „Prowadząca”.

Na mobile strona ma ok. 17 ekranów długości, a cena pojawia się dopiero na 9. ekranie.

## P1 — blokuje zapis albo wprowadza w błąd

| # | Problem | Gdzie | Dowód | Poprawka |
|---|---|---|---|---|
| 1 | Teksty zastępcze w „Gdzie możesz pracować” | obie | 4 karty „miejsce / interfejsy i prototypy”, raz literówka „miesjce” | Wpisać 4 stanowiska, np. web designer, projektant UI, grafik www, twórca stron WordPress. Albo usunąć sekcję. |
| 2 | Menu kotwic ma pozycję „Prowadząca”, a na stronie nie ma kadry | obie | kotwice: Dla kogo, Umiejętności, Program, Prowadząca, Cena, FAQ | Dodać sekcję „Kadra kierunku” (copy-deck podaje 4 osoby), albo usunąć kotwicę. |
| 3 | Sprzeczność w sprawie ceny | obie | Cennik: „739 zł / miesiąc, całość 8 129 zł”. FAQ: „Aktualną cenę… potwierdzisz w sekretariacie”. | Zostawić jedną wersję. Copy-deck mówi, że cen kursów rocznych nie ma na stronie szkoły, więc kwotę trzeba oznaczyć jako przykładową albo potwierdzić u szkoły. |
| 4 | „Do 100% pokrycia kosztów” bez zastrzeżenia obok | obie | zastrzeżenie „O przyznaniu decyduje urząd pracy” jest dopiero w FAQ | Dopisać pod kwotą jedną linię zastrzeżenia (wymóg z `PRODUCT.md`). |
| 5 | W pierwszym ekranie brakuje informacji, od których zależy kliknięcie | obie | Hero: nazwa, opis, „Trwa nabór” bez roku. Pasek pod hero: 200 godz., od podstaw, na żywo, dyplom. Brakuje ceny, czasu trwania (wrzesień–czerwiec), rytmu zjazdów i wielkości grupy. | Zamienić pasek wyróżników na proof-bar z copy-deck: cena · forma · zjazdy · czas trwania · grupa. W odznace: „Nabór 2026/27 trwa”. |
| 6 | Brak dowodów zaufania z pozycjonowania | obie | brak: rejestr 277460, RIS, „od 1998”, Orły Edukacji, status słuchacza (ZUS, KRUS) | Dodać jedną linię dowodów pod proof-barem, jak w copy-deck. |

## P2 — osłabia konwersję i czytelność

| # | Problem | Gdzie | Dowód | Poprawka |
|---|---|---|---|---|
| 7 | Za dużo głównych przycisków | obie | 6 przycisków `primary`. W cenniku dwa obok siebie („Zapisz się w systemie ratalnym”, „Zapytaj o pomoc w dofinansowaniu”). W kontakcie „Pokaż numer telefonu” stoi nad formularzem i ma tę samą wagę co „Wyślij”. | Na sekcję jeden przycisk `primary`, reszta `secondary`. „Pokaż numer telefonu” zamienić na link. |
| 8 | Cena całkowita wygląda jak drobny dopisek | desktop | „Całość: 8 129 zł” 11–12 px pod „739 zł / miesiąc” | Podać obie kwoty tą samą wielkością albo dać płatność jednorazową jako drugą opcję (komponent ma już wariant `One-time payment`). |
| 9 | Etykieta „Kraków / ul. Kosynierów 15B” nad ceną | obie | w karcie raty wygląda jak tytuł | Dać jako tytuł „Raty 0%”, a adres usunąć: cena jest taka sama online i stacjonarnie. |
| 10 | Brak opinii i prac absolwentów | obie | copy-deck przewiduje „prace absolwentów” po kadrze. Na stronie nie ma opinii ani galerii. | Dodać karuzelę opinii (`Carousel / Reviews`) przy cenniku i 3–6 prac (`Section / List / Gallery`). W makiecie opinie mogą być zmyślone (decyzja z 30.10.2026). |
| 11 | Złe nadtytuły | obie | „O szkole” nad „Co potrafisz po kursie” i nad „Gdzie możesz pracować” | „Umiejętności” i „Praca po kursie”, zgodnie z kotwicami. |
| 12 | Kroki zapisu niezgodne z procesem szkoły | obie | Makieta: forma → formularz → rozmowa → potwierdzenie. `PRODUCT.md`: formularz → dokumenty ze zdjęciami → rozmowa → opłata startowa na 1. zajęciach. | Przepisać 4 kroki według `PRODUCT.md`. |
| 13 | Długość strony na mobile | mobile | 13 557 px (ok. 17 ekranów 800 px). Cena od 7105 px, formularz od 11 547 px. | Pasek zapisu na dole łagodzi problem. Skrócić: „Narzędzia” jako przewijany tor zamiast 6 kart, program zwinięty w całości, w FAQ 4 pytania. |
| 14 | Kolejność sekcji inna niż w specyfikacji | obie | copy-deck: hero → proof-bar → kotwice → dla kogo → program → kadra → prace → cena → dofinansowanie → kroki → FAQ → formularz. W makiecie przed programem jest „Co potrafisz”, a po nim „Narzędzia” i „Gdzie możesz pracować”. | Połączyć „Co potrafisz” i „Narzędzia” w jedną sekcję albo przenieść je za program. Kadra i prace przed ceną. |

## P3 — porządki

| # | Problem | Gdzie | Dowód | Poprawka |
|---|---|---|---|---|
| 15 | Linki w stopce mobile za małe do dotyku | mobile | 11 linków ma 26 px wysokości (minimum 44 px) | W `Footer / Link Group` i linkach stopki padding pionowy 9 px (26 → 44). |
| 16 | Okruszki po angielsku | desktop | „Home” | „Strona główna”, jak w copy-deck. |
| 17 | „O nas” w nagłówku, „O szkole” w stopce | obie | site-architecture.md, uwaga 1 | Jedna nazwa: „O szkole”. |
| 18 | Teksty bez stylu typografii | desktop | 19 z 181 | Podpiąć style, inaczej nie skalują się w trybie Mobile. |
| 19 | „Zobacz program źródłowy” | obie | żargon | „Pobierz program (PDF)”. |
| 20 | Menu kotwic nie przykleja się na mobile | mobile | sticky trzeba ustawić ręcznie w zakładce Prototype | Zaznaczyć „Sticky” w instancji menu. |

## Co działa

- Hero ma główny przycisk „Zapisz się na kurs” w pierwszym ekranie na obu wersjach. Na mobile przyciski są na całą szerokość.
- Program to akordeon z godzinami dla każdego modułu: konkretnie i bez ściany tekstu.
- Dofinansowanie stoi obok ceny (zasada 3 z `PRODUCT.md`).
- Mobile ma przyklejony pasek „739 zł / miesiąc · Zapisz się”, przewijane menu kotwic i karty jedna pod drugą. W sekcjach nic nie wychodzi poza 360 px.
- Na tle jednolitym kontrast tekstu spełnia 4,5:1 (kontrastu na gradientach i zdjęciach nie mierzyłem).
- Przyciski i zakładki na mobile mają co najmniej 48 px wysokości.

## Kolejność prac

1. Treść, ok. 1 dzień: punkty 1, 3, 4, 9, 11, 12, 16, 19.
2. Proof-bar i dowody zaufania, ok. 0,5 dnia: 5, 6.
3. Kadra i prace absolwentów, ok. 1 dzień: 2, 10, 14.
4. Hierarchia przycisków i cena całkowita, ok. 0,5 dnia: 7, 8.
5. Mobile, ok. 0,5 dnia: 13, 15, 20.

## Otwarte pytania

- Czy 739 zł / 8 129 zł to cena potwierdzona przez szkołę, czy przykład do makiety?
- Czy „do 100%” jest potwierdzone przez szkołę, czy to maksimum teoretyczne?
- Kadra kierunku: czy osoby z copy-deck są aktualne?
