# Front-end Hi-Fi: projekt wdrożenia

Type: living
Status: approved

Projekt wdrożenia makiety Figma PS-Hi-Fi (`KEeYXa2v9EHcMh95C4xxpc`, odczyt przez Figma MCP 3.12.2026) w `app/`. Plan etapów: [2026-12-03-frontend-hi-fi.md](../plans/2026-12-03-frontend-hi-fi.md). Podstawa: [AGENTS.md](../../AGENTS.md), [PRODUCT.md](../../PRODUCT.md), [decisions.md](../decisions.md), [site-map.md](../architecture/site-map.md), [audyt handoff z 2.12](../audits/2026-12-02-developer-handoff.md).

## 1. Cel

Wersja v1.0.0: kompletna, działająca strona demonstracyjna Publishing School według Figmy Hi-Fi, do portfolio UX/UI i prezentacji klientowi (decyzja z 3.12). Bez wdrożenia komercyjnego i migracji domeny. 11 stron z mapy strony (bez bloga) i strony pomocnicze, zgodne z Figmą przy 390 i 1440 px i poprawne pomiędzy. Kod jest fundamentem dalszych wersji ([roadmap](../roadmap.md)), nie jednorazową makietą. Projekt strony prowadzi do zapisu (PRODUCT.md), więc formularz, CTA w nagłówku i ścieżki zapisu są częścią każdego etapu, nie dodatkiem.

- **Cele v1.0.0:** design system w kodzie (tokeny Primitive i Semantic jako jedyne źródło kolorów, typografii i odstępów); reużywalne komponenty, sekcje 1:1 z rodzinami komponentów Figmy; wszystkie zaakceptowane podstrony; responsywność Mobile, Tablet, Desktop; działająca nawigacja i interakcje zgodne z prototypem Figmy; filtrowanie kursów; galeria z lightboxem; formularze w trybie demonstracyjnym; lokalne typowane dane; statyczne generowanie stron (SSG); podstawowe SEO; WCAG 2.2 AA; testy jednostkowe, funkcjonalne i wizualne; uruchomienie lokalne; opcjonalna publikacja demonstracyjna na Vercelu po osobnej akceptacji.
- **Poza zakresem v1.0.0** ([backlog](../backlog.md)): hosting produkcyjny, migracja domeny i WordPressa, produkcyjny CMS, baza danych, rzeczywista wysyłka e-maili (D9), integracja n8n, komunikator AI, przekierowania produkcyjne (301 i 410), blog, zmiany w Figmie (rozdz. 9 to tylko propozycje).
- **Anty-cele:** zmyślone treści w kodzie (opinie, nauczyciele, terminy, prace); równoległe tokeny obok Semantic; jednorazowa makieta lub strona-katalog komponentów; Impeccable zmieniający zatwierdzony design.

## 2. Ograniczenia

- Stos bez zmian: Next 16.4.6, React 19.3, TypeScript strict, Tailwind 4, shadcn `base-nova` na Base UI. Zmiany: narzędzia testowe (N1), usunięcie `next-themes` i `lucide-react`. `shadcn` jest zależnością deweloperską (CLI i plik `shadcn/tailwind.css` czytany przy buildzie). Node `>=24.15.0 <25` (`app/.nvmrc`).
- Architektura: rozdzielenie UI od danych i logiki, kompozycja zamiast przełączników, responsywność przez CSS (bez duplikowania komponentów per viewport), tokeny zamiast wartości wpisanych ręcznie, typy TypeScript, semantyczny HTML. YAGNI, DRY, KISS: bez abstrakcji i infrastruktury na zapas.
- Next 16: `proxy.ts` zamiast `middleware`; przed kodem czytać przewodnik w `app/node_modules/next/dist/docs/`.
- AGENTS.md: sekcje płaskie, jeden gradient `bg/gradient`, nagłówek 80 px pozycjonowany absolutnie z rezerwą `spacing/hero/top`, kolory tylko z Semantic, nic z Preline, ścieżka `app/components/ui/` bez zmian.
- Decyzje z 3.12 (w [decisions.md](../decisions.md)): bez trybu ciemnego, ikony Material Symbols, ocena „5,0 · 109 opinii” w kodzie, pierwsze wydanie bez bloga, dostawca e-mail później.

## 3. Podejścia

| | Podejście | Za | Przeciw |
|---|---|---|---|
| **A (wybrane)** | Przebudowa `app/` od fundamentów: tokeny → kontrolki → dane → obudowa → formularz → pionowe plasterki stron | Zostaje działający kod (formularz, SSG, Base UI); każdy etap da się przetestować i odebrać osobno | Większość obecnych stron i sekcji idzie do wymiany |
| B | Nowy projekt `shadcn init --preset` i przeniesienie | Czysty start | Traci poprawny kod; preset narzuca własny styl bazowy |
| C | Strony generowane z `get_design_context` ekran po ekranie | Szybki podgląd | Pozycjonowanie absolutne, brak reużycia, sprzeczne z „sekcje jako komponenty” |

