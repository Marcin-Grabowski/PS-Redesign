# Architektura strony — problemy krytyczne

Type: snapshot

Stan na 28.11.2026. Przeczytane: [site-map.md](../architecture/site-map.md), [decisions.md](../decisions.md), [copy-deck.md](../strategy/copy-deck.md), [plan na 29.11](../plans/2026-11-25-makieta-29-listopada.md), `PRODUCT.md`, kod `app/`. Porównane z mapą XML publishingschool.pl (`sitemap_index.xml`: 60 stron, 414 wpisów, 2 kategorie, 11 tagów) i ramką „Kurs krótki -wzór” (`6511:50443`) w Figmie. Niczego nie zmieniono w Figmie ani w kodzie.

## 1. Problemy krytyczne

| # | Problem | Dowód | Skutek |
|---|---|---|---|
| 1 | Dwa sposoby zapisu na kurs roczny | Strona kursu: formularz online `#zapis` (`Contact form` course-annual). „Jak się zapisać”, kroki 01–02: pobierz formularz kierunku i wyślij go mailem ze zdjęciami. Strona kursu powtarza te kroki. Plików do pobrania nie ma w mapie strony | Kandydat nie wie, czy formularz online to już zgłoszenie |
| 2 | Przycisk w nagłówku nie prowadzi do zapisu, a dokumenty tego nie uwzględniały | Decyzja z 28.11: „Zapytaj o kurs”. `PRODUCT.md` („Zapisz się”), decyzja z 24.11 (brak dolnego paska na desktopie, „bo nagłówek ma Zapisz się”), plan C5 i kod: „Zapisz się” → `/rekrutacja/` | Na desktopie nie ma stałego przycisku zapisu; na „Jak się zapisać” i „Dofinansowanie” przycisk wyprowadza na `/kontakt/`; na „Dla firm” „Zapytaj o kurs” otwiera formularz wyceny |
| 3 | Dwie wersje kategorii kursów krótkich | `site-map.md`: 4 kategorie. Copy-deck (mega menu, katalog): 6 kategorii, „Web i UX”, „Wideo i gry” z kursem Unreal Engine 5, którego nie ma w ofercie. Mapa linkuje `?kategoria=`, plan C4 buduje kotwice | Kod bierze treść z copy-decku, więc zbudowałby nieaktualne menu z martwymi linkami |
| 4 | Przenosiny z WordPressa: ok. 20 działających adresów bez planu | 13 archiwów `/category/` i `/tag/`, `/promocje-2/`, `/slide-anything-popup-preview/`, paginacja `/blog/page/2/` (kod 200); 3 usunięte strony (kod 200, linki ze strony głównej); działające przekierowania WordPressa spoza mapy, np. `/kurs-korekta-barwna-zdjec-do-druku/` → `/kurs-photoshop-zaawansowany/` | Błędy 404 i utrata pozycji w wyszukiwarce po wdrożeniu (nie dotyczy makiety 29.11) |

## 2. Ważne, ale nie blokuje

- Kursy, 414 wpisów i strony dzieliły jeden poziom adresów `/{slug}/`, a blokada w planie C2 sprawdzała tylko 3 nazwy. Cztery wpisy wyglądają jak strony kursów: `/kurs-dtp-profesjonalny/`, `/kurs-grafiki-komputerowej/`, `/kursy-web-design/`, `/kurs-indesign-od-podstaw-ze-znizka/`. **Hipoteza:** konkurują w wyszukiwarce z `/poligrafia-dtp/`, `/web-design/` i kursem InDesign. Do sprawdzenia w Search Console.
- 6 przekierowań prowadzi na adresy z parametrem (`?kierunek=`, `?sort=termin`). **Hipoteza:** 5 osobnych stron w wynikach wyszukiwania zleje się w jedną.
- „Grafika 3D” to kurs roczny i kategoria kursów krótkich w tym samym mega menu.
- `/dla-firm/dziekujemy/` był jedynym zagnieżdżonym adresem; formularz na „Kontakt” nie ma strony z podziękowaniem.
- Kod: stary nagłówek; „Kontakt” ma `aria-current="page"` na każdej stronie (`app/components/site-header.tsx:41`).

## 3. Poprawka do audytu z tego samego dnia

[Audyt przed oddaniem](2026-11-28-audyt-przed-oddaniem.md), pkt 1 P0 („na kursie krótkim nie ma formularza zapisu”): ramka `6511:50443` ma już `Section / Contact` (`7624:41417`) przed stopką. Nie sprawdzono, czy to wariant `course-short`.

## 4. Rozstrzygnięcia właściciela (28.11.2026)

| # | Decyzja |
|---|---|
| 1 | Zapis na kurs roczny: formularz online na stronie kierunku (krok 01), 2 zdjęcia mailem (krok 02). Do potwierdzenia ze szkołą |
| 2 | Kursy krótkie pod `/kursy-krotkie/{slug}/`, slug bez „kurs-”; 30 przekierowań 301 |
| 3 | Przycisk w nagłówku „Zapytaj o kurs” zostaje; na „Dla firm” „Zamów wycenę” |
| 4 | Oferty pracy, Firmy absolwentów, zimowisko: kod 410, bez przekierowań |

Zapisane w [decisions.md](../decisions.md), [site-map.md](../architecture/site-map.md), copy-decku, `PRODUCT.md` i planie (C2, C4, C5, C6, R2). Punkt 4 z sekcji 1 (archiwa, paginacja, pełna lista przekierowań z WordPressa) zostaje otwarty w site-map.md §4.
