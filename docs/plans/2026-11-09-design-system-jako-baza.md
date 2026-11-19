# Design-system jako biblioteka bazowa — proces

**Cel:** plik Figma *Design-system* (`26MOMXgSBcRRIF6GECt11X`) staje się jedynym źródłem prawdy: własne tokeny i style, komponenty odwołujące się tylko do siebie, strony fundamentów i dokumentacja. PS-Lo-Fi (`KEeYXa2v9EHcMh95C4xxpc`) zostaje plikiem makiet, który korzysta z opublikowanej biblioteki.

**Tryb pracy:** etap po etapie. Każdy etap: (1) przegląd i propozycja, (2) Twoja decyzja w punktach oznaczonych **[D]**, (3) wykonanie, (4) kontrola skryptem i zrzutem, (5) wpis w `docs/design-system/figma/figma-strony-komponentow.md`. Nie przechodzimy dalej bez zamkniętej kontroli.

**Zasady stałe:** zero Preline — tylko rozwiązania autorskie lub shadcn/Tailwind; nic nie usuwamy bez pytania (archiwizacja = ukrycie / strona `_archiwum`); przy rozbieżności Figma ↔ kod wygrywa kod; nazwy wg `docs/design-system/figma/figma-nazewnictwo.md`; tekst przez właściwości TEXT; WCAG AA.

## Stan wyjściowy (audyt 09.11)

| Obszar | Stan |
|---|---|
| Zmienne / style tekstu / cienie / siatki | 0 lokalnych — wszystko zdalne (PS-Lo-Fi) |
| Komponenty | 23 strony, ~270 zestawów; w środku instancje zdalnych komponentów (np. Card → zdalny Badge, Tabs → zdalny `button`) |
| Dokumentacja | ramka „Dokumentacja” na 21 stronach; brak okładki, „Jak używać”, stron fundamentów |
| Nazewnictwo | mieszane nazwy stron, `button`, `my`, 2× `Carousel / Lightbox`, „Breadcrumb ” |
| Opisy | brak przy ~170 ikonach, ~10 sekcjach, Carousel, Gallery / Grid, Pagination / Ellipsis |

---

## Etap 0 — Decyzje i zabezpieczenie

- **[D]** Potwierdzenie: Design-system = biblioteka, PS-Lo-Fi = makiety.
- Zapis wersji w historii Figmy obu plików („przed migracją”).
- **[D]** Czy w PS-Lo-Fi zostają lokalne komponenty (archiwum) po przepięciu makiet, czy je ukrywamy.

**Kontrola:** wersje zapisane, decyzje w tym pliku.

**Decyzje (09.11.2026):**
- ✅ Design-system = biblioteka (jedyne źródło prawdy), PS-Lo-Fi = makiety.
- ✅ Lokalne komponenty PS-Lo-Fi po przepięciu → strona `_archiwum`, wyłączone z publikacji; usunięcie dopiero po kontroli.
- ✅ Etap 1: tokeny przenoszone 1:1; porządki w osobnym kroku po migracji.
- ⏳ Wersje w historii („Przed migracją — Etap 0”) — ręcznie w obu plikach (API wtyczek nie pozwala zapisać wersji).
- ✅ Od teraz bez zmian systemowych (tokeny, komponenty) w PS-Lo-Fi — tylko makiety.

## Etap 1 — Fundamenty: zmienne

- Odtworzyć w Design-system kolekcje *Primitive*, *Semantic*, *shadcn* (Light/Dark) z PS-Lo-Fi — te same nazwy, wartości, aliasy, scope, code syntax.
- Metoda: skrypt eksportu z PS-Lo-Fi → JSON w repo (`docs/tokens/`) → import do Design-system. JSON zostaje jako kopia i podstawa synchronizacji z `globals.css`.
- **[D]** Czy przy okazji porządkujemy tokeny (np. usunięcie nieużywanych `component/*`) czy przenosimy 1:1.

**Kontrola:** liczba zmiennych i trybów = PS-Lo-Fi; 0 różnic wartości (skrypt porównujący).

**Wynik (09.11.2026):** ✅ lokalne kolekcje w Design-system: Primitive 328 (px), Semantic 190 (Mode 1), shadcn 18 (Light/Dark) — liczby = PS-Lo-Fi, aliasy między kolekcjami, scope, code syntax i opisy przeniesione. Biblioteka nie była widoczna dla API wtyczek, więc dane przeszły skryptem eksport → import.
- ⚠️ `color/border/strong|default|subtle` — w PS-Lo-Fi uszkodzone (alias do nieistniejącej zmiennej, opacity 60). W Design-system tymczasowo neutral/400, 200, 100 z opisem „DO WERYFIKACJI”.
- ℹ️ W komponentach Design-system jest 15 zdalnych zmiennych z kolekcji Preline (`TailwindCSS`, `tw/*`, `mode`, `Primitives`) — do zmapowania w Etapie 3.
- ⏳ JSON w repo (`docs/tokens/`) — do wygenerowania przy Etapie 10.

## Etap 2 — Fundamenty: style

- Style tekstu (`text-xs/…` … skala Tailwind), cienie `shadow/2xs…2xl`, siatki `grid/mobile-360`, `grid/tablet-768`, `grid/desktop-1440` — jako lokalne, podpięte pod lokalne zmienne.

**Kontrola:** liczba stylów = PS-Lo-Fi; każdy styl podpięty pod lokalne zmienne.