Kolejność A, decyzje D1–D8, N1–N3 i plan zaakceptowane przez właściciela 3.12.2026 (tryb Native, odbiór po każdym etapie).

## 4. Decyzje

Kolumna „Kto” mówi, czy decyzję rozstrzyga istniejący design system (DS) czy potrzebna jest akceptacja właściciela (W).

| # | Ustalenie (dowód z Figmy) | Rekomendacja | Konsekwencje techniczne | Kto |
|---|---|---|---|---|
| D1 Input | Na ekranach jest `Input` `6726:45029` (34 instancje na viewport, 72 w Contact form) i `Textarea` `6726:45074`. Pole: `radius/md` 6, padding `spacing/3`×`spacing/2`, tekst body-md, etykieta i pomoc caption 12/16, `min-height` = `component/input/min-height` (32 desktop, 48 mobile). Drugi `Input` `5979:45920` i `Field` `5981:45989` nie występują na ekranach. Opisy „44 px, promień 16” są nieaktualne. Brak wariantów focus i hover w `6726:45029` | Wzorzec: `6726:45029` + `6726:45074` + `Select` `6274:42782` + `Checkbox` `6511:62798`. Focus: pierścień `focus/default` (teal) jak w Button; hover: `component/input/border-hover` | Kod: `Field` z `field.tsx` + `Input` z `min-h-(--component-input-min-height) rounded-md px-3 py-2 text-base`; desktop 40 px (treść 24 + 2×8), mobile 48 px. Usunąć nadpisania `h-11` w formularzu | DS |
| D2 Media split | Zestaw `7706:19937`: osie `media=left/right` × `content=list/list-2col/cards` × `viewport`, właściwości `show-badge/description/helper-text/cta`, `image`. Instructor `8493:25504` i Miejsce nauki `8526:1654` to osobne zestawy (ujednolicone 2.12). H1 z audytu z 2.12 jest zamknięte | Jeden komponent układu `MediaSplit` z miejscem na zdjęcie i treść; Instructor i Miejsce nauki jako osobne sekcje składające `MediaSplit` | Oś `viewport` nie trafia do kodu w żadnym komponencie: układ zmienia CSS. Przełączniki `show-*` zastępuje obecność treści (kompozycja) | DS |
| D3 Tablet | Primitive `breakpoint/*` = domyślne Tailwinda (640, 768, 1024, 1280, 1536). Style siatki: `grid/mobile-360` 4 kol. / 16 / 16 (nieaktualny, ekrany mają margines 20), `grid/tablet-768` 8 kol. / 24 / 32, `grid/desktop-1440` 12 kol. / 32 / 80. Semantic ma tylko tryby Desktop i Mobile; makiet tabletu brak | Tryb Mobile do 1023 px, tryb Desktop od `lg` (1024). Od `md` (768): margines 32 i odstęp 24 z `grid/tablet-768`, siatki kart w 2 kolumnach; typografia i pionowe odstępy nadal z trybu Mobile | Tokeny w CSS: wartości Mobile w `:root`, nadpisanie w `@media (width >= 64rem)`, margines tabletu w `@media (width >= 48rem)`. Weryfikacja na 768 i 1024 bez makiety | W |
| D4 Adresy | Decyzje w mocy: 28.11 (`/kursy-krotkie/{slug}/`, pozostałe adresy jak dziś, 410 dla usuniętych stron), 30.11 (`/rekrutacja/`); [site-map.md](../architecture/site-map.md) (adresy z `/` na końcu) | Trasy według mapy: `/grafika-3d/`, `/web-design/`, `/poligrafia-dtp/`, `/grafika-reklamowa/`, `/kursy-krotkie/` + 16 kursów, `/rekrutacja/`, `/dofinansowania/`, `/dla-firm/`, `/o-szkole/`, `/kadra/`, `/prace-absolwentow/`, `/kontakt/`; `trailingSlash: true`. 301 z tabeli §4 mapy i 410 dla usuniętych stron nie wchodzą do v1.0.0 (brak migracji domeny; [backlog](../backlog.md) B4). Link „Blog” prowadzi do `https://publishingschool.pl/blog/` (sprawdzone 3.12: 200, canonical na ten adres) | Trasy `/kurs/[slug]` i `/jak-sie-zapisac` znikają (nigdy nie były publiczne). Kursy roczne jako 4 jawne foldery tras, bo `/{slug}/` w katalogu głównym zajmą wpisy bloga | DS (adresy); W (link Blog) |
| D5 Cień przycisku | `button` `6501:61124`: 30 wariantów, każdy bez efektów, opis „bez cienia”. 33 instancje (22 desktop, 11 mobile) mają lokalnie dodany `shadow/sm` | Bez cienia; nadpisania w instancjach to dryf | `button.tsx` bez `shadow-*`; propozycja zdjęcia nadpisań w Figmie (rozdz. 9) | DS |
| D6 Ocena | `Rating` `6236:34984` (warianty value 5/4,5/4 × size sm/md) jest w `Card / Review` (12 na viewport). W hero, kontakcie i nagłówku opinii na 6+ ekranach gwiazdki to tekst „★★★★★” w #ffb200 (kontrast z bielą ok. 1,9:1, poniżej 3:1); na Home desktop „(109 opinii)” ma 8 px | Jeden komponent `Rating` w kodzie: ikony Material Symbols `star`/`star_half`/`star_border`, kolor `component/rating/fill`, podpis min. caption 12 px, etykieta dla czytników „Ocena 5,0 na 5, 109 opinii w Google” | Odstępstwo od narysowanych miejsc (kolor gwiazdek, 8 → 12 px). Propozycja ujednolicenia w Figmie | W |
| D7 Duplikaty | Używane: `Card/gallery` `6706:60536` (9 na viewport, bez opisu), `Carousel / Reviews` `5550:20526` (2 na viewport), lightbox `7698:83250` + `7698:99043`. Nieużywane na ekranach: `Card / Gallery` `6501:59176`, `Carousel / Lightbox` `5356:180630` i `6287:98167`, `test` `7151:47876`, „Frame 1000004020/21” `8614:34575`, `8614:34580` | Wzorce = wersje używane na ekranach | Po jednym komponencie w kodzie na każdą parę; lista do porządków w Figmie (usunięcia tylko z zatwierdzonej listy) | DS |
| D8 `text-4xl/semibold` | Styl ze zdalnej biblioteki (36/40) użyty 3 razy na desktopie jako nagłówek sekcji w instancjach `Section / Cards` (Training topics, Audience ×2); pozostałe nagłówki sekcji i ich wersje mobile to `heading/h2/semibold` | Nagłówek sekcji = h2 (40/48 desktop, 30/36 mobile) | Brak stylu 36/40 w kodzie; propozycja przepięcia w Figmie | DS |
| D10 Badge `color=white` (wariant A zaakceptowany 3.12) | Odczyt `Badge` `6501:62129` z 3.12. Wiązania wariantów `color=white`: default = tło `white/accent` #ffffff + tekst `white/on-accent` #171717 (17,93:1); secondary = tło `white/bg` #e5e5e5 + tekst `white/on-accent` (14,23:1); outline = ramka i tekst `white/fg` #ffffff, bez tła; ghost = tekst `white/fg`, bez tła. Na ekranach jest tylko `ghost, white, sm`: 7 instancji na desktopie i 3 widoczne na mobile, wszystkie na `bg/gradient` (biały tekst 8,68–17,29:1 na przystankach gradientu). Pary `white/fg` na `white/bg` (1,26:1) nie ma w żadnym wariancie; wynik z raportu etapu 1 pochodził z zestawienia zmiennych po nazwie | **Wariant A (rekomendowany, bez zmian w Figmie):** kod odwzorowuje wiązania z Figmy 1:1; `outline` i `ghost` w kolorze `white` są dozwolone tylko na ciemnym tle (`bg/gradient`); kontrast liczony na parach faktycznie związanych w wariantach. **Wariant B (opcjonalny porządek w Figmie, rozdz. 9 pkt 8):** zmiana nazwy `white/fg` tak, by nie sugerowała tekstu na `white/bg` | `badge.tsx`: `white` + default → `bg-badge-white-accent text-badge-white-accent-foreground`; secondary → `bg-badge-white text-badge-white-accent-foreground`; outline i ghost → `text-badge-white-foreground` bez tła. Test: żaden wariant nie łączy `bg-badge-white` z `text-badge-white-foreground`; test kontrastu par z tokenów ≥ 4,5:1. Właściciel wybrał wariant A ([decisions.md](../decisions.md), 3.12) | W |
| N1 Testy | W `app/` nie ma testów ani CI | Vitest + Testing Library + jsdom (jednostkowe), Playwright + `@axe-core/playwright` (E2E, dostępność, zrzuty 390/768/1024/1440) | Nowe zależności dev; skrypty `test`, `test:e2e` | W |
| N2 Treści tylko z makiety | Makieta ma zmyślonych nauczycieli (decyzja 29.11), przykładowe terminy kursów krótkich „tylko Figma, nie do kodu” (30.11), opinie, założenie „dziś jest 1.07.2026” | W kodzie oznaczone miejsca: `[OPINIA]`, `[TERMIN]`, karta nauczyciela `[NAUCZYCIEL]`, `[ZDJĘCIE]` dla prac i kadry; fakty tylko z copy-decku | Strony wyglądają jak makieta, ale bez zmyśleń; dane w jednym module, łatwe do podmiany. Placeholdery i niezatwierdzone teksty prawne blokują wydanie produkcyjne (poza v1.0.0); czy mogą być w publikacji demonstracyjnej na Vercelu, właściciel rozstrzyga przy akceptacji publikacji | W |
| N3 Strony pomocnicze | W Figmie nie ma ramek polityki prywatności, procedury reklamacyjnej, 404 i „Dziękujemy” | Złożyć z istniejących sekcji (Hero Centered proof + tekst + CTA final) i pokazać do odbioru | Bez nowego designu; ewentualne poprawki po odbiorze | W |

