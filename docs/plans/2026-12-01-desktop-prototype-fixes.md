# Poprawki prototypu desktop (nowe P1–P3) — plan wykonawczy

Type: living
Status: draft

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans (or superpowers:subagent-driven-development, only if the owner chooses it) to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Naprawić UX i działanie prototypu desktop: problemy znalezione 1.12.2026 podczas klikania. Treść odłożona (właściciel, 1.12: „treść nie jest priorytem, znaczenie ma ux i prototypowanie”).

**Architecture:** Zmiany w Figmie to akcje prototypu i ikony menu; układ, zmienne, style i teksty bez zmian. Najpierw źródła (komponenty), potem nadpisania na ekranach. Dwa punkty (menu na dotyk, podsumowanie błędów) domykamy w kodzie i dokumentach.

**Tech Stack:** Figma Plugin API (`use_figma`, `setReactionsAsync`), odtwarzacz prototypu, Next.js 16.4.6.

**Spec:** tabela „Nowe” z rozmowy 1.12.2026, przepisana niżej w „Zakres”. Decyzje: [decisions.md](../decisions.md).

Plik Figmy: PS-Hi-Fi, `KEeYXa2v9EHcMh95C4xxpc`, strona Desktop `367:11039`, sekcja `6530:77736`.

## Zakres

| # | Priorytet | Problem | Zadanie | Stan 1.12 (odczyt API) |
|---|---|---|---|---|
| N1 | P1 | Kurs krótki: „Zapytaj o kurs” w nagłówku nie ma akcji (decyzja 28.11) | 1 | ✓ 1.12 |
| N2 | – | Kotwice | 2 | zamknięte: właściciel potwierdził 1.12, że działają dobrze |
| N3 | – | Dla firm: 6 kart tematów prowadzi do Blendera | 3 | wycofane: Blender to wzór kursu krótkiego (właściciel, 1.12) |
| N4 | P1 | Nowa strona otwiera się w połowie (brak resetu przewinięcia) | 5 | ✓ 1.12: bez resetu 0 z 249 na ekranach, 0 z 19 w nakładkach |
| N10 | P1 | Stopka: część linków nie działa | 11 | ✓ 1.12: 15 brakujących linków dodanych |
| N11 | P1 | 17 przycisków w treści stron bez akcji | 12 | ✓ 1.12: 14 podłączonych; „Zapytaj o termin” podłączył właściciel, dwóch przycisków w Programie już nie ma |
| N6 | P2 | Mega menu: ten sam budzik przy 4 kierunkach, ta sama kula przy katalogu i Blenderze | 6 | otwarte |
| N7 | P2 | Menu „Kursy” i „Rekrutacja” otwiera się tylko po najechaniu | 7 | otwarte |
| N8 | P2 | Po błędzie formularza podsumowanie jest poza ekranem | 8 | otwarte |
| N5 | treść | Dla firm: w nagłówku „Zapytaj o kurs” zamiast „Zamów wycenę” | 4 | odłożone |
| N9 | treść | Lista kursów: Blender ma „Zapytaj o termin” | 9 | odłożone |

Zrobione przez właściciela: „Zapisz się” i „Zobacz program” w hero obu kursów ✓, większość linków stopki.

**Kolejność:** zostały 6, 7, 8, 10. Zrobione 1, 5, 11, 12; zadanie 2 zamknięte, 3 wycofane, 4 i 9 odłożone.

Poza zakresem: `Input / invalid` (tekst błędu), mobile, blog, usuwanie warstw. Przyciski w hero obu kursów sprawdza tylko zadanie 10.

## Global Constraints

- Zmiany w Figmie dopiero po wyraźnym „tak” właściciela dla zadania.
- Nic nie usuwamy: ani warstw, ani komponentów, ani zmiennych. Usuwamy wyłącznie wymienione akcje prototypu.
- Nie odpinamy instancji (`detachInstance`). Gdy API odmówi zmiany w instancji, zadanie staje i wraca do właściciela.
- Ktoś pracuje równolegle w tym pliku i w repo. Przed każdym zadaniem uruchom jego kontrolę; jeśli wynik „przed” różni się od planu, zatrzymaj się i zgłoś.
- Przed zadaniem 1 zrób zrzuty 11 ekranów desktop; są punktem odniesienia w zadaniu 10.
- Przed zmianą zapisz dotychczasowe `reactions` (zwróć je ze skryptu). Cofnięcie: `setReactionsAsync` z zapisaną wartością.
- `setReactionsAsync` dostaje tylko `{ trigger, actions }`; pole `action` jest przestarzałe i je pomijamy.
- Odtwarzacz: adres z `hide-ui=1`, okno 1440 × 900. Nie naciskać Esc, bo wraca pasek Figmy i przechwytuje kliknięcia w nagłówek.
- Bez commitów po zadaniach: w repo są cudze niezatwierdzone zmiany. Commit tylko na polecenie właściciela.

