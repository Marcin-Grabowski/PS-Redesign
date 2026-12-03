# Audyt przed oddaniem projektu

Type: snapshot

Plik PS-Hi-Fi (`KEeYXa2v9EHcMh95C4xxpc`), stan na 28.11.2026. Sprawdzone: 13 ekranów desktop (sekcja „Dekstop 1440px” + Blog) i 6 ekranów mobile (sekcja „Mobile 360”), według checklisty przekazania z `Koniec.md`. Metoda: odczyt warstw przez API Figmy (teksty, instancje, zmienne, style, interakcje, statusy Dev Mode) i zrzuty ekranu. Ustawienia, których nie da się potwierdzić bez klikania prototypu, oznaczone „do sprawdzenia”.

Priorytety: **P0** blokuje przekazanie, **P1** utrudnia wdrożenie, **P2** porządek.

## 1. Poprawione w tym audycie

| Ramka | Problem | Poprawka |
|---|---|---|
| Home, Kurs roczny – `Section / Contact` Type=Course (`7605:200371`, w komponencie) | Etykieta pola kursu „??????” | Etykieta „Kurs” w komponencie; oba ekrany dziedziczą |
| Rekrutacja (`3873:19195`), krok 02 | Placeholder `{e-mail zapisów}` | `krystyna@publishingschool.pl`, jak na publishingschool.pl/rekrutacja/ — **do potwierdzenia (D5)** |
| Blog – lista (`5963:25309`) | Okruszki „Strona główna › Link 01 › Blog” | „Strona główna › Blog” |
| Artykuł na bloga (`5385:23302`) | Okruszki „… › Linki 02 › Artykuł” | „Strona główna › Blog › Dlaczego design system to za mało bez dobrego UX” |
| Blog – lista | Dwie identyczne karty „Web Designer UI/UX” | Druga karta: „Grafika 3D — Modelowanie, animacja i wizualizacje w Blenderze. Od podstaw do portfolio.” |
| Kurs krótki – wzór, sekcja prowadzącej | Dwa takie same punkty listy | Drugi punkt: „Pracujesz w Blenderze razem z prowadzącą, na żywo przez Jitsi. Nie musisz zakładać konta.” (fakt z copy-decku) |
| Dofinansowanie mobile (`7328:23864`), ścieżki finansowania | 4 odpowiedzi = domyślne zdanie o KFS; pozycje `<title> • <hours>` i „Online czy w Krakowie” | Treści 4 ścieżek z copy-decku; pozycje 5–6 to teraz „Sponsor” i „Koszty firmy” (treść w copy-decku, w makiecie zwinięte) |
| Dofinansowanie mobile, FAQ | Odpowiedź „Czy szkoła gwarantuje…” = zdanie o KFS | „Nie. O pieniądzach decyduje urząd pracy, pracodawca albo instytucja, która udziela pożyczki…” |
| `Section / School intro / Mobile` (`7017:91955`, komponent) | Punkty listy o stałej szerokości 588 px wychodziły poza ekran 360 | Punkty i etykiety: Fill container + zawijanie |
| lista kursów → Kurs krótki (desktop i mobile) | Prototyp nie prowadził z listy do strony kursu | 6 linków „Zobacz program” → kurs krótki (desktop i mobile); „Zobacz kursy roczne” (mobile) → wzór kursu rocznego |
| Kurs krótki – wzór, menu kotwic | Kotwice nie przewijały | Dla kogo, Program, Cena i organizacja, FAQ przewijają do sekcji |
| Punkty startowe prototypu | Tylko „Flow 1” (Home), na mobile brak | Desktop: „Zapis — lista kursów → kurs krótki”. Mobile: „Home — mobile”, „Zapis — lista kursów krótkich → kurs (mobile)” |

## 2. Do zrobienia przed przekazaniem