## 5. Wzorcowe komponenty Figma → pliki w kodzie

Ścieżki względem `app/`. „Nowy” = do utworzenia.

| Figma | node-id | Kod |
|---|---|---|
| button / Button Icon | `6501:61124` / `6638:61558` | `components/ui/button.tsx` |
| Badge | `6501:62129` | `components/ui/badge.tsx` |
| Card | `6501:59233` | `components/ui/card.tsx` |
| Input / Textarea / Select | `6726:45029` / `6726:45074` / `6274:42782` | `components/ui/input.tsx`, `textarea.tsx`, `select.tsx`, `field.tsx` |
| Checkbox / Radio | `6511:62798` / `6274:41354` | `components/ui/checkbox.tsx`, nowy `radio-group.tsx` |
| Accordion / Item | `6516:68391` | `components/ui/accordion.tsx` |
| Tabs | `5299:117852` | nowy `components/ui/tabs.tsx` |
| Breadcrumb | `4113:7365` | nowy `components/ui/breadcrumb.tsx` |
| Link | `4310:11110` | nowy `components/ui/text-link.tsx` |
| List, Link List | `6221:32560`, `6250:38274` | nowy `components/ui/list.tsx` |
| Rating | `6236:34984` | nowy `components/ui/rating.tsx` |
| Separator | `6207:32535` | `components/ui/separator.tsx` |
| Icon (Material Symbols) | `6621:45179` | nowe `components/icons/` |
| Header desktop / mega menu / mobile | `6788:32338` / `6994:40818` / `8359:70585` | nowe `components/layout/site-header/` |
| Section / Footer | `7058:12616` | nowy `components/layout/site-footer.tsx` |
| Sticky CTA / Mobile | `7055:36704` | nowy `components/layout/sticky-cta.tsx` |
| Section / Anchor nav | `5510:34598` | nowy `components/sections/anchor-nav.tsx` |
| Section / Hero | `6440:44882` | nowe `components/sections/hero/` (Home, Course, CenteredProof, Profile, ContactSplit) |
| Section / Social proof | `3844:10339` | nowy `components/sections/social-proof.tsx` |
| Section / Cards + karty | `8467:4529`; `6501:59129`, `6501:59218`, `7433:59419`, `6706:60536`, `6509:44299` | nowe `components/sections/cards-section.tsx`, `components/cards/` |
| Section / Media split (+ Instructor, Miejsce nauki) | `7706:19937`, `8493:25504`, `8526:1654` | nowe `components/sections/media-split.tsx`, `instructor.tsx`, `location.tsx` |
| Section / Text + accordion | `4625:19343` | nowy `components/sections/text-accordion.tsx` |
| Section / Pricing + Annual payment | `7655:52480`, `7688:20861` | nowe `components/sections/pricing/` |
| Section / Funding overview | `8493:25505` | nowy `components/sections/funding-overview.tsx` |
| Funding paths / Enrollment paths (+ panele, wybór mobile) | `8555:4603`, `7648:35853`, `7655:41354`, `7655:40329`, `8565:32478`, `8568:3365` | nowe `components/sections/paths/` |
| Section / List / Courses, Teachers, Gallery + Lightbox | `8493:29672`, `8489:2172`, `8567:29444`, `7698:83250` | nowe `components/sections/lists/` |
| Carousel / Reviews + Card / Review | `5550:20526`, `6501:59181` | nowy `components/sections/reviews.tsx`, `components/cards/review-card.tsx`; `components/ui/carousel.tsx` |
| Section / CTA final | `4325:3347` | nowy `components/sections/cta-final.tsx` |
| Section / Contact + Contact form | `6440:44149`, `7518:20900` | nowy `components/sections/contact-section.tsx`; `components/contact-form/` (z obecnego `contact-form.tsx`) |
| Section / School details | `8526:97` | nowy `components/sections/school-details.tsx` |