Adres do sprawdzania: `https://www.figma.com/proto/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=<ID-z-myślnikiem>&scaling=scale-down-width&content-scaling=fixed&page-id=367%3A11039&hide-ui=1`

## Review Focus

- Przejście z otwartego mega menu: nowa strona jest na górze, a menu zamknięte (zadanie 5, krok 6).
- Strona wzoru (Kurs roczny, Kurs krótki) otwarta z różnych kart: zawsze od góry (zadanie 5, krok 6).
- Najechanie na pozycję mega menu: ikona nie wraca do budzika (zadanie 6, krok 4).
- Link stopki do strony, na której jesteś: nic nie robi i nie psuje przewinięcia (zadanie 11, krok 3).

---

### Task 1 ✓: „Zapytaj o kurs” na Kursie krótkim (N1)

**Figma:** `cta` `I6797:38910;6925:55493` na ekranie `6511:50443`; cel `7694:65922` (`Section / Contact`).

- [ ] **Step 1: Kontrola przed.** Odczytaj `reactions` warstwy `cta`. Oczekiwane: tylko `ON_HOVER > CHANGE_TO 6501:61135`.
- [ ] **Step 2: Dopisz akcję**, zostawiając hover. Wartości jak na Kursie rocznym:

```js
{ trigger: { type: 'ON_CLICK' }, actions: [{ type: 'NODE', destinationId: '7694:65922', navigation: 'SCROLL_TO',
  transition: { type: 'SCROLL_ANIMATE', easing: { type: 'EASE_OUT' }, duration: 0.3 }, resetVideoPosition: false }] }
```

- [ ] **Step 3: Kontrola po.** Dwie reakcje: `ON_HOVER` i `ON_CLICK > SCROLL_TO 7694:65922`.
- [ ] **Step 4: Odtwarzacz** (`node-id=6511-50443`). Klik „Zapytaj o kurs” na górze strony i po przewinięciu: widać formularz.

### Task 2 (zamknięte): Kotwice (N2)

Właściciel ustawił kotwice i potwierdził 1.12, że działają dobrze. Nic nie zmieniamy.

### Task 3 (wycofane): Karty tematów na Dla firm (N3)

Nic nie zmieniamy. Karty prowadzą do `6511:50443`, bo to wzór kursu krótkiego (właściciel, 1.12). Tak samo cztery kierunki prowadzą do wzoru kursu rocznego `6655:56172`.

### Task 4 (odłożone): „Zamów wycenę” w nagłówku Dla firm (N5)

**Figma:** `cta` `I6903:39566;6925:55493`, właściwość `label#33658:163`.

- [ ] **Step 1: Kontrola przed.** `label` = „Zapytaj o kurs”, klik przewija do `6903:39564`.
- [ ] **Step 2:** `setProperties({ 'label#33658:163': 'Zamów wycenę' })`.
- [ ] **Step 3: Kontrola po.** Etykieta zmieniona, `reactions` bez zmian, przycisk w całości w pasku (zrzut nagłówka).
- [ ] **Step 4: Ograniczenie do zapisania.** Otwarte menu to wspólna nakładka (`6788:33232`, `6933:66547`), więc na Dla firm nadal pokaże „Zapytaj o kurs”. W kodzie napis zależy od strony (plan C5).

### Task 5 ✓: Nowa strona otwiera się na górze (N4)

**Uwaga z wykonania:** zmiana akcji w źródle nagłówka dopisała ją na 5 ekranach obok nadpisanej (Kontakt obok przewinięcia); cofnięte od razu. Akcje w źródłach zmieniaj tylko razem z kontrolą instancji, które mają własne nadpisania. W nakładkach 10 zdublowanych linków ma teraz po jednej akcji. Reset ustawiony na widocznych wariantach; karty w innych filtrach listy bez zmian.

