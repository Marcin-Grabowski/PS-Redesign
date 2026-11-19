# Braki makiety PS lo-fi: plan na 30.10.2026

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Cel:** domknąć makietę lo-fi w Figmie tak, żeby każdy link z menu i stopki prowadził do istniejącej, wypełnionej treścią ramki, a makieta nie zawierała zmyślonych danych.

**Podejście:** wszystkie zmiany w pliku Figma przez `use_figma` (Plugin API). Nowe podstrony powstają jako kopie istniejących ramek-szablonów, a treść pochodzi wyłącznie z repo. Brakujące ikony importujemy z Material Symbols jako komponenty w stylu już używanym w pliku.

**Narzędzia:** Figma, plik `KEeYXa2v9EHcMh95C4xxpc`, sekcja „PS lo-fi” `3873:18430` (strona Work). Skills: `figma:figma-use` i `figma:figma-generate-design`. Ikony: Material Symbols Outlined, pobierane skryptem `docs/design-system/icons/pobierz-ikony.sh`.

**Źródła:** `PRODUCT.md`, `copy-deck.md`, `prototype/*.html`, `docs/design-system/icons/ikony-material-symbols.md`, `docs/archive/2026-10-25-summary.md`.

## Ograniczenia globalne

- **Fakty:** tylko z `prototype/*.html`, `copy-deck.md` albo publishingschool.pl.
- **Nic zmyślonego:** `PRODUCT.md` zabrania wymyślania liczby absolwentów, wyników zatrudnienia, prac absolwentów oraz zdjęć kadry i sali. Brakujące materiały oznaczamy `[PRACA]`, `[ZDJĘCIE]`. **Wyjątek (decyzja użytkownika 30.10):** opinie i ocena w makiecie mają być zmyślone, więc zadanie 1 cofnięte.
- **Kadra:** imiona zmyślone, z inicjałem nazwiska i tytułem „mgr”. Portrety zostają placeholderami.
- **Ramki stron:** szerokość 1440, w sekcji `3873:18430`, nazwy po polsku (np. „Kontakt”).
- **Odstępy:** tylko tokeny `padding/*` (padding) i `gap/*` (gap). Nie przypinamy gapu w ramkach z `SPACE_BETWEEN`.
- **Style tekstu:** tylko istniejące, bez tworzenia nowych.
- **Hero:** górny padding co najmniej `padding/20`. Pierwsze przyciski sekcji pod hero centered stoją na y=637.
- **Breadcrumb:** „Strona główna › [sekcja] › [strona]”, bieżąca strona w stanie Active.
- **Karty:** górny padding 8 (`padding/2`) zostaje, bo służy do hover lift. Projekt kart jest odłożony.
- **Praca równoległa:** użytkownik pracuje w Figmie w tym samym czasie. Przed edycją czytamy aktualny stan i nie nadpisujemy jego układu.
- **Repo:** nic nie wysyłamy na GitHub i nie commitujemy bez prośby.

## Na co uważać przy przeglądzie

1. **Placeholder po wymianie hero.** Nowa instancja hero przywraca „Home > Home > Application”, jak 29.10 na 3 stronach. Po każdej nowej ramce: skan breadcrumbów ma dać 0 trafień „Application”.
2. **Kolor ikony po `swapComponent`.** Podmieniona ikona traci kolor marki (Faktura VAT i Kadra 29.10). Po każdej podmianie: kolor wektora równy ikonie obok.
3. **Nieaktualny układ instancji po dodaniu dziecka w komponencie.** Link „Kadra” w stopce nachodził na sąsiedni link. Po zmianie komponentu: odstęp między elementami w każdej instancji, nie tylko w komponencie.
4. **Ucięty nagłówek.** Nagłówki z `WIDTH_AND_HEIGHT` nie zawijają dłuższego tekstu (funding-tabs 29.10). Po wpisaniu treści: szerokość tekstu nie większa niż szerokość rodzica.
5. **Zmyślona treść w kopii szablonu.** Kopia ramki przenosi teksty innej strony (np. „Pomagamy przejść przez wniosek” na Blogu). Po wypełnieniu: skan na teksty z ramki-źródła, `<grupa>`, `Autor`, `Text` i `Button` ma dać 0 trafień.

---

### Zadanie 1: Usunąć zmyślone opinie i ocenę (priorytet)

**Stan:** Home (`5698:37299`) i O szkole (`3873:19308`) pokazują 5 cytatów podpisanych „opinia z Google” i „4.9 / 5.0 (ponad 280 opinii)”. W repo tych liczb ani cytatów nie ma, a commit `630b0bf` zastąpił je oznaczeniami `[OPINIA]`.

**Interfejs:** sekcje `testimonials` (Home) i `reviews-carousel` (O szkole).

