# Makieta na 29 listopada, 20:00 — plan wykonawczy

Type: living
Status: draft

**Cel:** w niedzielę 29.11.2026 o 20:00 gotowe są: wszystkie podstrony z mapy strony w Figmie (desktop 1440 i mobile 360) oraz makieta w kodzie na Vercelu.

**Zakres:** [2026-11-25-makieta-1-grudnia.md](2026-11-25-makieta-1-grudnia.md) (termin przesunięty) i mapa strony z 25.11.

Decyzje (blokery) i harmonogram dnia: [docs/README.md → Plan prac](../README.md#plan-prac--makieta-na-nd-2911-2000). Tu są szczegóły zadań i warunki „gotowe”.

## Zasady

- Adresy jak na publishingschool.pl, z `/` na końcu: `/web-design/`, `/rekrutacja/`, `/kursy-krotkie/`. Kursy krótkie pod `/kursy-krotkie/{slug}/`, slugi w [site-map.md](../architecture/site-map.md) (zmiana z 28.11).
- Nie ma: Ofert pracy, Firm absolwentów, zimowiska, Formularza zapisu, Opinii.
- Kod: fakty tylko z copy-decku, w pozostałych miejscach placeholder. Figma: przykładowe daty i opinie są dozwolone.
- Nazwy: „Web design”, „O nas”, okruszki od „Strona główna”.
- Figma: mobile 360 z komponentów `Section / … / Mobile`. Brakujący komponent tworzysz w sekcji „09 Mobile 360”. Nic nie usuwasz bez zatwierdzonej listy.
- Kod: przed commitem `npm run lint && npm run typecheck`, po C0 także `npm run build && npm run check:links`.

## Figma — brakujące i nieaktualne ekrany

Gotowe = ramka w sekcji „Dekstop hi-fi” (desktop) albo na stronie Mobile, z nagłówkiem i stopką z aktualnych komponentów, bez pustych miejsc, sprawdzona na zrzucie.

| # | Ekran | Co zrobić | Gotowe, gdy |
|---|---|---|---|
| F1 | Lista kursów krótkich, desktop i mobile | 16 kart: web 4, marketing 5, dtp 4, 3d 3 (lista w C4). Desktop wariant `Cards=16`, mobile 3 strony po 6/6/4 | obie ramki mają 16 kart, filtry pasują do kategorii |
| F2 | Jak się zapisać, mobile | nowy ekran: hero, wybór ścieżki, 4 kroki (roczny), 3 kroki (krótki), FAQ | obie ścieżki i FAQ są na ekranie |
| F3 | Kontakt, mobile | nowy ekran z `Section / Contact / Mobile`; telefon jako link, bez „Pokaż numer” | telefon, e-mail, adres, godziny i formularz są widoczne |
| F4 | Wzór kursu rocznego, mobile (po D4) | menu kotwic i cena w hero jak na desktopie | sekcje i kolejność jak na desktopie |
| F5 | Wzór kursu krótkiego, mobile (po D4, D6) | to samo co F4, termin i 880 zł w hero; jeden przycisk „Zapisz się” | jedna ramka, zgodna z desktopem |
| F6 | Wzory kursów, desktop i mobile | poprawki z [audytu Jakoba](../audits/2026-11-24-jakob-law-kursy.md), pkt 3–8: okruszki, karta dofinansowania, strzałki w stopce, paginacja | żaden z pkt 3–8 nie występuje |
| F7 ✓ | Dofinansowanie, mobile | [Ekran 7328:23864](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=7328-23864), 26.11: istniejące komponenty mobilne i nowa sekcja 4 kroków z `Card / Step`; opisy form finansowania z Home zastępują treści szablonowe desktopu | sekcje desktopu, szerokość 360, marginesy 16; układ i typografia sprawdzone na zrzucie |
| F8 | Dla firm, desktop (po D7) | jedna wersja, nazwa „Dla firm”, kolejność sekcji z `site-architecture.md` §3 | jedna ramka, bez sekcji „Finansownia” |
| F9 | Dla firm, mobile | nowy ekran z wersji z F8; formularz wyceny na końcu | wszystkie sekcje z F8 |
| F10 | O szkole, mobile | nowy ekran | wszystkie sekcje z desktopu |
| F11 | Kadra, mobile | nowy ekran, lista nauczycieli w 1 kolumnie | wszystkie sekcje z desktopu |
| F12 | Prace absolwentów (Galeria), mobile | nowy ekran, filtry kierunków jako przewijane chipy | filtry i siatka prac |
| F13 | Blog – lista, desktop | przebudowa: `Header / Desktop` i nowa stopka zamiast starych, karty wpisów (tytuł, data, zajawka, zdjęcie) zamiast kart kursów, paginacja | brak starych komponentów i kart kursów |
| F14 | Blog – artykuł, desktop | przebudowa: nowy nagłówek i stopka, treść, 1–2 powiązane kursy na końcu | ramka w „Dekstop hi-fi”, warstwa `article-body` |
| F15 | Blog – lista i artykuł, mobile | nowe ekrany na podstawie F13 i F14 | 2 ramki 360 |
| F16 | Strony pomocnicze, desktop i mobile | Strona prawna (szablon tekstu: Polityka prywatności, Procedura reklamacyjna), 404, „Dziękujemy” po zapisie i po zapytaniu o wycenę | 4 ekrany × 2 szerokości |

Porządki (przy okazji F5 i F8): „Oferta dla firm=” (`7107:47021`) ze strony Mobile na Deskotop; `Header / mobile`: ikona zamknięcia w stanach otwartych i „Zapisz się teraz”; nowe ramki dopisane do [figma-links.md](../figma-links.md).

## Kod (`app/`)

**C0 ✓ Next.js 16.4.6 (po D1)** — zrobione 29.11: build przechodzi, `npm audit --omit=dev` nie zgłasza `next`.
- `npm install next@16.4.6 eslint-config-next@16.4.6`.
- Gotowe, gdy build przechodzi, a `npm audit --omit=dev` nie zgłasza `next`.

**C1 Sprawdzanie linków**
- `scripts/check-links.mjs` i skrypt `npm run check:links`.
- Czyta HTML z `.next/server/app` i zwraca kod 1, gdy wewnętrzny link prowadzi do nieistniejącej strony.
- Opcja `--expect /adres/` wymaga, żeby dana strona istniała.
- Gotowe, gdy podstawiony link `/nie-ma` daje kod 1 i jest wypisany.

**C2 Adresy kursów**
- Kursy roczne: `app/kurs/[slug]` → `app/[slug]` z 4 slugami (`grafika-3d`, `web-design`, `poligrafia-dtp`, `grafika-reklamowa`) i `dynamicParams = false`; w `next.config.ts` ustawione `trailingSlash: true`.
- Kursy krótkie: `app/kursy-krotkie/[slug]`, slugi z site-map.md (np. `blender-3d-od-podstaw`).
- Funkcja `courseHref(course)` w `lib/course-pages.ts` zwraca adres według typu kursu.
- Build zatrzymuje się błędem, gdy slug kursu rocznego to nazwa innej strony: `kontakt`, `rekrutacja`, `kursy-krotkie`, `dla-firm`, `dofinansowania`, `o-szkole`, `kadra`, `prace-absolwentow`, `blog`.
- Gotowe, gdy `check:links --expect /web-design/` i `check:links --expect /kursy-krotkie/blender-3d-od-podstaw/` dają kod 0, a w linkach nie ma `/kurs/` ani `/kurs-`.

**C3 `/rekrutacja/`**
- `app/jak-sie-zapisac` → `app/rekrutacja`, wszystkie linki poprawione.
- Gotowe, gdy `grep -rn jak-sie-zapisac app/app app/components app/lib` nic nie znajduje, a `check:links --expect /rekrutacja/` daje kod 0.

**C4 16 kursów krótkich i `/kursy-krotkie/`**
- Kursy (adres `/kursy-krotkie/{slug}/`):
  - **web:** `webflow-od-podstaw`, `wordpress-od-podstaw`, `ui-user-interface`, `ux-user-experience`
  - **marketing:** `photoshop-od-podstaw`, `illustrator-od-podstaw`, `canva-grafiki-i-rolki`, `identyfikacja-wizualna`, `animacje-w-after-effects`
  - **dtp:** `indesign-od-podstaw`, `typografia-w-projektowaniu`, `zarzadzanie-barwa`, `techniki-drukowania`
  - **3d:** `blender-3d-od-podstaw`, `animacje-na-blender-3d`, `mudbox`
- Najpierw tabela w copy-decku: nazwa, slug, kategoria, godziny. Godziny z Figmy: Webflow 20, WordPress 21, UI 16, UX 16, Photoshop 12, Illustrator 12, Canva 12, Identyfikacja 13, After Effects 16, InDesign 14, Typografia 12, Blender 14 (publishingschool.pl, 25.11). Godziny pozostałych 4 kursów sprawdzić na ich stronach.
- Ceny: tylko Blender 880 zł i InDesign 760 zł, reszta `null`. `term`, `program`, `staff` i `faq` puste.
- Katalog: H1 „Kursy krótkie”, 4 sekcje kategorii z kotwicami `#web-design`, `#grafika-i-marketing`, `#dtp-i-druk`, `#grafika-3d` (do nich linkuje mega menu), cała karta jest linkiem.
- `CATEGORY.web.label` = „Web design”.
- Gotowe, gdy powstaje 20 stron kursów, `check:links --expect /kursy-krotkie/` daje kod 0, a „zł” jest tylko na Blenderze i InDesignie.

**C5 Nagłówek i stopka**
- Nagłówek: Kursy ▾, Zapisy ▾, Dla firm, O nas ▾, Blog, Kontakt i przycisk „Zapytaj o kurs”: na stronie z formularzem przewija do niego (`#kontakt`, `#zapis`, `#zapytanie`), na pozostałych prowadzi do `/kontakt/`; na `/dla-firm/` ma napis „Zamów wycenę” (decyzja z 28.11).
- Stopka: kolumny Kursy, Zapisy, Szkoła, Kontakt; na dole tylko dwie strony prawne.
- Gotowe, gdy menu obsługuje Tab, Enter i Escape, `check:links` daje kod 0, a `aria-current="page"` ma tylko link do bieżącej strony (dziś „Kontakt” ma go na każdej stronie).

**C6 360 / 1440 i dostępność**
- Strony: `/`, `/web-design/`, `/kursy-krotkie/blender-3d-od-podstaw/`, `/kursy-krotkie/`, `/rekrutacja/`, `/kontakt/`.
- Gotowe, gdy żadna strona nie przewija się w poziomie, fokus jest widoczny na każdym elemencie, a każde pole formularza ma etykietę.

Po każdym zadaniu C robisz commit.

## Wydanie

**R1 Dokumentacja**
- W `decisions.md` wiersze z 25.11: termin, adresy, `/rekrutacja/`, usunięte strony, 16 kursów, wzory kursów w Figmie.
- W `site-architecture.md` §1 mapa z 25.11.
- W `docs/README.md` status i adres Vercela.
- Gotowe, gdy `python3 scripts/check_docs.py` daje kod 0.

**R2 Push i Vercel (po D2, D3; tylko na polecenie właściciela)**
- Przegląd `git log origin/main..main`, potem push.
- Projekt na Vercelu z root `app`.
- Gotowe, gdy deployment ma status READY, a ścieżki strona główna → kurs → „Zapisz się” → formularz `#zapis` oraz `/rekrutacja/` → „Zapytaj o kurs” → `/kontakt/` działają bez błędu 404.
