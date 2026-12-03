# Kursy krótki i roczny, mobile — heurystyki Nielsena i zasady University of California

Type: snapshot

Ekrany: „Kurs krótki <wzór> - mobile” (Blender 3D od podstaw, 9 040 px) i „Wzór kursu rocznego - mobile” (Web Designer UI/UX, 12 522 px) na stronie Mobile pliku [PS-Lo-Fi](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi). Stan 25.11.2026, po zmianach odstępów, siatki 4 kolumn i nagłówka 64 px. Tylko odczyt: skrypt sprawdzający warstwy i interakcje prototypu, zrzuty ekranów. W Figmie nic nie zmieniono.

Metoda:
- 10 heurystyk Nielsena w ujęciu [learndesign.pl](https://www.learndesign.pl/blog/10-heurystyk-nielsena-zasady-dobrego-projektowania-ux) (H1–H10 niżej).
- Zasady University of California. Nie ma jednego systemu projektowego dla całego UC; najpełniejszy jest [UCLA Design System v2](https://designsystem.brand.ucla.edu/build/v2.0.0/index.html) (dostępność, przyciski, akordeon, pola formularza, okruszki). Uzupełnione wytycznymi kampusów użytymi wcześniej: UC Davis (linki kotwicowe), UC Riverside (strefy dotyku, przesunięcie przy przyklejonej nawigacji), UCSB (okruszki).
- Tabela priorytetów `ui-ux-pro-max`; skrypt i baza reguł skilla nie są zainstalowane.

Heurystyki: H1 status systemu · H2 zgodność z rzeczywistością · H3 kontrola użytkownika · H4 standardy i spójność · H5 zapobieganie błędom · H6 rozpoznawanie zamiast pamiętania · H7 elastyczność i efektywność · H8 estetyka i umiar · H9 obsługa błędów · H10 pomoc i dokumentacja.

## Wynik w skrócie

| Heurystyka | Kurs krótki | Kurs roczny | Najważniejsze |
|---|---|---|---|
| H1 status | ✗ | ~ | brak terminu i daty końca zapisów w hero; „Zapisz się” nie prowadzi do żadnego kroku |
| H2 rzeczywistość | ~ | ~ | skróty „godz. dyd.”; tekst o urzędzie pracy pod programem |
| H3 kontrola | ✗ | ~ | po „Zapisz się” nie wiadomo, co dalej; na kursie krótkim nie ma formularza |
| H4 spójność | ✗ | ✗ | inna prowadząca niż na desktopie; 5 różnych etykiet przycisku zapisu; nadtytuły |
| H5 zapobieganie błędom | — | ~ | zgoda pod przyciskiem wysyłki; pole „Temat” powtarza „Kurs” |
| H6 rozpoznawanie | ✓ | ✓ | cena i liczba godzin stale widoczne w pasku CTA |
| H7 efektywność | ✗ | ✗ | długie strony bez skrótu do sekcji (kotwice ukryte) |
| H8 umiar | ~ | ~ | 6 przycisków „Zapisz się” obok stałego paska; otwarte FAQ na ok. 720 px |
| H9 obsługa błędów | — | ✗ | brak stanów błędu pól i potwierdzenia wysłania |
| H10 pomoc | ~ | ✓ | FAQ jest; na kursie krótkim „zapytaj sekretariat” bez telefonu i linku |

✓ spełnione · ~ częściowo · ✗ naruszone · — nie dotyczy

## Problemy

| # | Problem | Gdzie | Heurystyka / zasada UC | Waga | Propozycja |
|---|---|---|---|---|---|
| 1 | Przyciski „Zapisz się” mają w prototypie tylko zmianę stanu (najechanie), nie prowadzą do formularza. Na kursie krótkim nie ma sekcji zapisu ani formularza | oba, kurs krótki | H1, H3 | krytyczne | Na kursie krótkim dodać sekcję zapisu (formularz jak na rocznym) albo prowadzić do strony „Jak się zapisać”; wszystkie „Zapisz się” przewijają do formularza |
| 2 | Hero kursu krótkiego: „O najbliższą edycję i dostępność miejsc zapytaj sekretariat” — bez dat. Desktop pokazuje terminy 9, 10 i 16.01 i zapisy do 29.12. Roczny: „Trwa nabór” bez daty końca (desktop: „do 30 września”) | hero, pasek CTA | H1 | wysokie | Termin i koniec zapisów w hero i w pasku CTA, jak na desktopie |
| 3 | Odpowiedź FAQ kursu Blender zawiera punkty programu Web Designera (Figma, WordPress, HTML i CSS). Na rocznym punkt „Uczysz się w małych grupach…” powtarza się dwa razy | FAQ | H2, H8 | wysokie | Poprawić treść odpowiedzi |
| 4 | Prowadząca na mobile: „mgr Anastasiia Dudina”; na desktopie i na stronie szkoły: mgr Karolina Gorączko | kurs krótki, Prowadząca | H4 | wysokie | Treść jak na desktopie |
| 5 | Formularz: zgoda na przetwarzanie danych pod przyciskiem „Wyślij zapytanie o zapis”; pole „Temat” powtarza wybrany „Kurs” (na desktopie ukryte); brak stanów błędu i potwierdzenia wysłania | roczny, Kontakt | H5, H9, H1; UCLA: pole ma etykietę, tekst pomocy i stan błędu | wysokie | Zgoda nad przyciskiem; „Temat” ukryty; warianty pól z błędem i tekstem pomocy pod polem; stan „Dziękujemy, odpowiemy w ciągu…” |
| 6 | Pięć różnych etykiet zapisu: „Zapisz się”, „Zapisz się na kurs”, „Zapis sie” (literówka), „Zapisz się w systemie ratalnym”, „Wyślij zapytanie o zapis” | oba | H4; UCLA: etykieta zrozumiała bez kontekstu | średnie | Jedna etykieta głównego przycisku („Zapisz się na kurs”); przycisk wysyłki „Wyślij zgłoszenie” jak na desktopie; poprawić „Zapis sie” |
| 7 | Na kursie krótkim 6 przycisków „Zapisz się” (hero, program, prowadząca, cennik, baner, pasek CTA) | kurs krótki | H8; UCLA: jeden przycisk główny, reszta drugorzędna | średnie | Główny w hero i cenniku; w programie i przy prowadzącej przycisk drugorzędny albo bez niego, bo pasek CTA jest zawsze widoczny |
| 8 | Pierwsze pytanie FAQ rozwinięte (ok. 720 px) | oba, FAQ | UCLA: akordeon domyślnie zamknięty, jedno pytanie otwarte naraz; na mobile akordeon ma skracać przewijanie | średnie | Wszystkie zamknięte; otwarcie jednego zamyka poprzednie |
| 9 | Strony mają 9 040 i 12 522 px, a kotwice są ukryte (w komponencie 8 linków „Home”) | oba | H6, H7; UC Davis: kotwice oszczędnie, bo przenoszą użytkownika bez ostrzeżenia | średnie | Zwinięty blok „Na tej stronie” pod hero, nieprzyklejony; `scroll-margin-top` w kodzie (decyzja 4 w audycie mobile czeka na zgodę) |
| 10 | Brak okruszków na mobile | oba | UCLA: okruszki nad tytułem przy 3+ poziomach; UCSB: dla serwisów wielopoziomowych | średnie | Link „‹ Kursy krótkie” / „‹ Kursy roczne” nad nadtytułem (decyzja 3 czeka na zgodę) |
| 11 | Linki w stopce mają 24–26 px wysokości | oba, stopka | UCLA i UC Riverside: min. 44 × 44 px | średnie | Strefa dotyku 44 px (`min-h-11`) |
| 12 | „Informacje ogólne. O przyznaniu dofinansowania decyduje urząd pracy.” pod programem i pod FAQ | oba | H2, H8 | drobne | Usunąć z programu; w FAQ tylko przy pytaniu o dofinansowanie |
| 13 | Na rocznym nadtytuł „O szkole” nad „Co potrafisz po kursie” i nad „Gdzie możesz pracować” | roczny | H4 | drobne | „Umiejętności”, „Praca po kursie” |
| 14 | Skróty „16 godz. dyd.”, „200 godz. dyd.”; tytuł karty ceny „Kraków / ul. Kosynierów 15B” (na desktopie „Kurs roczny · online lub Kraków”) | oba | H2, H4 | drobne | „16 godzin zajęć (po 45 min)”; tytuł karty jak na desktopie |
| 15 | Na kursie krótkim „zapytaj sekretariat” bez numeru i linku; kontakt tylko w stopce | kurs krótki | H10, H7 | drobne | Link `tel:` i e-mail przy tekście albo krótka sekcja kontaktu |
| 16 | Cennik rocznego: „Państwowe zaświadczenie MEN”, „Dostęp do nagrań przez 12 miesięcy”, „Konsultacje 1:1” — bez potwierdzenia w materiałach szkoły | roczny, cennik | H2 (zaufanie) | do potwierdzenia | Sprawdzić ze szkołą przed wdrożeniem |

## Co działa

- Pasek CTA z ceną i liczbą godzin jest zawsze widoczny — nie trzeba pamiętać ceny (H1, H6).
- Cena brutto, raty 0% i suma (8 129 zł) podane wprost; „Wystawiamy faktury dla osób prywatnych i firm” (H2).
- Program i FAQ w akordeonach; na rocznym moduły z liczbą godzin (H8, H10).
- Formularz rocznego: etykiety nad polami, przykłady w polach, pola opcjonalne opisane, kurs wybrany z góry (H5; UCLA: każde pole z etykietą).
- Przyciski główne 48 px wysokości, zdjęcia 4:3, wspólne odstępy i siatka (H8; UCLA: 44 × 44).

## Kolejność poprawek

1. Droga zapisu: gdzie prowadzi „Zapisz się”, formularz na kursie krótkim (1).
2. Status: terminy i koniec zapisów w hero i pasku CTA (2).
3. Treść: FAQ, prowadząca, literówka, tekst o urzędzie pracy, nadtytuły (3, 4, 6, 12, 13).
4. Formularz: zgoda, „Temat”, stany błędu i potwierdzenia (5).
5. Przyciski: jedna etykieta, mniej powtórzeń, strefy dotyku w stopce (6, 7, 11).
6. Nawigacja po stronie: akordeony zamknięte, „Na tej stronie”, link wstecz (8, 9, 10).
7. Drobne i do potwierdzenia (14, 15, 16).

## Stan poprawek

- Pkt 1 (25.11): na kursie krótkim (mobile) po FAQ dodany formularz zapisu (`Section / Contact / Mobile`) z treścią z copy-decku: „Zapisz się: Blender 3D od podstaw, 9.01.2027”, pola Kurs, Imię i nazwisko, E-mail, Telefon, Termin (9, 10 i 16 stycznia 2027 · online), Dodatkowe informacje (opcjonalnie), przycisk „Wyślij zgłoszenie”. Wszystkie przyciski „Zapisz się” na obu stronach (6 na kursie krótkim, 4 na rocznym, także w pasku CTA) przewijają w prototypie do formularza; stan po najechaniu zachowany.
- Pkt 2 (25.11): kurs krótki — odznaki „Najbliższy termin: 9.01.2027” i „Online na żywo · 3 dni”, pod przyciskami „Zajęcia 9, 10 i 16.01.2027 od 9:00. Zgłoszenia i wpłaty do 29.12.2026.”, pasek CTA „880 zł brutto · 9.01.2027 · zapisy do 29.12”. Przy okazji cena 870 → 880 zł i 16 → 14 godzin w pasku dowodów i cenniku (dane ze strony szkoły, decyzja z 25.11). Kurs roczny — odznaka „Nabór 2026/27 · do 30 września”, tekst pod przyciskami z datą końca naboru, pasek CTA „Nabór do 30.09 · 11 rat 0%”. Treści jak na desktopie.
- Baner „Zrób pierwszy krok w Blenderze” pod formularzem ukryty przez właściciela. Desktop kursu krótkiego nadal nie ma formularza.

## Źródła

- [10 heurystyk Nielsena — learndesign.pl](https://www.learndesign.pl/blog/10-heurystyk-nielsena-zasady-dobrego-projektowania-ux)
- [UCLA Design System v2 — dostępność](https://designsystem.brand.ucla.edu/build/v2.0.0-beta.2/docs/resources/accessibility.html)
- [UCLA — przyciski](https://designsystem.brand.ucla.edu/build/v2.0.0/docs/components/buttons.html)
- [UCLA — akordeon](https://designsystem.brand.ucla.edu/build/v2.0.0/docs/components/accordion.html)
- [UCLA — pole tekstowe](https://designsystem.brand.ucla.edu/build/v2.0.0/docs/components/text-field.html)
- [UCLA — okruszki](https://designsystem.brand.ucla.edu/build/v2.0.0/docs/components/breadcrumbs.html)
- [UC Davis — linki kotwicowe](https://communicationsguide.ucdavis.edu/departments/web/accessibility)
- [UC Riverside — strefy dotyku](https://accessibility.ucr.edu/digital-accessibility/websites)
- [UCSB — okruszki](https://webtheme.brand.ucsb.edu/docs/content-editors/breadcrumbs)