**Wynik (09.11.2026):** ✅ 54 style tekstu (skopiowane przez użytkownika) — wszystkie podpięte pod lokalne `typography/*` (rozmiar, interlinia, grubość, krój, tracking); 7 cieni `shadow/2xs…2xl` (Tailwind v4) i 3 siatki — utworzone, podpięte pod lokalne zmienne; 2 gradienty — przystanki w kolorach palety podpięte pod `color/magenta/*` (banner 20/20, CTA 1/3: dwa ciemne przystanki #34172E, #171019 nie mają prymitywu — jak w PS-Lo-Fi). Kontrola: 336 powiązań w stylach, 0 zdalnych.

## Etap 3 — Przepięcie tokenów w komponentach

- Każde powiązanie (fills, strokes, odstępy, promienie, typografia, efekty, style) ze zdalnej zmiennej/stylu → lokalny odpowiednik o tej samej nazwie. Strona po stronie, od podstaw: Ikony → Divider → Badge → Button → Button Icon → Link → Listy → … → Sekcje.

**Kontrola na stronę:** 0 zdalnych zmiennych i stylów; zrzut bez zmian wizualnych.

**Wynik (09.11.2026):** Figma Agent przepiął część (Badge, Button, Button Icon, Link, Divider, Ikony); resztę dokończył skrypt: ~5 300 powiązań zmiennych, ~480 stylów, 132 fragmenty tekstu. Mapowanie Preline → lokalne: `Body Medium/Medium` → `text-base/medium`, `TailwindCSS / font/*` → `typography/*`, `mode / radius-xl` → `radius/xl`, `mode / border` → `border-width/thin`, `Primitives / Spacing/4` → `size/4`.
- ✅ Komponenty główne: zostały 24 powiązania (m.in. 1 × `_deprecated/body-large-5` bez odpowiednika, kilka nadpisań w tekstach mieszanych) — do ręcznego przejrzenia.
- ➡️ 7 987 powiązań wewnątrz **zdalnych instancji** — znikną w Etapie 4 po podmianie instancji na lokalne.
- ℹ️ 16 nadpisań w lokalnych instancjach.

## Etap 4 — Przepięcie zagnieżdżonych komponentów

- Instancje zdalnych komponentów wewnątrz komponentów → lokalne odpowiedniki (`swapComponent` z zachowaniem nadpisań, kontrola tekstów przed/po — metoda sprawdzona przy kartach).
- Kolejność zależności: Ikony → Badge/Button/Link/Separator → List → Tabs/Pagination → Card/Body → Carousel → Sekcje.

**Kontrola:** 0 zdalnych instancji w pliku; 0 utraconych tekstów; zrzuty stron.

## Etap 5 — Nazewnictwo i API

- Strony wg konwencji „Nazwa (EN)” i kolejności z działami (Fundamenty / Komponenty / Nawigacja / Formularze / Sekcje).
- **[D]** Lista zmian nazw do akceptacji przed wykonaniem: `button` → `Button`, `my`, podwójny `Carousel / Lightbox`, „Breadcrumb ”, nazwy warstw `Frame …`.
- Przegląd właściwości: kebab-case, `state`/`variant`/`size`/`surface`, TEXT zamiast nadpisań, brak `Property 1`.

**Kontrola:** skrypt — 0 nazw `Property N`, `Frame \d+`, wielkich liter w nazwach właściwości.

## Etap 6 — Strony fundamentów i wejście

- Okładka (nazwa, wersja, data, status), „Jak używać” (zasady, link do repo, proces zgłaszania zmian), strony: Kolory, Typografia, Odstępy i promienie, Cienie, Siatki — generowane z lokalnych zmiennych/stylów.
- Pusta „Page 1” → okładka.

**Kontrola:** każda strona fundamentów pokazuje 100 % tokenów danej grupy.

## Etap 7 — Dokumentacja komponentów

- Opisy dla wszystkich zestawów (ikony: nazwa Material Symbol + użycie; sekcje: przeznaczenie + kod).
- Ujednolicony szablon ramki „Dokumentacja” (przegląd, anatomia, właściwości, kiedy używać, dostępność, kod).
- Odchudzenie przykładowych treści (np. 328 warstw tekstu w Carousel).

**Kontrola:** 0 zestawów bez opisu; każda strona ma ramkę wg szablonu.

## Etap 8 — Dostępność i jakość

- Audyt kontrastu i focus (metoda z `docs/design-system/figma/figma-dostepnosc.md`) na nowym pliku; cel dotyku ≥ 24 px.

**Kontrola:** raport zaktualizowany, 0 otwartych błędów AA.

## Etap 9 — Publikacja i przepięcie makiet

- Publikacja biblioteki Design-system 1.0 (ręcznie, z notą zmian).
- PS-Lo-Fi: włączenie biblioteki, *Swap library* lokalne → biblioteczne komponenty i zmienne.
- **[D]** Co z lokalnymi komponentami PS-Lo-Fi po przepięciu.

**Kontrola:** PS-Lo-Fi — 0 instancji lokalnych komponentów systemu, ekrany bez regresji (zrzuty).

## Etap 10 — Synchronizacja z kodem

- `docs/tokens/*.json` → `app/app/globals.css` (w tym `--badge-white-*`, cienie); `badge.tsx` — wariant `size`.
- Commit + push (za Twoją zgodą).

**Kontrola:** `npm run build` przechodzi; strona w przeglądarce bez regresji.

---

## Szacunek kolejności i ryzyka

| Ryzyko | Zabezpieczenie |
|---|---|
| Utrata nadpisań przy podmianie komponentów | zapis tekstów przed/po, partie ≤ 90 instancji, wersja w historii |
| Zerwanie połączenia MCP przy dużych partiach | mniejsze partie, skrypty powtarzalne (idempotentne) |
| Rozjazd PS-Lo-Fi ↔ Design-system w trakcie | zamrożenie zmian systemowych w PS-Lo-Fi od Etapu 1 |