| # | Ramka | Problem | Wpływ na użytkownika / wdrożenie | Priorytet | Poprawka |
|---|---|---|---|---|---|
| 1 | Kurs krótki – wzór (`6511:50443`) | Na stronie nie ma formularza zapisu; ścieżka „Program → Zapis” kończy się na przycisku | Kandydat nie może się zapisać z poziomu kursu | P0 | Dodać sekcję z `Contact form` type=course-short (komponent gotowy, `7518:20900`) i podpiąć do niej „Zapisz się” |
| 2 | Brak wersji mobile: Kontakt, O nas, Kadra, Galeria, Dla firm, Blog – lista, Artykuł | Plan F3, F8–F15 niewykonany | Deweloper nie ma wzoru 360 px dla 7 stron | P0 | Zbudować z istniejących komponentów `… / Mobile` albo wpisać do przekazania, że strony skalują się wg wzorów sekcji |
| 3 | Wszystkie ekrany | Żaden ekran nie ma statusu Ready for dev | Deweloper nie wie, które ekrany są zatwierdzone | P0 | Właściciel oznacza zatwierdzone ekrany (Dev Mode → Ready for dev); otwarte kwestie z osobą odpowiedzialną |
| 4 | 13 ekranów desktop, `Header / Desktop` | Nagłówek nie jest przypięty przy przewijaniu (brak fixed), wbrew decyzji z 24.11 | W prototypie „Zapisz się” znika po przewinięciu | P1 | Ustawić nagłówek jako fixed na wszystkich ekranach; na mobile sprawdzić `Sticky CTA / Mobile` na stronach kursów (do sprawdzenia) |
| 5 | Blog – lista, Artykuł | Inny nagłówek (`Section / Header/Desktop/None`) niż na pozostałych 11 ekranach | Niespójna nawigacja | P1 | Podmienić na `Header / Desktop` |
| 6 | Desktop | 23 sekcje to ramki, nie instancje: Home 2, Kurs krótki 2, Kurs roczny 4, Dla firm 2, Rekrutacja 2, Dofinansowanie 1, O nas 5, Kadra 1, Kontakt 2, Blog 1, Artykuł 1 | Zmiany w komponentach nie dotrą do tych sekcji | P1 | Podmienić na instancje (lista ramek: [audyt 23.11](2026-11-23-desktop-frames.md)) albo opisać jako jednorazowe |
| 7 | Kontakt (24 teksty, 4 kolory), Artykuł (12 tekstów), Kurs roczny (2 teksty), O nas i Kadra (po 1 kolorze) | Teksty bez stylu i kolory spoza zmiennych | Wartości do zgadywania przy wdrożeniu | P1 | Podpiąć style tekstu i zmienne `Semantic` |
| 8 | `Section / Contact` Course / Business | Formularze nie korzystają jeszcze z `Contact form` | Dwa wzory formularza w makiecie | P1 | Podmienić na `Contact form` (course-annual, business) — wymaga przejrzenia nadpisań na ekranach |
| 9 | `Accordion / Item`, `Section / Funding / Panel` | Brak stanu fokusu (akordeon), fokus zakładek do sprawdzenia | Obsługa klawiaturą niewidoczna (checklista pkt 4) | P1 | Dodać `state=focus` |
| 10 | `Select` | 32 px wysokości, Input 44 px (opis Selecta mówi 44) | Nierówne pola w formularzach | P1 | Wyrównać Select do 44 px |
| 11 | Dofinansowanie mobile, ścieżki | 4 pozycje otwarte naraz | Długa ściana tekstu | P2 | Otwarta tylko pierwsza |
| 12 | Kurs krótki mobile | To samo zastrzeżenie w dwóch akordeonach | Powtórzenie | P2 | Zostawić w jednym |
| 13 | Galeria | Żaden ekran nie prowadzi do Galerii przyciskiem (może przez mega menu — do sprawdzenia) | Strona może być nieosiągalna w prototypie | P2 | Podpiąć link z O nas / stopki |
| 14 | Dla firm (2), O nas (3), Kontakt (1) | Ukryte sekcje na najwyższym poziomie ekranu | Deweloper nie wie, czy je wdrażać | P2 | Usunąć albo opisać przy ramce |

## 3. Porządek w pliku (wymaga zatwierdzonej listy do usunięcia)

Na stronie „Deskotop” poza ekranami leżą: `Section / Text + accordion` ×2 (`7501:125477`, `7501:124860`), `Section / List / Courses` (`7442:93456`), `Section / Social proof` (`6903:39563`), `Section / Anchor nav` (`6511:53974`), `Breadcrumb` (`6785:28756`), `Carousel / Lightbox` (`7442:118176`), komponent `new` (`7442:121485`); w sekcji ekranów: ramka „Facebook logo” (`7512:150356`) i „Design review — Home” (`7558:42572`); na Mobile „Design review — Home -mobile” (`7558:42573`). Propozycja: przenieść do sekcji „Archiwum”, nie usuwać bez zgody.

Nazwy: strona „Deskotop” → „Desktop”, sekcja „Dekstop 1440px” → „Desktop 1440”; ekrany według wzoru „Strona / Urządzenie” z `Koniec.md`, np. „Kurs krótki / Desktop” (dziś „Kurs krótki -wzór”, „lista kursów”, „Home -mobile”); jedna nazwa „Jak się zapisać” zamiast „Rekrutacja”.

## 4. Checklista z `Koniec.md`

| Obszar | Stan |
|---|---|
| 1. Porządek w pliku | częściowo — luźne elementy i niespójne nazwy (sekcja 3) |
| 2. Style i komponenty | częściowo — 23 ramki zamiast instancji, teksty bez stylu na Kontakcie i Artykule; stany nawigacji current/open/focus do sprawdzenia |
| 3. Responsywność | częściowo — 6 z 13 stron ma mobile; nagłówek nie jest fixed |
| 4. Prototyp i dostępność | częściowo — ścieżka lista → kurs działa po poprawkach, brak formularza na kursie krótkim; formularz ma etykiety, błędy i potwierdzenie (`Contact form`); brak fokusu w akordeonie |
| 5. Przekazanie | nie — brak statusów Ready for dev i osób odpowiedzialnych za otwarte kwestie |

## 5. Otwarte pytania o treść

1. Adres do zgłoszeń: krystyna@ czy sekretariat@ (D5) — wpisany krystyna@ jak na stronie szkoły.
2. „Nabór 2026/27 · do 30 września” — w listopadzie 2026 termin minął; czy chodzi o 2027/28?
3. Czego dotyczy rozmowa wstępna i czy może skończyć się odmową.
4. Wysokość opłaty startowej i liczba rat.
5. Czy szkoła trzyma miejsce do decyzji urzędu pracy.
6. Telefon na stronie Kontakt: wymagany w kodzie (`contact-form.tsx`), opcjonalny w copy-decku i makiecie.
