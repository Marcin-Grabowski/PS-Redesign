# PS Hi-Fi · audyt Developer Handoff i Design-to-Code

Type: snapshot

**2 grudnia 2026 · Werdykt.** Desktop można przekazywać sekcjami do implementacji nadzorowanej. Przed przekazaniem wspólnego komponentu Media split trzeba rozstrzygnąć jego API i poprawić ucięcie tekstu na Mobile. Pełny handoff dla agenta pozostaje warunkowy także ze względu na rozbieżność między opisem Contact form a jego implementacją. Nie stwierdzono P0 blokującego rozpoczęcie całego projektu.

**Wynik checklisty.** 15 PASS, 18 WARNING, 3 FAIL, 2 NOT VERIFIED, 0 N/A. Ścisła zgodność wynosi **41,7%** (15/36 zweryfikowanych i mających zastosowanie punktów). Pokrycie wynosi **94,7%** (36/38 punktów). WARNING nie otrzymuje częściowego punktu. Pokrycie dotyczy kryteriów checklisty, a nie odsetka sprawdzonych warstw.

**Zakres i dowody.** Odczyt Figma MCP objął strony pliku, 11 par głównych ekranów, punkty startowe, strukturę obu Home, akcje wybranych ekranów, właściwości siedmiu Component Sets (Media split, Hero, Button, dwa Input, Accordion / Item, Contact form), wybrane referencje do warstw, kolekcje, style tekstowe i eksport dwóch zasobów. Sprawdzono screenshot konkretnego wariantu mobile. Wykorzystano figma-use, kryteria figma-design-to-code, site-architecture oraz kryteria responsywności i dostępności impeccable. Osobny skill design-system był niedostępny. Porównano dokumentację i źródła repozytorium. Odczyt reakcji nie zastępuje testu odtwarzacza, a kontrola kodu nie stanowi testu działającej aplikacji. PASS w kontroli próbkowej dotyczy opisanej próbki. [Komponent wejściowy](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7706-19937) · [Prototyp Desktop](https://www.figma.com/proto/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?page-id=367%3A11039&node-id=6511-50398&starting-point-node-id=6511%3A50398)

## Component Properties

Figma rozróżnia Variant dla odmiany komponentu, Boolean dla widoczności warstwy, Instance swap dla wymiennej instancji i Text dla edytowalnej treści. Nie wymaga każdej możliwej kombinacji wariantów. Dla wdrożenia liczy się to, czy wybrana właściwość zachowuje znaczenie po zmianie wariantu i czy opis odpowiada dostępnym opcjom. [Explore component properties](https://help.figma.com/hc/en-us/articles/5579474826519-Explore-component-properties)

| Komponent | Odczyt z projektu | Wniosek dla wdrożenia |
|---|---|---|
| Media split · 7706:19937 | 10 wariantów. Desktop 7706:19376 i Mobile 8531:3 wiążą image z mainComponent warstwy media, a cztery show-* z visible odpowiednich warstw. Image ma preferred values. | Te powiązania można zachować. Typy Boolean i Instance swap odpowiadają ich funkcji. |
| Media split · 5385:17474 | Instructor dostaje media=Section, content=Media split, viewport=Instructor i Property 4=desktop. Warstwy wykorzystują drugi komplet Show badge, Show description, Show button i Zdjęcie. Mobile 7017:91955 również używa Zdjęcie zamiast image. Obie właściwości zdjęcia mają ten sam default 5764:23694. | Figma ujawnia dwie drogi do podmiany tego samego slotu. Przed konsolidacją ustalić użycie instancji i zachowanie istniejących overrides. Sam język etykiet nie jest problemem. |
| Hero · 6440:44882 | Obok Show badge i Show description istnieją show-badge i show-description. Zestaw opisuje także warianty deprecated. | Potwierdzić powiązania i zakres każdej pary. Sama zbieżność nazw nie dowodzi, że można usunąć właściwość. |
| button · 6501:61124 | 30 wariantów, 3 rodzaje × 5 stanów × 2 powierzchnie. Label jest Text, ikony mają niezależną widoczność Boolean i Instance swap. | Dobry wzorzec. Disabled i focus są reprezentowane. Przy mapowaniu do kodu uwzględnić stany przeglądarki. |
| Input · 5979:45920 i 6726:45029 | Pierwszy ma pięć stanów i Text placeholder. Drugi eksponuje label, placeholder, helper-text, value i dwa przełączniki. Jego opis wymienia także hover i focus, lecz selektor state ma jedynie default, filled, disabled i invalid. | Wskazać, z którego źródła ma korzystać formularz i skąd dziedziczy focus. Nie łączyć automatycznie obu zestawów. |
| Accordion / Item · 6516:68391 | Teksty title, subtitle, description, opcjonalne części show-*, osie theme, open i state. Open ma wartości false/true jako Variant. | Uzasadnione, gdy otwarcie reprezentuje zmianę układu lub interakcję. Brak osobnego wariantu focus wymaga sprawdzenia wzorca klawiaturowego przed odbiorem. |
| Contact form · 7518:20900 | 4 konteksty × 5 stanów, m.in. sending i failed. Widoczność nagłówka i notki kontrolują dwa Boolean. Opis wskazuje ContactForm z type i state. W repozytorium eksportowana funkcja ContactForm() nie przyjmuje props i zarządza stanem przez useActionState. | Rozdzielić kontekst formularza od stanu wysyłki. Ustalić źródło kontekstu i sposób wywołania. Nie przekazywać fikcyjnego prop state. |

## Checklista

Identyfikatory w ostatniej kolumnie prowadzą do tabeli problemów. NOT VERIFIED oznacza brak podstaw do rozstrzygnięcia.

| ID | Kryterium | Status | Dowód lub granica |
|---|---|---|---|
| A1 | Pages, Sections, Frames | PASS | Foundations, Design tokens, Components, Sections, Screens i Archive. Ekrany obu platform w nazwanych Sections. |
| A2 | Nazewnictwo warstw | WARNING | Home ma semantyczne Section / Hero i Header. W źródłach jest także Section 1 wokół Input. H5. |
| A3 | Oddzielenie roboczych od finalnych | WARNING | Mobile ma Inbox i dwa stare elementy ukryte w ekranie listy. oldHeader / mobile leży obok aktualnego Header. H5. |
| A4 | Ready for development | WARNING | devStatus ma wartość null na 22 głównych ekranach i obu sekcjach. Tekst Ready w opisie Hero ma inny zakres. H4. |
| A5 | Struktura Desktop i Mobile | PASS | Wszystkie 11 głównych typów stron ma odpowiednik. Blog ma dwa osobne ekrany Desktop i wymaga decyzji zakresowej. |
| A6 | Elementy powielone lub zbędne | WARNING | Dwa zestawy Input oraz stare instancje na liście mobile wymagają rozróżnienia przeznaczenia. H3, H5. |
| B1 | Collections, Groups, Modes | WARNING | Primitive 337, Semantic 197 (Desktop/Mobile), Prototype 139. Semantic zawiera prototype/test/Web design. H6. |
| B2 | Nazwy Variables i Styles | WARNING | 30 stylów tekstu w rolach heading, body, subtitle, caption. Nazwy prototype/test/sh5 i sh6 bez kontekstu w nazwie. H6. |
| B3 | Primitive → Semantic | PASS | color/text/primary w obu trybach rozwiązuje się przez VARIABLE_ALIAS do color/neutral/950. Próbka jednego tokenu. |
| B4 | Zduplikowane zmienne | NOT VERIFIED | Grupy prototype/test i prototype/test 2 mają częściowo te same końcówki. Równoważność zachowania wymaga analizy odwołań i zapisów w interakcjach. |
| B5 | Struktura komponentów | WARNING | Sekcje Home są instancjami. Instructor wprowadza obce wartości do osi Media split. H1. |
| B6 | Variants i Component Properties | FAIL | Sprawdzone powiązania i rozbieżności opisano wyżej. H1. |
| B7 | Kompletność stanów | WARNING | Button i Contact form mają czytelne stany. Input rozchodzi się z opisem. H3. |
| B8 | Reuse w kodzie | WARNING | Istnieją Button, Input i ContactForm. Dokumentacja API formularza wymaga uzgodnienia z kodem. H2. |
| C1 | Auto Layout | PASS | Home Desktop ma pionowy Auto Layout. Hero używa grid, a Media split zmienia grid na pionowy układ na Mobile. |
| C2 | Constraints | WARNING | Header Home ma STRETCH, ale w stanie zapisanym wystaje po 240 px z obu stron. Header listy mieści się w 1440 px. H7. |
| C3 | Hug, Fill, Fixed | FAIL | Dwie etykiety Fixed 588 px w wierszach Fill 350 px. H8. |
| C4 | Padding, Gap, Alignment | PASS | W Media split odstępy poziome/górne wynoszą 80/96 na Desktop i 20/48 na Mobile. Hero rezerwuje 160 px u góry zgodnie z regułą absolutnego nagłówka. |
| C5 | Min/Max Width | PASS | W sprawdzonym Hero i Media split container jest Fill z maxWidth 1280 i zwęża się do 350. Brak minWidth na tych kontenerach jest zgodny z takim układem. |
| C6 | Spójność komponentów między viewportami | WARNING | Warianty Media split używają różnych właściwości zdjęcia, mimo wspólnego slotu. H1. |
| C7 | Breakpointy i zakres pośredni | WARNING | Reguła siatki podaje mobile <768, tablet 768–1023, desktop ≥1024. Dla przejścia grid → stack w Media split trzeba powiązać wariant z konkretnym progiem. H9. |
| C8 | Zmienna długość treści | FAIL | Ten sam tekst zawija się w czterech wierszach listy, w dwóch kolejnych jest ucięty już przy przykładowej długości. Potwierdzone zrzutem. H8. |
| D1 | Adnotacje zachowania | NOT VERIFIED | Brak adnotacji na sprawdzonych korzeniach Home i Hero. Istnieją opisy komponentów i dokumentacja repo. Brak pełnego przeglądu adnotacji potomków. |
| D2 | Dokumentacja komponentów | WARNING | Istnieją opisy przeznaczenia i opcje. Input i Contact form mają wykazane rozbieżności. H2, H3. |
| D3 | Dokumentacja stanów interaktywnych | WARNING | Opis Button odpowiada selektorowi. Deklarowane hover i focus w Input wymagają wskazania rzeczywistej realizacji. H3. |
| D4 | Prototypy i interakcje | WARNING | Desktop ma dwa flow starts, Mobile jeden. W Home są dwie akcje NAVIGATE bez celu. H10. |
| D5 | Formularze i komunikaty | WARNING | Contact form rozróżnia błąd walidacji, wysyłkę, powodzenie i awarię. Przeniesienie czterech kontekstów do aplikacji wymaga decyzji. H2. |
| D6 | Informacje o dostępności | PASS | Istnieje dokument dostępności, wariant focus Button i jawna obsługa focus na podsumowaniu błędów oraz sukcesie w ContactForm. Ocena dotyczy informacji dla wykonawcy. |
| D7 | Przygotowanie ikon, SVG i grafik | PASS | W repo są SVG Material Symbols. Próbka ikony listy eksportuje się do SVG 24 × 24 z viewBox, zdjęcie media/people-at-desk do PNG. |
| D8 | Zachowania niestandardowe | PASS | AGENTS.md wyjaśnia absolutny header i rezerwę miejsca pod mega-menu. Istnieje osobna dokumentacja paneli i prototypu. |
| E1 | Kontekst przez MCP | PASS | Dostęp do obu wskazanych ID i hierarchii pliku potwierdzony. |
| E2 | Struktura warstw i komponentów | PASS | Odczytano dzieci Home, typy węzłów, osie, definicje i componentPropertyReferences. |
| E3 | Zmienne i tokeny przez MCP | PASS | Odczytano trzy kolekcje, tryby, wartości i przykładowy alias. |
| E4 | Zasoby przez MCP | PASS | Eksport próbny zdjęcia do PNG 64 px zwrócił 7715 bajtów, ikony do SVG 1035 znaków. |
| E5 | Mapowanie do kodu | WARNING | get_code_connect_map dla zestawu Button zwrócił pustą mapę. Repo zawiera odpowiednik. Formularz ma dodatkowo rozbieżne API. H2. |
| E6 | Etapowa implementacja | PASS | Wydzielone bazowe kontrolki, instancje sekcji i pary ekranów pozwalają odbierać kolejne części osobno. |
| E7 | Reguły dla agentów | PASS | repository/AGENTS.md definiuje ścieżki, tokeny, wyjątek nagłówka i ograniczenia danych demo. Jest też app/CLAUDE.md. |
| E8 | Niejednoznaczności dla AI | WARNING | Znane nierozstrzygnięte kwestie dotyczą API Media split, kontekstów formularza i wersji pośredniej. H1, H2, H9. |

## Problemy i kolejność prac po akceptacji

| ID | Obszar | Lokalizacja / Node ID | Status | Problem | Zalecenie i znaczenie dla dewelopera oraz AI | Priorytet |
|---|---|---|---|---|---|---|
| H8 | Mobile · tekst | 8531:3, wiersze 8531:17 i 8531:18 | FAIL | Label 588 px wystaje poza wiersz 350 px. Na zrzucie urywają się oba zdania. | Przyjąć zachowanie sąsiedniego wiersza 8531:13, gdzie marker ma 24 px, a label zajmuje pozostałe 322 px. Sprawdzić zawijanie przy dłuższej treści. Deweloper dostaje kryterium odbioru, AI nie przeniesie Fixed do CSS. | P1 |
| H1 | API komponentów | 7706:19937, 5385:17474, 7017:91955, 6440:44882 | FAIL | Instructor zaburza domeny trzech osi. Slot zdjęcia jest sterowany przez dwa klucze. Hero ma podobnie nazwane pary wymagające weryfikacji. | Najpierw zinwentaryzować overrides i powiązania. Ustalić osobny typ lub zestaw dla Instructor oraz jeden kontrakt slotu. Zweryfikować zachowanie instancji po zmianie wariantu. Deweloper otrzyma prawidłowe typy, agent nie wygeneruje viewportu Instructor. | P1 |
| H2 | Figma → kod | 7518:20900, 6501:61124, app/components/contact-form.tsx | WARNING | Opis formularza sugeruje props nieobsługiwane przez aktualną funkcję. Dla zestawu Button brak wyniku Code Connect. | Uzgodnić mapę czterech kontekstów i właściciela stanu wysyłki. Dla Button zapisać mapę wariantów lub opublikować Code Connect, jeśli zespół go używa. Deweloper wykorzysta istniejący kod, AI dostanie poprawną sygnaturę. | P1 |
| H3 | Input i stany | 5979:45920, 6726:45029 | WARNING | Dwa Input o różnym zakresie. Opis drugiego obiecuje dwa niedostępne warianty. | Wskazać canonical Input i kompozycję Field. Uzgodnić dokumentację focus/hover z implementacją. Deweloper może odtworzyć fokus, agent trafia do właściwego źródła. | P2 |
| H4 | Zakres wydania | 6530:77736, 8250:10454 | WARNING | Brak statusu na sekcjach i 22 ekranach. | Oznaczyć zatwierdzone jednostki Ready for development albo wskazać ich ID w zatwierdzonym manifeście wydania. Obaj wykonawcy rozpoznają zakres odbioru. | P2 |
| H5 | Wersje robocze | 7022:102286, 8539:15429, 5979:45920 | WARNING | Stare warstwy obok aktualnych, ogólny Section 1. | Wskazać źródła aktywne i przeznaczenie legacy. Deweloper znajdzie właściwy przykład, agent pominie ukryty wzorzec. | P2 |
| H6 | Tokeny | Semantic, VariableID:5313:175331 | WARNING | Zmienne testowe w Semantic utrudniają wybór tokenów do eksportu. | Rozróżnić tokeny wdrożeniowe i stan prototypu w regułach eksportu. Sprawdzić zależności przed przenoszeniem. Deweloper i generator zachowają jeden zestaw ról UI. | P2 |
| H7 | Header Home | 6797:38441 w 6511:50398 | WARNING | Szerokość 1920, x = −240 w przycinanym ekranie 1440. Nie ustalono, czy traci się interaktywny element. | Zachować zamierzony absolute. Potwierdzić zasięg tła i hit area względem Header listy 6511:50433. Deweloper i agent dostaną jednoznaczne reguły szerokości. | P2 |
| H9 | Responsywność | 7706:19376, 8531:3, strona Layout & grid 6501:79810 | WARNING | Same makiety 1440/390 i progi siatki nie rozstrzygają układu tej sekcji na tablecie. | Określić próg przełączenia kolejności i kolumn. Zweryfikować przy szerokościach po obu stronach progu. Deweloper może dobrać media query, agent otrzyma test akceptacyjny. | P2 |
| H10 | Prototyp · Home | I6511:50427;6322:82815, I6511:50431;7440:72081 | WARNING | Dwie akcje NAVIGATE z destinationId=null. Przycisk dofinansowania ma równocześnie poprawny ON_CLICK i pusty AFTER_TIMEOUT. | Potwierdzić rolę pustych akcji w playerze. Deweloper zachowa działający link, agent nie będzie interpretował pustego timeout jako wymagania nawigacji. | P2 |

## Architektura informacji i prototyp

Główna ścieżka rekrutacyjna ma odczytywalne cele. Na Desktop Home 6511:50398 zawiera cztery akcje NAVIGATE do katalogu 6511:50433, a katalog dwanaście do wzoru kursu krótkiego 6511:50443. Na Mobile katalog 7022:102286 ma sześć takich odwołań do 7056:22145. Liczby dotyczą definicji reakcji w drzewie, w tym instancji. Nie mierzą kliknięć użytkownika ani widocznych linków.

Mapa strony rozróżnia grupę menu „Kursy”, katalog pod /kursy-krotkie/ i konkretny kurs pod /kursy-krotkie/{slug}/. Cztery kierunki roczne zachowują własne płaskie adresy. Wiele kart celowo otwiera tę samą makietę wzorcową. Dla implementacji źródłem docelowego URL powinna być mapa i identyfikator kursu. Dwa ekrany bloga są na stronie Desktop, w głównej sekcji Mobile brak pary dla bloga. Potwierdzić zakres wydania przed estymacją. Pełny audyt tras produkcyjnych, przekierowań i nawigacji klawiaturą wykracza poza to, co potwierdza graf prototypu. [Mapa strony](../architecture/site-map.md)

## Warunki przekazania

1. **Przed wdrożeniem Media split** zatwierdzić publiczne osie, znaczenie Instructor, właściwość zdjęcia oraz zachowanie istniejących overrides. Ustalić zasady zawijania i próg tablet. Weryfikacja obejmuje oba problematyczne wiersze oraz oba viewporty.
2. **Przed integracją formularza** ustalić, skąd bierze się kontekst general/course-annual/course-short/business, jak pokazać failed i ponowić wysyłkę, który Input jest wzorcowy i jak odtworzyć focus. Obecny kod przenosi fokus na podsumowanie błędów lub sukcesu.
3. **Przed odbiorem zestawu ekranów** wskazać gotowe ID, decyzję o Mobile Blog i szerokości referencyjnej. Starszy indeks repo podaje Mobile 360, aktualne ekrany mają 390. 360 px nadal może być szerokością testową. Uzgodnić rolę danych demonstracyjnych z AGENTS.md.
4. **Przed samodzielną pracą agenta** przekazać mapę komponentów do plików, listę tokenów eksportowych i mapę tras. Sprawdzić w odtwarzaczu menu, formularz, widoczność CTA w nagłówku i dwa puste cele. W kolejności implementacji zacząć od tokenów i kontrolek, następnie odebrać jedną parę ekranów katalogu z kartą kursu, potem kolejne sekcje.

## Podstawa oceny

Figma zaleca komponenty dla powtarzalnych elementów, zmienne dla wartości projektowych, semantyczne nazwy, Auto Layout i mapowanie komponentów do istniejącego kodu. Priorytety oraz wynik procentowy w tym raporcie są metodą audytu projektu. [Structure your Figma file for better code](https://developers.figma.com/docs/figma-mcp-server/structure-figma-file/) · [MCP server best practices](https://help.figma.com/hc/en-us/articles/34855090823063-MCP-server-best-practices) · [Optimize design files for developer handoff](https://help.figma.com/hc/en-us/articles/360040521453-Optimize-design-files-for-developer-handoff)

Dowody projektowe obejmują [reguły agentów](../../AGENTS.md), [decyzje właściciela](../decisions.md), [specyfikację siatek i komponentów](../design-system/figma/figma-strony-komponentow.md), [zasady dostępności](../design-system/figma/figma-dostepnosc.md), [Button w aplikacji](../../app/components/ui/button.tsx) i [ContactForm w aplikacji](../../app/components/contact-form.tsx).