- [ ] **Krok 1:** w każdej karcie opinii ustawić cytat „[OPINIA] Miejsce na prawdziwą opinię z wizytówki Google szkoły. Wkleić dosłownie, z imieniem autora.” (tekst z `prototype/index.html:177`). Podpis: „[IMIĘ] · [KURS]”.
- [ ] **Krok 2:** ocenę „4.9 / 5.0 (ponad 280 opinii)” zamienić na „[OCENA] do uzupełnienia”. Gwiazdki szare (jak w `prototype/index.html:176`).
- [ ] **Krok 3:** weryfikacja. Skan obu ramek na „opinia z Google”, „4.9” i „280” daje 0 trafień, zrzut sekcji pokazuje oznaczenia.

### Zadanie 2: Przycisk w nagłówku zgodny z PRODUCT.md

**Stan:** 29.10 przycisk zmieniono na „Zapytaj o kurs” (według `prototype/*.html`). `PRODUCT.md` i `copy-deck.md` ustalają „Zapisz się”, zgodnie z zasadą nr 1 (ścieżka zapisu zawsze widoczna).

- [ ] **Krok 1:** w instancjach `header` na wszystkich ramkach poza Dla firm ustawić etykietę `cta` na „Zapisz się”. Na Dla firm zostaje „Zapytaj o szkolenie”.
- [ ] **Krok 2:** weryfikacja. Na 10 obecnych ramkach skan nagłówków daje 9 trafień „Zapisz się” i 1 „Zapytaj o szkolenie”. Nowe ramki z zadań 4–7 dziedziczą „Zapisz się” z szablonu.

### Zadanie 3: Ikony — pobranie, import, podmiana

**Pliki:** `docs/design-system/icons/pobierz-ikony.sh`, `docs/design-system/icons/ikony-material-symbols.md` (sekcja D). Strona Figmy „icon” `464:32699`.

**Wzorzec:** ikony 24 px są w serii `5458:*` (np. `paid` `5458:36444`), ikony 48 px do Art-icon w serii `5460:*` (np. `computer` `5460:55615`). Nowe komponenty mają mieć ten sam rozmiar, nazwę równą nazwie Material Symbols i kolor przez fill wektora.

- [ ] **Krok 1:** `bash docs/design-system/icons/pobierz-ikony.sh ikony-material --brakujace`. Oczekiwane: „Pobrano 22 ikon”.
- [ ] **Krok 2:** zaimportować 22 SVG (`figma.createNodeFromSvg`) na stronę „icon” jako komponenty 24 px. 5 z nich (`history`, `verified`, `receipt_long`, `assignment`, `workspace_premium`) także w wersji 48 px. Zwrócić ID nowych komponentów.
- [ ] **Krok 3:** podmienić 5 ikon (rozmiar 24, social-proof):
  - „Od 1998 roku” na 7 stronach: `calendar_month` → `history`,
  - „Szkoła w rejestrze MEN” na 6 stronach: `check_circle` → `verified`,
  - „Faktura VAT” na Dla firm: `description` → `receipt_long`,
  - „Wniosek KFS” na Dla firm: `paid` → `assignment`,
  - „6 lat” na Kursie krótkim: `schedule` → `workspace_premium`.
- [ ] **Krok 4:** weryfikacja. Kolor wektora po podmianie równy ikonie obok (punkt 2 w „Na co uważać”), zrzut social-proof na Dla firm i Home.
- [ ] **Krok 5:** w `docs/design-system/icons/ikony-material-symbols.md` (sekcja D) przenieść te 5 pozycji do tabeli „podmienione”.

### Zadanie 4: Podstrona Kontakt

**Źródło:** `copy-deck.md` (sekcja „Kontakt”), `prototype/kontakt.html`. **Szablon:** ramka Kadra `5855:54646` (hero centered + jedna sekcja + cta-final).

- [ ] **Krok 1:** zduplikować Kadrę, nazwać „Kontakt” i ustawić za Blogiem w sekcji.
- [ ] **Krok 2:** treść hero:
  - H1 „Kontakt”,
  - lead „Zadzwoń albo napisz. Odpowiadamy codziennie w godzinach 9:00–20:00.”,
  - breadcrumb „Strona główna › Kontakt”.
- [ ] **Krok 3:** 4 karty z copy-deck, z ikonami `call`, `mail`, `location_on`, `schedule`:
  - Telefon: „+48 504 068 626 · +48 12 411 65 66”,
  - E-mail: „sekretariat@publishingschool.pl”,
  - Adres: „ul. Kosynierów 15B, II piętro, 31-572 Kraków”,
  - Sekretariat: „pon–pt, 12:30–18:30”.
- [ ] **Krok 4:** formularz z komponentów Input: pola Imię, E-mail, Telefon (opcjonalne), Wiadomość. Przycisk „Wyślij wiadomość”, pod nim „Odpowiemy najpóźniej następnego dnia roboczego.”
- [ ] **Krok 5:** weryfikacja według punktów 1 i 5 w „Na co uważać”, zrzut całej ramki.

### Zadanie 5: Podstrona Prace absolwentów

**Źródło:** `prototype/prace-absolwentow.html`, `copy-deck.md` (menu: „Galeria portfolio”). Prac nie mamy, więc tylko oznaczone miejsca.

