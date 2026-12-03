# Architektura stron — przegląd sekcji

Type: snapshot

Plik Figma `KEeYXa2v9EHcMh95C4xxpc`, stan na 29.11.2026. Sprawdzono 11 ekranów desktop z sekcji „Dekstop 1440px” i 6 ekranów mobile z sekcji „Mobile 360”; bez bloga i listy bloga. Metoda: odczyt warstw przez API Figmy (kolejność sekcji, nadtytuły, nagłówki, przyciski, warstwy ukryte). Porównanie z [site-map.md](../architecture/site-map.md), [copy-deck.md](../strategy/copy-deck.md), [decisions.md](../decisions.md) i zasadami z `PRODUCT.md`. Niczego nie zmieniono w Figmie.

## 1. Kolejność sekcji na desktopie

| Ekran | Sekcje (bez nagłówka i stopki) | Ocena |
|---|---|---|
| Home `6511:50398` | Hero · Fakty · Kursy roczne · Dofinansowania · Kursy krótkie („title kursy krotkie”) · Kurs w Twoim terminie · O szkole · Opinie · Kontakt „Zapytaj o kurs” | kolejność zgodna z decyzją z 29.11; nagłówek kursów krótkich to tekst zastępczy |
| Lista kursów `6511:50433` | Hero „Kursy krótkie” · Lista z filtrami i „Pokaż kolejne kursy (6)” · Kurs w Twoim terminie · O szkole · Baner „Szkolisz zespół?” · Baner „Chcesz rozwijać się przez cały rok?” · Kontakt „Zapytaj o kurs” | po liście 4 sekcje odciągające w inne strony przed formularzem |
| Kurs krótki `6511:50443` | Hero („Bledner 3d”) · Fakty · Kotwice · Dla kogo · Umiejętności („title”) · Program · Prowadząca · Cena i organizacja · FAQ · Formularz „Zapisz się na Web Designer UI/UX” | układ dobry; 3 błędy treści, formularz z innego kursu |
| Kurs roczny `6655:56172` | Hero · Fakty · Kotwice · Dla kogo · Czego nauczysz się (z narzędziami) · Program · Ścieżki zawodowe · Cena i organizacja · FAQ · Kroki zapisu · Formularz | zgodny z decyzją z 29.11 |
| Dla firm `6903:39539` | Hero · Czego ma się nauczyć zespół · Co dopasujemy · Współpraca w 3 krokach · Finansowanie · FAQ · Wycena; ukryte: Fakty, „Organizacja i sposób nauki” | zgodny z 7 sekcjami z 25.11 |
| Rekrutacja `3873:19195` | Hero · Ścieżki zapisu (roczny/krótki, 4 kroki) · „Rekrutacja w 4 krokach” [Dofinansowanie] · CTA „Masz pytania o zapis?” · Programy kierunków rocznych · FAQ · **Wycena „Zamów wycenę szkolenia dla zespołu”** | dwie różne sekcje „4 kroki”; na końcu formularz B2B |
| Dofinansowanie `3873:19478` | Hero · Ścieżki finansowania · 4 kroki dofinansowania · O szkole „Praktyczne nauczanie” · CTA „Nie wiesz, które dofinansowanie wybrać?” · FAQ · **Wycena „Zamów wycenę szkolenia dla zespołu”** | na końcu formularz B2B; sekcja o nauczaniu nie dotyczy finansowania |
| O nas `3873:19308` | Hero · Fakty · Jak uczymy · Wyróżnienia · Kadra · Prace uczestników · Opinie · Dokumenty i uprawnienia · Programy kierunków rocznych · Pomoc w wyborze kursu; ukryte: Miejsce nauki, „card-grid (stary)”, baner kursów krótkich (pod stopką) | 10 sekcji; dokumenty i uprawnienia (filar 1 pozycjonowania) dopiero na 8. miejscu |
| Kadra `6673:94144` | Hero z dyrektor szkoły · Lista z filtrami · CTA „Chcesz uczyć się u tych osób?” | dobry |
| Kontakt `6023:35282` | Hero z formularzem · Miejsce nauki · Dane rejestracyjne · CTA „Nie wiesz, który kurs wybrać?” („Zapytaj o kurs”); ukryte: CTA | dobry; przycisk „Zapytaj o kurs” na stronie, która sama jest formularzem |
| Galeria `6706:44967` | Hero „Galeria prac kursantów” · Lista prac · CTA „Nie wiesz, który kurs wybrać?” | dobry; inna nazwa niż w menu |

## 2. Mobile