### 5.1. Prymitywy UI w kodzie (etap 2, 3.12)

Właściwości Figmy nie przechodzą 1:1 do propsów: stany (hover, focus, active, disabled, open) robi CSS i atrybuty dostępności, przełączniki `show-*` zastępuje kompozycja (dzieci, sloty), teksty to `children`. Porównanie zrzutów: [plan etapu 2](../plans/2026-12-03-frontend-etap-2.md), „Wynik”.

| Figma (node-id) | Właściwości Figmy | API w kodzie | Zmienne i uwagi |
|---|---|---|---|
| button `6501:61124`, Button Icon `6638:61558` | variant primary/secondary/ghost × surface light/dark × state; label, show-left/right-icon | `Button({ variant, surface, size: "default" \| "icon" })`, `ButtonLink` (link w wyglądzie przycisku), ikony jako dzieci | `component/button/*`, focus `color/ring` / `ring-inverse` 2 px z odstępem 2, disabled 40%. Kontur secondary jako `inset-ring` (obrys wewnątrz jak w Figmie) |
| Badge `6501:62129` | variant × color (web-i-ux, grafika-3d, dtp-i-druk, grafika-i-marketing, neutral, important, info, white) × size; show-left/right-icon | `Badge({ variant, color: "web" \| "3d" \| "dtp" \| "marketing" \| "neutral" \| "important" \| "info" \| "white", size: "sm" \| "default" })`, `BadgeDot` | `category/*`, `component/badge/*`. White według D10 (wariant A). Wyjątek: tekst `info` w wariancie default = `info/on-accent` (Figma: `important/on-accent`, 2,63:1) |
| Card `6501:59233` | Background Grey / White / On gradient; show-icon, show-description | `Card({ surface: "grey" \| "white" \| "on-gradient" })`, `CardIcon`, `CardHeader`, `CardTitle` (`render` na poziom nagłówka), `CardDescription`, `CardContent`, `CardFooter` | `radius/2xl` 16, padding 24, odstępy 20 i 12; ikona: Wrapper soft/brand/md |
| Input `6726:45029`, Textarea `6726:45074` (D1) | state default/filled/invalid/disabled; label, placeholder, helper | `Input`, `Textarea` w `Field` z `FieldLabel`, `FieldDescription`, `FieldError`; stan błędu przez `aria-invalid` | `component/input/*`, `min-height` z tokenu (40 px desktop, 48 mobile), fokus jak Button (D1), błąd z obwódką 3 px `component/alert/error/border`. „Wypełnione” (`border-hover`) przez `:placeholder-shown`, więc pole bez placeholdera dostaje pusty (`" "`) |
| Select `6274:42782`, Select / Content `6274:42804`, Select / Item `6274:42803` | trigger: state default/hover/focus/open/invalid/disabled; item: state default/highlighted/selected/disabled | `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem` (Base UI) | Wyzwalacz = pole D1 (nie 32 px z wariantu Figmy); chevron Material 16 px; wypełniony (wybrana wartość) = `border-hover` przez `data-placeholder`. Lista: `bg/popover`, obramowanie 1 px `border/default` wewnątrz, `radius/2xl` 16, padding 8, odstęp 2, cień `0 8 24 −4` 10% (wartość własna komponentu, nie styl efektów). Opcja: 32 px, `radius/md` 6, padding 0 8 0 12, body/sm; highlighted `bg/muted`, selected waga 500 i `check` 20 px `text/brand`, disabled kolor `text/disabled` (bez krycia); fokus klawiatury opcji (obrys 2 px `color/ring`) nie ma wzorca w Figmie |
| Checkbox `6511:62798` | type checkbox/radio × checked × state | `Checkbox` (Base UI), `RadioGroup` + `RadioGroupItem` | 20 px, `component/input/control-checked`, znacznik Material `check_small`, kropka radia 6 px, fokus 2 px `color/ring`, cel dotyku 44 px |
| Accordion / Item `6516:68391` | theme light/dark × open × state; title, subtitle, description | `Accordion({ surface })`, `AccordionItem`, `AccordionTrigger`, `AccordionContent` | Element = karta: `radius/2xl`, padding z `component/accordion/padding-x` i `-y` (24 × 32 desktop, 16 × 24 mobile; decyzja z 26.11), `color/bg/card` / `on-gradient` (hover `on-gradient-hover`); odstęp między elementami 16 (Figma: `Accordion` `4383:7387`); hover na jasnym = `shadow/md` (Figma state=hover, theme=light), na ciemnym bez cienia |
| Tabs `5299:117852` | active 1–6, type desktop/mobile | `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` (Base UI, strzałki wybierają) | Wybrana = Button primary, pozostałe = Button secondary (wiązania Figmy); wariant mobile (lista rozwijana) w sekcjach etapów 6 i 8 |
| Breadcrumb `4113:7365`, Breadcrumb / Item `4174:12118` | show-item-2/3; item: home-icon/separator/default/hover/current/disabled | `Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator` | body/md, odstęp 16, `chevron_right` 24 px; hover `color/text/link-hover`; bieżąca strona `aria-current="page"`. Bez stanów disabled i home-icon (B34) |
| Link `4310:11110` | variant primary/secondary/tertiary × surface × state; show-left/right-icon | `TextLink({ variant, surface, icon?, arrow? })` | `color/text/link*`, `component/link/secondary/*`; linia 2 px pod tekstem przy hover, active i disabled (w kolorze disabled); strzałka `chevron_right` → `arrow_right_alt`. Disabled = `aria-disabled`: link bez `href` (`DisableableLink`) |
| List `6221:32560` | type default/check/soft/solid × direction; show-dividers | `List({ marker: "dot" \| "check", direction, dividers })`, `ListItem` | Na ekranach tylko `check` (48 pozycji); soft i solid bez użyć. Poziomy: elementy 24 px, kolumny 20 px (check 16), wiersze 12, separator 1 px i 8 px pod nim (tylko dot) |
| Link List `6250:38274` | surface light/dark; title, show-title, show-link-3…6 | `LinkList({ surface, title?, titleAs?, links: { label, href }[] })` w `list.tsx` | Tytuł body/md/semibold (akapit, `titleAs` wybiera poziom nagłówka), 8 px, potem linki bez odstępu (rzędy 26 px) ze strzałką: light = `TextLink` primary, dark = secondary na ciemnym. Dane jak `LINKS.footer`; `show-*` zastępuje liczba linków i obecność tytułu |
| Separator `6207:32535` | orientation | `Separator({ orientation })` | `color/border/default` 1 px |
| Rating `6236:34984` (D6) | value 5/4,5/4 × size sm/md; show-label | `Rating({ value, count?, size, showLabel? })` | `component/rating/*`; `role="img"` z nazwą „Ocena 5,0 na 5, 109 opinii”. Pusta gwiazdka ma 1,48:1, więc ocena < 5 zawsze pokazuje wynik jako tekst (decyzja z 4.12; `showLabel` dodaje go tylko do oceny 5; B40) |
| — (Lightbox `7698:83250`, menu mobilne, mega menu) | — | `Dialog`, `Sheet`, `NavigationMenu` (CLI shadcn, Base UI) | Tylko zachowanie i tokeny; wygląd w etapach 4 i 9. Tło nakładki: `foreground` 50% (brak zmiennej Semantic) |