- [ ] **Krok 1:** zduplikować Kadrę, nazwać „Prace absolwentów” i ustawić breadcrumb „Strona główna › O nas › Prace absolwentów” (albo 2 poziomy, jeśli hero ich nie ma, jak na Kadrze).
- [ ] **Krok 2:** filtry kierunków takie jak na Kadrze: Wszyscy, DTP, Web i UX, Grafika 3D, Graphic Designer, Kursy krótkie.
- [ ] **Krok 3:** siatka 6 kart: obraz z biblioteki media, podpis „[PRACA] tytuł pracy · [KIERUNEK] · [ROK]”.
- [ ] **Krok 4:** weryfikacja według punktów 1 i 5 w „Na co uważać”. Brak nazwisk i opisów prac poza oznaczeniami.

### Zadanie 6: Trzy brakujące kursy roczne

**Źródła:** `prototype/kurs-grafika-3d.html`, `prototype/kurs-grafika-dtp.html`, `prototype/kurs-graphic-designer.html`. **Szablon:** „Kurs roczny / Web Designer UI/UX” `4129:28137`.

- [ ] **Krok 1:** zduplikować szablon 3 razy, nazwy „Kurs roczny / Grafika 3D”, „Kurs roczny / Grafika DTP”, „Kurs roczny / Graphic Designer”.
- [ ] **Krok 2:** w każdej kopii podmienić teksty sekcji hero, audience, learning-outcomes, curriculum (moduły i godziny), career-paths, pricing i faq na treść z pliku kierunku. Breadcrumb „Strona główna › Kursy roczne › [kierunek]”.
- [ ] **Krok 3:** weryfikacja. W żadnej kopii nie ma słów „Figma”, „WordPress” ani „UI/UX” poza miejscami, gdzie występują w pliku kierunku (punkt 5 w „Na co uważać”). Zrzut hero każdej kopii.

### Zadanie 7: Artykuł bloga

**Źródło:** `prototype/blog-artykul.html` („Jak zbudować pierwsze portfolio UX bez doświadczenia”). **Szablon:** ramka Blog `5385:23302` (hero) i sekcje tekstowe z O szkole.

- [ ] **Krok 1:** nowa ramka „Blog / Artykuł”:
  - breadcrumb „Strona główna › Blog › Jak zbudować pierwsze portfolio UX…”,
  - meta: Kariera · 12.09.2026 · 6 min czytania,
  - treść artykułu z pliku,
  - na końcu CTA „Zobacz kurs Web Designer UI/UX”.
- [ ] **Krok 2:** weryfikacja według punktów 1, 4 i 5 w „Na co uważać”.

### Zadanie 8: Menu rozwijane Zapisy ▾ i O nas ▾

**Źródło:** `copy-deck.md` (sekcja „Menu (mega menu)”). **Stan:** komponent `header` `3938:19328` ma warianty `nav` i `nav-menu-courses` (tylko menu kursów).

- [ ] **Krok 1:** sprawdzić `nav-menu-courses` z copy-deck: grupy Kursy roczne, Kursy krótkie (Najbliższe terminy, Katalog kursów, Kurs w Twoim terminie) i Kategorie. Poprawić różnice.
- [ ] **Krok 2:** dodać wariant `nav-menu-zapisy`: Jak się zapisać, Dofinansowania. Opisy z copy-deck.
- [ ] **Krok 3:** dodać wariant `nav-menu-o-nas`: O szkole, Kadra, Prace absolwentów. Opisy z copy-deck.
- [ ] **Krok 4:** weryfikacja. Zrzut 3 wariantów, każda pozycja menu ma odpowiadającą ramkę w sekcji.

### Zadanie 9: Kontrola architektury na koniec dnia

- [ ] **Krok 1:** zebrać wszystkie etykiety linków z nagłówka (3 menu) i stopki i dopasować je do nazw ramek. Oczekiwane: każdy link ma ramkę. Wyjątki z założenia: Formularz zapisu (sekcja na stronie kursu), Polityka prywatności, RODO, Procedura reklamacyjna.
- [ ] **Krok 2:** skan wszystkich ramek na „Application”, `<grupa>`, „Autor”, „Lorem”, `Text`, `Button` i „opinia z Google”. Oczekiwane: 0 trafień.
- [ ] **Krok 3:** zaktualizować `docs/archive/2026-10-25-summary.md` (sekcja Figma: liczba stron i co zostało).

## Poza dzisiejszym zakresem

- Wersja mobilna: brak ramek 375 px. Wymaga osobnego planu.
- Strony prawne (Polityka prywatności, RODO, Procedura reklamacyjna): brak treści w repo.
- Stan „nabór zamknięty” na Home (`PRODUCT.md`, Operating Context).
- Projekt kart (odłożony) i konwersja (osobny etap).
- Prototyp: linki kliknięć między ramkami, w tym zakładka „Kursy krótkie” na Jak się zapisać.
