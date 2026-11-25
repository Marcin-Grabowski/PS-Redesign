# Makieta na 29 listopada, 20:00 — plan wykonawczy

Type: living
Status: draft

**Cel:** w niedzielę 29.11.2026 o 20:00 gotowe są: wszystkie podstrony z mapy strony w Figmie (desktop 1440 i mobile 360) oraz makieta w kodzie na Vercelu.

**Zakres:** [2026-11-25-makieta-1-grudnia.md](2026-11-25-makieta-1-grudnia.md) (termin przesunięty) i mapa strony z 25.11.

## Decyzje (blokery)

| # | Decyzja | Do kiedy |
|---|---|---|
| D1 | Next.js 16.4.0 → 16.4.6. Bez tego nie ma builda, testów w przeglądarce ani Vercela | czw 26.11, 12:00 |
| D2 | Push `main` na GitHub, razem z audytami z 23–24.11 | sob 28.11, 12:00 |
| D3 | Projekt na Vercelu, root `app` | sob 28.11, 12:00 |
| D4 | Akceptacja hero kursu na desktopie. Bez niej mobile kursów nie dostaje zmian | pt 27.11 |
| D5 | Termin Blendera; `sekretariat@` czy `krystyna@`; „Nabór 2026/27 trwa” | pt 27.11 |
| D6 | Która ramka „Kurs krótki <wzór> - mobile” zostaje: `7056:22145` czy `7107:48181` | pt 27.11 |
| D7 | Która wersja „Dla firm” zostaje: `6511:53973` czy `6903:39539` | pt 27.11 |

## Zasady

- Adresy jak na publishingschool.pl, z `/` na końcu: `/web-design/`, `/kurs-…/`, `/rekrutacja/`, `/kursy-krotkie/`.
- Nie ma: Ofert pracy, Firm absolwentów, zimowiska, Formularza zapisu, Opinii.
- Kod: fakty tylko z copy-decku, w pozostałych miejscach placeholder. Figma: przykładowe daty i opinie są dozwolone.
- Nazwy: „Web design”, „O nas”, okruszki od „Strona główna”.
- Figma: mobile 360 z komponentów `Section / … / Mobile`. Brakujący komponent tworzysz w sekcji „09 Mobile 360”. Nic nie usuwasz bez zatwierdzonej listy.
- Kod: przed commitem `npm run lint && npm run typecheck`, po C0 także `npm run build && npm run check:links`.

## Harmonogram

| Kiedy | Figma | Kod |
|---|---|---|
| śr 25.11 | decyzje D1–D7 | C1 |
| czw 26.11 | F1, F2, F3 | C0, C2, C3 |
| pt 27.11 | F4, F5, F6, F7 | C4, C5 |
| sob 28.11 | F8, F9, F10, F11 | C6, push i Vercel |
| nd 29.11 do 16:00 | F12, F13, F14, F15 | — |
| nd 29.11, 16–20 | F16 | R1, R2, sprawdzenie końcowe |

## Figma — brakujące i nieaktualne ekrany

Gotowe = ramka w sekcji „Dekstop hi-fi” (desktop) albo na stronie Mobile, z nagłówkiem i stopką z aktualnych komponentów, bez pustych miejsc, sprawdzona na zrzucie.

| # | Ekran | Co zrobić | Gotowe, gdy |
|---|---|---|---|
| F1 | Lista kursów krótkich, desktop i mobile | 16 kart: web 4, marketing 5, dtp 4, 3d 3 (lista w C4). Desktop wariant `Cards=16`, mobile 3 strony po 6/6/4 | obie ramki mają 16 kart, filtry pasują do kategorii |
| F2 | Jak się zapisać, mobile | nowy ekran: hero, wybór ścieżki, 4 kroki (roczny), 3 kroki (krótki), FAQ | obie ścieżki i FAQ są na ekranie |
| F3 | Kontakt, mobile | nowy ekran z `Section / Contact / Mobile`; telefon jako link, bez „Pokaż numer” | telefon, e-mail, adres, godziny i formularz są widoczne |
| F4 | Wzór kursu rocznego, mobile (po D4) | menu kotwic i cena w hero jak na desktopie | sekcje i kolejność jak na desktopie |
| F5 | Wzór kursu krótkiego, mobile (po D4, D6) | to samo co F4, termin i 870 zł w hero; jeden przycisk „Zapisz się” | jedna ramka, zgodna z desktopem |
| F6 | Wzory kursów, desktop i mobile | poprawki z [audytu Jakoba](../audits/2026-11-24-jakob-law-kursy.md), pkt 3–8: okruszki, karta dofinansowania, strzałki w stopce, paginacja | żaden z pkt 3–8 nie występuje |
| F7 | Dofinansowanie, mobile | nowy ekran: hero, 4 kroki, formy dofinansowania, FAQ | wszystkie sekcje z desktopu |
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