**Figma:** `NAVIGATE` z `ON_CLICK` na 11 ekranach, w 2 nakładkach i w źródłach. Wykonaj po zadaniach 11 i 12, bo zmieniają liczbę połączeń.

Sprawdzone 1.12 w odtwarzaczu na tej samej karcie: link z `resetScrollPosition: true` otwiera stronę na górze, obszar karty bez tego pola otwiera ją w połowie.

- [ ] **Step 1: Kontrola przed** (licz akcje `NAVIGATE` z `ON_CLICK` na widocznych warstwach, bez `resetScrollPosition === true`). Zapisz liczbę bez resetu i łączną dla ekranów, nakładek (`6788:33232`, `6933:66547`) i źródeł. Punkt odniesienia z 1.12, 11:01, przed zadaniami: ekrany 159 z 230, nakładki 26 z 30.
- [ ] **Step 2: Źródła.** `resetScrollPosition: true` na wszystkich `NAVIGATE` w `Header / Desktop / Default` `6788:32338` i `Section / Footer` `7058:12616` (zmiana nie wpływa na wygląd; nowych linków w źródłach nie dodajemy). Reszta pól akcji bez zmian.
- [ ] **Step 3: Kontrola pośrednia.** Zapisz, o ile spadła liczba na ekranach i w nakładkach.
- [ ] **Step 4: Warstwy własne**, potem warstwy w instancjach, które nadal nie mają resetu. Gdy API odmówi na warstwie, przerwij i zgłoś listę ID.
- [ ] **Step 5: Kontrola po.** Ekrany 0, nakładki 0, źródła 0; łączna liczba `NAVIGATE` i ich cele takie same jak w kroku 1.
- [ ] **Step 6: Odtwarzacz.** Z przewiniętej strony: karta na Liście kursów, „Dla firm” w nagłówku, logo, pozycja mega menu. Każda nowa strona jest na górze, menu zamknięte. Jeśli po wyborze z mega menu nakładka zostaje, sprawdź to ręcznie myszą i zgłoś osobno.

### Task 6: Ikony mega menu (N6)

**Figma:** `Header / Mega menu` `6994:40818`, pozycje `Header / Menu item`. Ikony jak na kartach kursów; tylko istniejące komponenty `Wrapper` (`6501:79812`) i ikony z pliku.

| Pozycja | ID | `Icon#4445:0` (Wrapper) | `Icon#6726:60` w Wrapperze |
|---|---|---|---|
| Grafika 3D | `6994:40825` | `6501:79913` grafika-3d | `6510:14839` deployed_code |
| Web Designer UI/UX | `6994:40826` | `6501:79905` web-i-ux | `6510:14611` screenshot_monitor |
| Grafika DTP | `6994:40827` | `6501:79929` dtp-i-druk | `6510:14803` print_add |
| Graphic Designer | `6994:40828` | `6501:79921` grafika-i-marketing | `6510:14833` campaign |
| Katalog kursów | `6994:40834` | `6501:79817` brand (bez zmiany) | `6510:14779` menu_book |
| Blender 3D od podstaw | `6994:40835` | `6501:79913` grafika-3d | `6510:14839` deployed_code |

- [ ] **Step 1: Kontrola przed.** 4 kierunki mają `24/alarm` (źródło zdalne), katalog i Blender `globe`.
- [ ] **Step 2: Ustaw** `Icon#4445:0` na pozycji, potem `Icon#6726:60` na zagnieżdżonym `Wrapper` (ścieżka `I<ID>;4445:16877`).
- [ ] **Step 3: Kontrola po.** Ikony jak w tabeli, 0 źródeł zdalnych w 6 pozycjach, zrzut `6994:40818`.
- [ ] **Step 4: Odtwarzacz** (`node-id=6511-50398`). Najedź na każdą pozycję: ikona się nie zmienia.

### Task 7: Menu działa na dotyk (N7)

**Pliki:** [2026-11-25-makieta-29-listopada.md](2026-11-25-makieta-29-listopada.md), zadanie C5.