## 6. Strony i sekcje

Warianty z odczytu instancji 3.12. Strony korzystają z 21 rodzin sekcji.

| Strona | Desktop / Mobile | Sekcje (wariant) |
|---|---|---|
| Strona główna | `6511:50398` / `8084:11225` | Hero Home · Social proof · Cards course 2 kol. (roczne) · Funding overview · Cards course (krótkie; mobile „short course”) · CTA final Dark · Media split left/list (mobile right) · Reviews · Contact Course |
| Lista kursów | `6511:50433` / `7022:102286` | Hero Centered proof · List / Courses · CTA final Dark · Media split left/list · CTA final Business banner · Media split right/list-2col · Contact Course |
| Kurs roczny (4 kierunki) | `6655:56172` / `7056:24378` | Hero Course · Social proof · Anchor nav · Cards basic 4 kol. · Media split cards · Text + accordion Dark · Media split cards · Pricing roczne · Text + accordion Light · Cards basic (kroki) · Contact Course · Sticky CTA (mobile) |
| Kurs krótki (16 kursów) | `6511:50443` / `7056:22145` | Hero Course · Social proof · Anchor nav (desktop) · Cards basic 4 kol. · Media split list · Text + accordion Dark · Instructor · Pricing krótkie · Text + accordion Light · Contact Course · Sticky CTA (mobile) |
| Rekrutacja | `3873:19195` / `7233:23208` | Hero Centered proof · Enrollment paths · Cards basic/steps · CTA final Dark · Cards course · Text + accordion Light · Contact Business |
| Dofinansowanie | `3873:19478` / `7328:23864` | Hero Centered proof · Funding paths · Cards basic/steps · Media split list · CTA final Dark · Text + accordion Light · Contact Business |
| Dla firm | `6903:39539` / `8250:17296` | Hero Course · Cards course 3 kol. · Media split list · Cards basic 3 kol. · Funding overview · Text + accordion Light · Contact Business |
| O nas | `3873:19308` / `8250:20045` | Hero Course · Social proof · Cards feature · Media split list (nagrody) · Cards teacher · Cards gallery · Reviews · Funding overview · Cards course 4 kol. · CTA final Dark |
| Kadra | `6673:94144` / `8250:22355` | Hero Profile · List / Teachers · CTA final Dark |
| Galeria | `6706:44967` / `8250:21462` | Hero Centered proof · List / Gallery · CTA final Dark |
| Kontakt | `6023:35282` / `8250:20853` | Hero Contact split · Miejsce nauki · School details · CTA final Dark |

