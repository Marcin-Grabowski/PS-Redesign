# Kurs roczny, desktop — przegląd i poprawki

Type: snapshot

Ekran: „Wzór kursu rocznego” na przykładzie Web Designer UI/UX ([link](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6655-56172)), desktop 1440. Stan 25.11.2026: odczyt warstw i zrzut, potem poprawki 1–5 za zgodą właściciela. Mobile pominięty — dostosowuje się go po akceptacji hero na desktopie (D4, decyzja z 24.11). Poprzedni audyt: [2026-11-23-audit-kurs-roczny.md](2026-11-23-audit-kurs-roczny.md). Metoda: tabela priorytetów `ui-ux-pro-max` (baza reguł skilla nie jest zainstalowana) i zasady strony nastawionej na zapis.

## Poprawione od 23.11 (przed tym przeglądem)

- Karty „Gdzie możesz pracować?” mają stanowiska (web designer, projektant UI, grafik do internetu, freelancer) zamiast „miejsce”.
- Nie ma kotwicy „Prowadząca” bez sekcji; nadtytuły sekcji zgadzają się z kotwicami.
- Kroki zapisu zgodne z `PRODUCT.md`: formularz → dokumenty → rozmowa → opłata na 1. zajęciach.
- Cena w hero, cenniku i FAQ jest ta sama (decyzja z 24.11).
- Karta ceny ma tytuł „Kurs roczny · online lub Kraków” zamiast adresu.
- Okruszki od „Strona główna”; „Zobacz program” zamiast „Zobacz program źródłowy”; przycisk dofinansowania drugorzędny.
- Godziny modułów sumują się do 200; wszystkie teksty mają styl typografii.

## Błędy znalezione 25.11

| # | Problem | Waga | Stan |
|---|---|---|---|
| 1 | Odznaka „Nabór 2027 · do 30 września” — niejasny rok naboru (copy-deck: 2026/27) | ważne | poprawione: „Nabór 2026/27 · do 30 września” |
| 2 | Formularz: nagłówek „Zapisz się…”, przycisk „Zapytaj o zapis”, opis „Zapytaj o termin i czesne” mimo ceny na stronie; „Zadzwoń” i wysyłka to dwa główne przyciski | ważne | poprawione: przycisk „Wyślij zgłoszenie”, nowy opis, „Zadzwoń” drugorzędny |
| 3 | Pole „Temat” powtarza „Kurs”; zgoda RODO pod przyciskiem | ważne | „Temat” ukryte; zgoda — zmiana w `Section / Contact` (wszystkie strony), czeka na zgodę |
| 4 | Karta dofinansowania z dużym różowym nagłówkiem wygląda jak drugi plan cenowy | ważne | poprawione: nagłówek w stylu `subtitle/medium`, kolor jak w karcie ceny |
| 5 | Brak przycisku zapisu pod krokami „Jak zapisać się na kurs roczny?” | ważne | poprawione: „Zapisz się na kurs”, w prototypie przewija do formularza |
| 6 | „Razem 8 129 zł” ok. 12 px w hero i cenniku | drobne | otwarte — propozycja: 14–16 px |
| 7 | Wszystkie 4 pytania FAQ rozwinięte | drobne | otwarte — rozwinięte tylko pierwsze |
| 8 | „Narzędzia” powtarzają „Czego nauczysz się” (Figma, WordPress, Webflow, HTML i CSS) | drobne | otwarte — połączyć sekcje |
| 9 | To samo zdjęcie w „Umiejętnościach” i „Ścieżkach zawodowych”; w hero laptop z kodem zamiast makiety interfejsu | drobne | otwarte |
| 10 | Nadtytuł formularza jako różowa odznaka, pozostałe jako tekst; opis pod nagłówkiem formularza wyrównany do lewej, nagłówek wyśrodkowany | drobne | otwarte |
| 11 | Stopka: „Formularz zapisu” i „RODO”, których nie ma w mapie strony | drobne | otwarte — zmiana w `Section / Footer` (wszystkie strony) |

## Program kursu (25.11)

Sekcję „Program Web Designer UI/UX” wypełniono programem z [publishingschool.pl/web-design/](https://publishingschool.pl/web-design/) (na stronie oznaczony „na rok 2025/26”): opis „200 godzin dydaktycznych w 7 modułach. Zajęcia w soboty i niedziele, dwa razy w miesiącu.”, tytuły 7 modułów i ich opisy dosłownie (poprawiona tylko pisownia), w module 4 podział godzin Photoshop 11 · Illustrator 11 · After Effects 16. Otwarty tylko pierwszy moduł.

- W module 1 zostało „tworzenie interaktywnego prototypu w Adobe XD”, jak na stronie szkoły, choć reszta programu mówi o Figmie — do decyzji.
- Forma zajęć ze strony szkoły („ćwiczenia koncepcyjne”, „komputery”) nie została przeniesiona.
- Mobile bez zmian (po D4).
- Na stronie szkoły jest komunikat, że w 2026/27 nie ma kursów rocznych; właściciel zdecydował, że w makiecie nabór jest otwarty ([decisions.md](../decisions.md)).

## Czeka na właściciela lub szkołę

- Opinie i prace absolwentów (decyzja z 24.11: na koniec).
- Dowody zaufania: od 1998, rejestr 277460, Orły Edukacji.
- Prowadzący kierunku (na stronie nie ma sekcji kadry).
- FAQ: „pożyczka nieoprocentowana” i „bon szkoleniowy” — do potwierdzenia.
- `krystyna@` czy `sekretariat@` (D5).