Figma desktop bez zmian. `Header / mobile` otwiera menu kliknięciem (`Menu toggle` i `Submenu link`: `ON_CLICK`), więc mobile jest w porządku. W `app/` menu rozwijanych jeszcze nie ma.

- [ ] **Step 1:** W C5 zamień „Gotowe, gdy menu obsługuje Tab, Enter i Escape” na „Gotowe, gdy menu otwiera się kliknięciem i Enterem (najechanie tylko dodatkowo), zamyka Escapem i kliknięciem obok, a przycisk ma `aria-expanded`”. Reszta zdania bez zmian.
- [ ] **Step 2:** `python3 scripts/check_docs.py` → `Docs OK`.

### Task 8: Podsumowanie błędów widoczne po wysłaniu (N8)

**Pliki:** `app/components/contact-form.tsx:97-101`. **Figma:** opis komponentu `Contact form` `7518:20900`.

W Figmie akcja przewinięcia nie może wskazać warstwy z innego wariantu (podsumowanie jest tylko w `state=error`), więc prototyp zostaje bez zmian. Kod ma już fokus na podsumowaniu (linia 56); do sprawdzenia, czy nie zasłania go nagłówek.

- [ ] **Step 1: Test.** `cd app && npm run dev`, `/kontakt`, okna 390 × 844 i 1440 × 900: wyślij pusty formularz i uruchom w konsoli:

```js
const s = document.querySelector('form [tabindex="-1"]'), h = document.querySelector('header');
const r = s.getBoundingClientRect();
({ focused: document.activeElement === s, below: r.top >= h.getBoundingClientRect().bottom, inView: r.bottom <= innerHeight })
```

Oczekiwane: trzy razy `true` w obu oknach.
- [ ] **Step 2: Tylko gdy `below` jest `false`:** dopisz `scroll-mt-24` do `className` podsumowania i powtórz krok 1.
- [ ] **Step 3:** `npm run lint && npm run typecheck` → kod 0.
- [ ] **Step 4:** Dopisz na końcu opisu `Contact form`: „Po błędzie: przewiń do podsumowania błędów i przenieś na nie fokus.”

### Task 9 (odłożone): Data Blendera na liście kursów (N9)

**Figma:** strona Lists, `List / Courses` `5299:118675`: `I7175:51265;6601:86318` (All, 30) i `I7459:16303;6601:86318` (Grafika 3D, 3).

- [ ] **Step 1: Kontrola przed.** Oba teksty: „Zapytaj o termin”.
- [ ] **Step 2: Wpisz** „Najbliższy termin: 18.07.2026” (format jak na pozostałych kartach, data jak w mega menu). Przed zmianą wczytaj czcionkę z warstwy.
- [ ] **Step 3: Kontrola po.** Oba teksty zmienione, jedna linia, szerokość w karcie (405 px).
- [ ] **Step 4: Odtwarzacz** (`node-id=6511-50433`). Filtr „Grafika 3D” → „Wszystkie” → „Grafika 3D”: data zostaje.

### Task 11 ✓: Stopka prowadzi na każdą stronę (N10)

**Figma:** stopka na 11 ekranach; linki są nadpisaniami na ekranie i tak zostaje. Robi to właściciel; tu jest lista braków i kontrola.

**Reguła (właściciel, 1.12):** link nie prowadzi do strony, na której już jesteś. Na Kursie rocznym cztery kierunki nie mają celu, bo wszystkie są tą samą stroną wzoru. W źródle `5569:27701` linków nie dodajemy, bo ekrany przejęłyby link do samych siebie.

| Ekran | Brakuje (odczyt 1.12, po 11:01) |
|---|---|
| Kurs roczny | Dla firm `6903:39539`, O nas `3873:19308`, Kadra `6673:94144`, Prace absolwentów `6706:44967`, Kontakt `6023:35282` |
| Home | Rekrutacja `3873:19195`, Dofinansowanie `3873:19478` |
| Lista, Kurs krótki, Dla firm, Rekrutacja, Dofinansowanie, Kontakt, Prace, Kadra | O nas `3873:19308` |

Blog (poza zakresem) i strony prawne (brak ekranów) zostają bez akcji.