Na każdej stronie: Header (desktop `8628:43100`, mobile `8359:70585`) i Footer `7058:12616`.

## 7. Architektura kodu

```
app/
  app/(site)/layout.tsx        nagłówek, stopka, link „przejdź do treści”
  app/(site)/<trasy z D4>/     strony: RSC, SSG, metadata
  app/tokens.css               generowany z Figmy, importowany w globals.css
  components/ui/               prymitywy shadcn (ścieżka bez zmian)
  components/icons/            Icon + wygenerowane ikony Material Symbols (eksporty nazwane)
  components/layout/           site-header/, site-footer, sticky-cta, section (Section, Container, SectionHeader)
  components/cards/            karty domenowe
  components/sections/         sekcje płaskie, po jednej rodzinie Figmy
  components/contact-form/     formularz (klient)
  content/                     courses, navigation, school: typowane dane
  lib/contact-form/            walidacja (czysta), handleContactSubmission(formData, sender), server action; sender demonstracyjny bez sieci (v1.1.0: sender n8n)
design/tokens/                 eksport zmiennych z Figmy (JSON)
scripts/                       build_tokens.py, build_icons.py (+ testy unittest)
```

Zasady:
- **RSC domyślnie.** `"use client"` tylko dla wysp interakcji: menu, zakładki, akordeon, karuzela, filtry list, formularz, cennik. Do klienta trafiają tylko potrzebne pola.
- **Warianty jawne zamiast przełączników.** `HeroHome`, `HeroCourse` itd. zamiast jednego Hero z 11 propsami `show-*`; elementy opcjonalne przez `children` i sloty.
- **Bez osi `viewport` w propsach**: układ mobile/desktop robi CSS.
- **Tokeny.** Nazwy zmiennych CSS z „code syntax” Figmy, gdy jest ustawiony (np. `--foreground`, `--badge-important`, `--cat-3d`); w pozostałych przypadkach nazwa ze ścieżki roli (np. `--padding-section-x`). Primitive mają prefiks `--primitive-` i trafiają do kodu tylko te, których używa Semantic; komponenty korzystają wyłącznie z Semantic. Zmienne wymagane przez shadcn (`--primary`, `--ring`…) są aliasami ról Semantic. Zaokrąglenia, odstępy i cienie zostają domyślne Tailwinda, bo Primitive ma te same wartości.
- **Ikony** jako dane `IconData` z generatora (eksporty nazwane, bez importów zbiorczych) renderowane przez komponent `Icon`: `currentColor`, domyślnie `aria-hidden`, z `label` → `role="img"`.
- **Linki wyglądające jak przyciski:** `ButtonLink` (link Next ze stylem `buttonVariants`); `Button` tylko dla akcji, nie dla nawigacji. Wyłączony link (`aria-disabled`) to link zastępczy bez `href` (`DisableableLink`), więc nie da się go uruchomić klawiaturą.
- **Obrazy:** `next/image` z `sizes`; `priority` tylko dla obrazu LCP w hero. Zasoby z Figmy pobierane przez `get_design_context` do `public/img/<sekcja>/`; logo jako SVG z Brand & media `8080:563`.