| Ekran | Stan |
|---|---|
| Home `6999:87331` | stara kolejność (Fakty po kursach krótkich, Dofinansowanie po O szkole); brak formularza kontaktu, więc „Zapytaj o kurs” nie ma dokąd przewinąć |
| Lista kursów `7022:102286` | brak formularza kontaktu, inaczej niż na desktopie |
| Kurs krótki `7056:22145` | kolejność jak desktop; prowadząca „mgr Anastasiia Dudina”, na desktopie „mgr Karolina Gorączko” (decyzja z 25.11: Gorączko) |
| Kurs roczny `7056:24378` | stara kolejność: osobne „Narzędzia”, kroki zapisu przed FAQ; dwie sekcje z nadtytułem „O szkole” („Co potrafisz po kursie”, „Gdzie możesz pracować”) |
| Jak się zapisać `7233:23208` | akordeon „Jak zgłosić się na kurs?”, czyli treść oceniona 27.11 jako skopiowana z FAQ kursu; brak kroków zapisu jako kart |
| Dofinansowanie `7328:23864` | kolejność zbliżona do desktopu, bez formularza |
| Brak ekranów | Dla firm, O nas, Kadra, Kontakt, Galeria |

## 3. Problemy

| # | Problem | Priorytet | Propozycja |
|---|---|---|---|
| 1 | Rekrutacja i Dofinansowanie kończą się formularzem wyceny dla firm | P0 | `Contact form` type=general „Zadaj pytanie” albo bez formularza i przycisk do `/kontakt/` (do decyzji) |
| 2 | Kurs krótki: H1 „Bledner 3d”, nagłówek „title”, formularz „Zapisz się na Web Designer UI/UX” | P0 | H1 „Blender 3D od podstaw”; nagłówek z copy-decku; formularz „Zapisz się: Blender 3D od podstaw, 18.07.2026” (jak na mobile) |
| 3 | Rekrutacja: pod ścieżkami zapisu sekcja „Rekrutacja w 4 krokach” z krokami dofinansowania (Sprawdź ścieżkę → Poproś o ofertę → Złóż wniosek → Zapisz się) | P0 | usunąć z tej strony; zostawić link do Dofinansowania w FAQ albo w CTA |
| 4 | Rekrutacja: ścieżka roczna ma stare kroki 01–02 („Pobierz formularz zgłoszeniowy”) | P0 | teksty z copy-decku z 28.11 |
| 5 | Home: nagłówek kursów krótkich „title kursy krotkie” | P0 | „Czego chcesz się nauczyć?” (był 28.11) |
| 6 | Mobile niezsynchronizowany z desktopem (sekcja 2) | P1 | Home, Kurs roczny i Kurs krótki według kolejności desktopu; formularz kontaktu na Home i liście kursów |
| 7 | Lista kursów: Figma ma jedną listę z filtrami, mapa strony i plan C4 (zmiana z 28.11) mają 4 sekcje z kotwicami | P1 | do decyzji; zalecenie: filtry jak w Figmie, link z menu `?kategoria=` |
| 8 | Lista kursów: 4 sekcje odciągające w inne strony między listą a formularzem | P1 | Lista · Kurs w Twoim terminie (Zapytaj o termin / Oferta dla firm) · Baner kursu rocznego · O szkole · Kontakt; baner „Szkolisz zespół?” usunąć, link do firm jest w CTA |
| 9 | O nas: dokumenty i uprawnienia na 8. miejscu z 10 | P1 | Hero · Fakty · Dokumenty i uprawnienia · Wyróżnienia · Jak uczymy · Kadra · Prace · Opinie · Programy kierunków · Pomoc w wyborze |
| 10 | Dofinansowanie: sekcja „Praktyczne nauczanie” zamiast informacji, czego wymaga urząd pracy | P1 | w jej miejscu „Dokumenty i uprawnienia” z O nas (rejestr szkół, RIS WUP) |
| 11 | Po decyzji z 29.11 strony kursów nie linkują do Kadry, a site-map.md §5 tego wymaga | P1 | link „Poznaj kadrę” → `/kadra/` w FAQ albo pod programem |
| 12 | Jedna strona, cztery nazwy: Galeria, „Galeria prac kursantów”, „Prace uczestników”, „Prace absolwentów” | P2 | „Prace absolwentów” jak w menu i adresie |
| 13 | „Dofinansowania” (Home) i „Dofinansowanie” (menu, strona); ramka „Rekrutacja” i menu „Jak się zapisać” | P2 | jedna forma: Dofinansowanie, Jak się zapisać |
| 14 | Kurs krótki: drugi przycisk w hero „Kontakt” wyprowadza ze strony; kurs roczny ma „Zobacz program” | P2 | „Zobacz program” → `#program` |
| 15 | Kadra: okruszki „Strona główna › Kadra”, mapa strony: „Strona główna › O nas › Kadra” | P2 | według mapy strony |
| 16 | Ukryte sekcje: O nas 3 (jedna pod stopką), Dla firm 2, Kontakt 1 | P2 | lista do usunięcia do zatwierdzenia |