- [ ] **Step 1: Kontrola.** Odczytaj 12 pozycji na 11 ekranach. Oczekiwane: każda ma cel inny niż bieżący ekran; bez celu są tylko link do bieżącej strony i cztery kierunki na Kursie rocznym.
- [ ] **Step 2: Reset.** Nowe połączenia mają `resetScrollPosition: true`; pozostałe obejmuje zadanie 5.
- [ ] **Step 3: Odtwarzacz.** Kurs roczny, Home i Kurs krótki: kliknij 12 pozycji. Każda nowa strona jest na górze, link do bieżącej strony nic nie zmienia.

### Task 12 ✓: Przyciski bez akcji (N11)

**Figma:** `ON_CLICK` na istniejących przyciskach; hover zostaje. Przewinięcie: `SCROLL_TO`, `SCROLL_ANIMATE`, `EASE_OUT`, 0,3 s. Przejście: `NAVIGATE`, `transition: null`, `resetScrollPosition: true`. Liczba po @ to pozycja Y na ekranie.

| Ekran | Przycisk | Akcja |
|---|---|---|
| Kurs roczny | „Zapisz się na kurs” @2472 | przewiń do `6655:56265` |
| Kurs krótki | „Zapisz się na kurs” @2472 · „Zadaj pytanie” @4760 | przewiń do `7694:65922` |
| Lista kursów | „Zapytaj o termin” @1964 | przewiń do `7624:41509` |
| Lista kursów | „Zobacz kursy roczne” @1964 | przejdź do Home `6511:50398` |
| Rekrutacja | „Zadaj pytanie” @2430 | przewiń do `7655:44417` |
| Rekrutacja | „Zobacz kursy roczne” @2430 | przewiń do `7442:119598` |
| Dofinansowanie | „Poznaj szkołę” @2678 | przejdź do O nas `3873:19308` |
| Dofinansowanie | „Zadaj pytanie” @3042 i @3446 | przewiń do `7655:44501` |
| Dofinansowanie | „Zobacz kursy” @3042 | przejdź do listy `6511:50433` |
| Kontakt | „Zobacz kursy roczne” · „Zobacz kursy krótkie” @2260 | przejdź do `6511:50398` · `6511:50433` |
| Prace | „Zadaj pytanie” · „Przeglądaj kursy” @1940 | przejdź do `6023:35282` · `6511:50433` |
| Kadra | „Zadaj pytanie” · „Zobacz kursy” @2140 | przejdź do `6023:35282` · `6511:50433` |

„Zadzwoń” zostaje bez akcji: w pliku nie ma linków poza Figmę (decyzja 26.11).

- [ ] **Step 1: Kontrola przed.** 17 przycisków z tabeli nie ma `ON_CLICK`.
- [ ] **Step 2: Dopisz akcje** według tabeli.
- [ ] **Step 3: Kontrola po.** Bez `ON_CLICK` zostają tylko przyciski „Zadzwoń…”.
- [ ] **Step 4: Odtwarzacz.** Kliknij każdy z 17 przycisków.

### Task 10: Kontrola końcowa i zapis

- [ ] **Step 1: Pełne przejście w odtwarzaczu.** Home → mega menu → Kurs roczny → hero „Zapisz się na kurs” → formularz; Lista → Blender → hero „Zapisz się”, „Zobacz program” i „Zapytaj o kurs”; Dla firm → „Zamów wycenę” w hero; stopka. Każdy przycisk reaguje, każda strona zaczyna się od góry.
- [ ] **Step 2: Porównanie.** Zrzuty 11 ekranów przed i po: bez różnic (ikony zmieniają się tylko w nakładce menu).
- [ ] **Step 3: Zapis.** Wiersze z datą wykonania w [decisions.md](../decisions.md): N1, N4, N6, N10, N11 (Figma), N7–N8 (kod). Wiersz dopisz bez zmiany cudzych wierszy.
- [ ] **Step 4:** `python3 scripts/check_docs.py` → `Docs OK`. Zadania w tym pliku oznacz ✓.

## Do decyzji właściciela

1. „Zobacz kursy roczne” nie ma własnej strony, więc prowadzi na Home. Zgoda?
2. Wiersz z 25.11 w decisions.md mówi „bez linków do kursów” na Dla firm. Dopisać, że w prototypie karty prowadzą do wzoru kursu krótkiego?

Odłożone razem z treścią: Blender w filtrze „Najbliższe”, daty z zimy 2026/27, kolor karty Blendera na Home.