## 8. Zasady treści

- Teksty UI z Figmy (wpisane tam według copy-decku), fakty z [copy-deck.md](../strategy/copy-deck.md). Przy rozbieżności: raport, nie wybór.
- Treści tylko z makiety nie idą do kodu (N2). Ocena „5,0 · 109 opinii” idzie (decyzja z 3.12).
- CTA nagłówka: „Zapytaj o kurs” przewija do `#kontakt` na stronach z sekcją kontaktu, gdzie indziej prowadzi do `/kontakt/`; na `/dla-firm/` „Zamów wycenę” do `#zapytanie` (PRODUCT.md).
- Formularz z zaślepką wysyłki (D9) nie komunikuje, że wiadomość ani potwierdzenie zostały wysłane.
- Placeholdery N2 i niezatwierdzone treści prawne nie trafiają na produkcję; pilnuje tego test wydania (plan, etap 11).
- Poziom nagłówka w HTML wynika ze struktury strony, nie ze stylu wizualnego (D8): jeden `h1` na stronę, bez pomijania poziomów.

## 9. Propozycje zmian w Figmie (do akceptacji, nie wykonywane)

1. Zdjąć lokalny cień z 33 instancji `button` (D5).
2. Zastąpić tekstowe „★★★★★” instancjami `Rating`, „(109 opinii)” jako caption (D6).
3. Oznaczyć jako legacy: `Input` `5979:45920`, `Field` `5981:45989`; poprawić opisy „44 px, promień 16” (D1).
4. Porządki w duplikatach z D7; usunięcia tylko z zatwierdzonej listy.
5. `text-4xl/semibold` na 3 nagłówkach → `heading/h2/semibold` (D8).
6. `grid/mobile-360`: offset 16 → 20 i nazwa 390 (D3).
7. Przepiąć zdalne zmienne (ok. 1 000 podpięć) i style tekstu na lokalne.
8. Badge `color=white` (D10, wariant B): zmienić nazwę `component/badge/white/fg` (code syntax `--badge-white-foreground`) na nazwę mówiącą o ciemnym tle, np. `component/badge/white/on-dark`; wartość #ffffff i wiązania w wariantach outline i ghost bez zmian. W kolorach `important` i `neutral` `fg` jest tekstem na `bg` (sprawdzone 3.12), tu nie.
9. Badge `info`, wariant default: tekst podpięty pod `component/badge/important/on-accent` (biały, 2,63:1 na `info/accent`); ikony tego wariantu mają `info/on-accent` (5,19:1). Propozycja: przepiąć tekst na `info/on-accent` (kod już go używa).
10. Tło nakładki (Dialog, Sheet, lightbox): brak zmiennej Semantic; propozycja: `color/bg/overlay` (np. alias `neutral/950` z przezroczystością 50%). Kod używa dziś `foreground` 50%.
11. `component/rating/empty` (neutral/300) ma 1,48:1 z bielą; pusta gwiazdka niesie informację „4 z 5”, a WCAG 1.4.11 wymaga 3:1. Propozycja: ciemniejszy odcień albo zawsze widoczny podpis oceny (D6). Decyzja z 4.12: kod zawsze pokazuje podpis dla ocen < 5 (B40); propozycja do Figmy zostaje w backlogu.
12. `Select` `6274:42782`: wariant 32 px, promień 8, body/sm i fokus z obwódką 3 px sprzed D1, a na mobile ekrany mają 48 px. Propozycja: dopasować do pola z D1 (opis zestawu mówi już „44 px jak Input”).
13. `Input` `6726:45029`: obrys poza polem w stanach default, invalid i disabled (w filled i w Textarea wewnątrz); `Textarea`: etykieta czerwona przy błędzie i tekst pomocniczy `text/primary` (w Input: etykieta `text/primary`, pomoc `text/secondary`), wariant disabled bez 50% krycia. Propozycja: jeden wzór dla obu pól, jak w kodzie.
14. `List / Item` soft i solid: biały Wrapper 32 px zakrywa kafelek 24 px, więc oba typy wyglądają tak samo; 0 użyć na ekranach. Propozycja: naprawić albo oznaczyć jako legacy.
15. `Radio` `6274:41354`: drugi zestaw przycisku opcji (etykieta body/md medium, fokus 3 px), 0 użyć; wzorcem jest `Checkbox` type=radio. Propozycja: oznaczyć jako legacy.
16. `Tabs` `5299:117852`: opis mówi „pozostałe = Button ghost”, a warianty mają podpięty Button secondary. Propozycja: poprawić opis.
17. `Select / Content` `6274:42804`: cień `0 8 24 −4` przy 10% jest wartością własną komponentu, niepodpiętą pod styl efektów (`shadow/*`). Propozycja: podpiąć istniejący styl (np. `shadow/lg`) albo dodać `shadow/popover`; kod ma dziś wartość dosłownie.
18. `Select / Item` `6274:42803`: brak stanu fokusu klawiatury, a podświetlenie `bg/muted` (#f5f5f5) na białym ma 1,09:1 (WCAG 2.4.7, 1.4.11). Propozycja: dodać wariant z obrysem 2 px `color/ring`; kod ma go już dla `:focus-visible` (myszka tylko podświetla).
19. `button` secondary: wariant bez wypełnienia (obrys 1 px wewnątrz, `fills: []`) jest nieczytelny na kolorowym tle (magenta 1,00:1), więc występuje tylko na `bg/background`, `bg/muted` i na gradiencie w wariancie dark. Zmienna `component/button/secondary/bg` nie jest podpięta w wariantach secondary, a kod nie używa też czterech zmiennych stanu disabled (`secondary-disabled`, `primary-inverse-bg-disabled`, `secondary-inverse-text-disabled`, `secondary-inverse-border-disabled`): disabled to krycie 40%. Propozycja: usunąć niepodpięte zmienne albo je podpiąć; w opisie zestawu zapisać, na jakich tłach występuje secondary.
20. `Select` `6274:42782`, wariant `state=open`: wygląd fokusu sprzed D1 (obrys `color/ring` 1 px i halo 3 px), a po D1 fokus pól to pierścień z Button; w kodzie lista (`alignItemWithTrigger`) zakrywa trigger na desktopie. Propozycja: wyrównać `open` z D1 albo usunąć ten wariant. Decyzja z 4.12: D1 zostaje, położenie listy bez zmian; propozycja zostaje w backlogu (B39).