**C0 Next.js 16.4.6 (po D1)**
- `npm install next@16.4.6 eslint-config-next@16.4.6`.
- Gotowe, gdy build przechodzi, a `npm audit --omit=dev` nie zgłasza `next`.

**C1 Sprawdzanie linków**
- `scripts/check-links.mjs` i skrypt `npm run check:links`.
- Czyta HTML z `.next/server/app` i zwraca kod 1, gdy wewnętrzny link prowadzi do nieistniejącej strony.
- Opcja `--expect /adres/` wymaga, żeby dana strona istniała.
- Gotowe, gdy podstawiony link `/nie-ma` daje kod 1 i jest wypisany.

**C2 Kursy pod obecnymi adresami**
- `app/kurs/[slug]` → `app/[slug]`, w `next.config.ts` ustawione `trailingSlash: true`.
- Funkcja `courseHref(slug)` w `lib/course-pages.ts`.
- Nowe slugi: `web-design`, `poligrafia-dtp`, `grafika-reklamowa`, `kurs-blender-3d-od-podstaw` (`grafika-3d` bez zmian).
- Build zatrzymuje się błędem, gdy slug to `kontakt`, `rekrutacja` albo `kursy-krotkie`.
- Gotowe, gdy `check:links --expect /web-design/` daje kod 0, a w linkach nie ma `/kurs/`.

**C3 `/rekrutacja/`**
- `app/jak-sie-zapisac` → `app/rekrutacja`, wszystkie linki poprawione.
- Gotowe, gdy `grep -rn jak-sie-zapisac app/app app/components app/lib` nic nie znajduje, a `check:links --expect /rekrutacja/` daje kod 0.

**C4 16 kursów krótkich i `/kursy-krotkie/`**
- Kursy:
  - **web:** `kurs-webflow-od-podstaw`, `kurs-wordpress`, `kurs-ui-user-interface`, `kurs-ux-2`
  - **marketing:** `kurs-photoshop-dla-poczatkujacych`, `kurs-illustrator-dla-poczatkujacych`, `kurs-canva`, `kurs-projektowanie-identyfikacji-wizualnej`, `kurs-tworzenie-animacji-w-after-effects`
  - **dtp:** `kurs-indesign-dla-poczatkujacych`, `kurs-typografia-must-have-print-i-web-designerow`, `kurs-zarzadzanie-barwa`, `kurs-techniki-drukowania-bez-tajemnic`
  - **3d:** `kurs-blender-3d-od-podstaw`, `kurs-animacje-na-blender-3d`, `kurs-mudbox`
- Najpierw tabela w copy-decku: nazwa, slug, kategoria, godziny. Godziny z Figmy: Webflow 20, WordPress 21, UI 16, UX 16, Photoshop 12, Illustrator 12, Canva 12, Identyfikacja 13, After Effects 16, InDesign 14, Typografia 12, Blender 16. Godziny pozostałych 4 kursów sprawdzić na ich stronach.
- Ceny: tylko Blender 870 zł i InDesign 760 zł, reszta `null`. `term`, `program`, `staff` i `faq` puste.
- Katalog: H1 „Kursy krótkie”, 4 sekcje kategorii z kotwicami, cała karta jest linkiem.
- `CATEGORY.web.label` = „Web design”.
- Gotowe, gdy powstaje 20 stron kursów, `check:links --expect /kursy-krotkie/` daje kod 0, a „zł” jest tylko na Blenderze i InDesignie.

**C5 Nagłówek i stopka**
- Nagłówek: Kursy ▾, Zapisy ▾, Dla firm, O nas ▾, Blog, Kontakt i przycisk „Zapisz się” → `/rekrutacja/`.
- Stopka: kolumny Kursy, Zapisy, Szkoła, Kontakt; na dole tylko dwie strony prawne.
- Gotowe, gdy menu obsługuje Tab, Enter i Escape, a `check:links` daje kod 0.

**C6 360 / 1440 i dostępność**
- Strony: `/`, `/web-design/`, `/kurs-blender-3d-od-podstaw/`, `/kursy-krotkie/`, `/rekrutacja/`, `/kontakt/`.
- Gotowe, gdy żadna strona nie przewija się w poziomie, fokus jest widoczny na każdym elemencie, a każde pole formularza ma etykietę.

Po każdym zadaniu C robisz commit.

## Wydanie

**R1 Dokumentacja**
- W `decisions.md` wiersze z 25.11: termin, adresy, `/rekrutacja/`, usunięte strony, 16 kursów, wzory kursów w Figmie.
- W `site-architecture.md` §1 mapa z 25.11.
- W `docs/README.md` status i adres Vercela.
- Gotowe, gdy `python3 scripts/check_docs.py` daje kod 0.

**R2 Push i Vercel (po D2, D3)**
- Przegląd `git log origin/main..main`, potem push.
- Projekt na Vercelu z root `app`.
- Gotowe, gdy deployment ma status READY, a ścieżka strona główna → kurs → „Zapisz się” → `/rekrutacja/` → `/kontakt/` działa bez błędu 404.
