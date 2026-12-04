# Front-end Hi-Fi: plan implementacji

Type: living
Status: approved

> **Dla agentów:** wymagany skill `superpowers:subagent-driven-development` albo `superpowers:executing-plans`. Przed startem każdego etapu rozpisz go na kroki TDD (`superpowers:writing-plans`, kroki z checkboxami `- [ ]`) w tym pliku albo w pliku etapu `docs/plans/YYYY-MM-DD-frontend-etap-N.md`. Ten plan ustala zakres, pliki, interfejsy i kryteria odbioru etapów; kroki powstają dopiero wtedy, gdy znane są wyniki etapów wcześniejszych.

**Cel:** v1.0.0 — kompletna strona demonstracyjna Publishing School w `app/` (portfolio UX/UI, prezentacja klientowi), zgodna z Figmą PS-Hi-Fi: 11 stron z mapy strony (bez bloga) i strony pomocnicze. Fundament dalszych wersji ([roadmap](../roadmap.md)), nie jednorazowa makieta.

**Architektura:** tokeny generowane z eksportu zmiennych Figmy → prymitywy shadcn (Base UI) przestylowane tokenami → dane typowane w `content/` → obudowa strony w grupie tras `(site)` → formularz w 4 typach → pionowe plasterki: sekcje i strony razem, para po parze, każda strona porównywana z Figmą przy 390 i 1440 px.

**Stos:** Node `>=24.15.0 <25`, Next 16.4.6 (App Router, SSG), React 19.3, TypeScript strict, Tailwind 4.3, shadcn `base-nova` + @base-ui/react, embla-carousel; testy: Vitest + Testing Library, Playwright + `@axe-core/playwright` (N1); narzędzia repo w Pythonie (biblioteka standardowa).

**Spec:** [docs/specs/frontend-hi-fi.md](../specs/frontend-hi-fi.md). Decyzje D1–D8 i N1–N3 tam, rozdz. 4.

## Ograniczenia globalne

- Gałąź `frontend-development`. Commit po każdym zadaniu, tag lokalny na koniec etapu. `git push` tylko na polecenie właściciela.
- Figma `KEeYXa2v9EHcMh95C4xxpc` jest źródłem prawdy dla UI. Każdy odczyt projektu przez `get_design_context` (skill `figma-design-to-code`), ze screenshotem jako celem wizualnym. Figmy nie zmieniamy.
- Kolory, typografia i odstępy tylko z tokenów (`app/app/tokens.css`). Zakaz wartości hex i `[#…]` w komponentach (test grep w etapie 1).
- Nagłówek 80 px, absolutny; pierwsza sekcja rezerwuje `spacing/hero/top` (112 mobile, 160 desktop).
- Jeden gradient: `bg/gradient`. Sekcje płaskie. Bez trybu ciemnego. Ikony Material Symbols. Bez Preline.
- Bez osi `viewport` w propsach. Mobile do 1023 px, Desktop od 1024 px, margines tabletu od 768 px (D3).
- Treść: teksty UI z Figmy, fakty z copy-decku, treści tylko z makiety jako `[OPINIA]`, `[TERMIN]`, `[NAUCZYCIEL]`, `[ZDJĘCIE]` (N2).
- Impeccable (`audit`, `critique`, `polish`) i `ui-ux-pro-max` tylko weryfikują i raportują: bez nowego design systemu, zmian palety, typografii, layoutu i komponentów. Uwagi wykraczające poza Figmę idą do właściciela. Hierarchia źródeł: Figma Hi-Fi → design system i zmienne → decyzje → spec → rekomendacje skilli.
- Przed kodem w danym obszarze Next.js: przewodnik z `app/node_modules/next/dist/docs/`. Przed edycją UI: `craft-floor.md` z Impeccable.
- Tryb Native, etapami: po każdym etapie raport i odbiór właściciela; następny etap dopiero po akceptacji. Bez samodzielnych zmian wizualnych, bez duplikowania istniejących komponentów. Push, merge i deploy tylko na polecenie właściciela.
- Semantyka HTML niezależna od skali typograficznej: poziom nagłówka wynika ze struktury strony (jeden `h1`, bez pomijania poziomów), wygląd z klasy stylu (D8).
- Placeholdery N2 i niezatwierdzone treści prawne nie trafiają na produkcję: blokuje to test wydania w etapie 11. Wydanie produkcyjne jest poza v1.0.0; o publikacji demonstracyjnej na Vercelu z placeholderami decyduje właściciel przy jej akceptacji.
- Zakres v1.0.0 (decyzja z 3.12): strona demonstracyjna uruchamiana lokalnie; cele i wyłączenia w [specu](../specs/frontend-hi-fi.md), rozdz. 1. Odłożone zadania trafiają do [backlogu](../backlog.md), nie do etapów.
- Metoda każdego etapu: analiza wymagań → kontekst z Figmy → plan kroków → implementacja → testy → kontrola wizualna → przegląd kodu → raport → akceptacja właściciela → commit i tag. Niezależny recenzent (`superpowers:requesting-code-review`) przy kluczowych zmianach architektury i przed wydaniem.
- Wersje: Semantic Versioning; tagi `fe-stage-N` i `fe-release-candidate`, wersja do odbioru `v1.0.0-rc.1`, tag `v1.0.0` dopiero po odbiorze. Bez automatycznego merge do `main`. Zmiany każdego etapu w `CHANGELOG.md` (sekcja Unreleased).
- Architektura: UI oddzielone od danych i logiki, kompozycja, responsywność przez CSS, tokeny, typy TypeScript; YAGNI, DRY, KISS, bez abstrakcji na zapas.
- Formularz z zaślepką wysyłki (D9) nie mówi, że wiadomość ani potwierdzenie zostały wysłane.
- Link „Blog”: `https://publishingschool.pl/blog/` (sprawdzony 3.12).

## Review Focus

Najbardziej prawdopodobne problemy, których nie sprawdzą testy pojedynczych zadań:

1. **Długie polskie słowa i nazwy kursów przy 390 px:** tekst ma się zawijać, nie ucinać (H8 z audytu z 2.12). Test E2E: najdłuższa nazwa kursu i nagłówek w każdej karcie, brak poziomego przewijania. Właściciel: etap 6.
2. **Szerokości 768–1023 bez makiety:** bez poziomego przewijania, bez nachodzenia na siebie, czytelne kolumny. Projekt `tablet` w Playwright od etapu 0, asercje w każdym plasterku.
3. **Klawiatura w mega menu i menu mobilnym:** Tab, Esc, powrót fokusu do przycisku, brak pułapki po zamknięciu. Właściciel: etap 4.
4. **Formularz:** wysłanie bez JS (progresywne ulepszanie server action), podwójne kliknięcie, powrót z błędem z zachowaniem danych. Właściciel: etap 5.
5. **Powiększenie tekstu do 200% i układ 320 px:** brak ucięć w nagłówku i CTA. Asercje w etapie 11.

---

## Etap 0. Decyzje, dokumentacja i narzędzia testowe

- **Zakres:** wpisy D1–D8, N1–N3 i decyzji z 3.12 w `docs/decisions.md`; `docs/figma-links.md` (nazwa PS-Hi-Fi, aktualne node-id ekranów i wzorcowych komponentów, nieistniejące ID usunięte z tabel); `AGENTS.md` (nazwa pliku Figmy, struktura `app/components/` z rozdz. 7 spec); `docs/README.md` (status). Konfiguracja testów (N1).
- **Pliki:** `docs/decisions.md`, `docs/figma-links.md`, `docs/README.md`, `AGENTS.md`, `app/package.json` (skrypty `test`, `test:e2e`), `app/vitest.config.ts`, `app/playwright.config.ts` (projekty 390×844, 768×1024, 1024×768, 1440×900; `webServer`: build i start), `app/tests/setup.ts`, `app/tests/unit/smoke.test.tsx`, `app/tests/unit/ui/accordion.test.tsx`, `app/tests/unit/contact-form/contact-form.test.tsx`, `app/tests/e2e/smoke.spec.ts`.
- **Skille:** `superpowers:verification-before-completion`.
- **Zależności:** akceptacja decyzji W (D3, D4 link Blog, D6, N1, N2, N3).
- **Kryteria akceptacji:** `python3 scripts/check_docs.py` → „Docs OK”; `npm run test` i `npm run test:e2e` przechodzą (smoke: `/` zwraca 200 na 4 szerokościach); lint, typecheck, build.
- **Testy:** komendy wyżej.
- **Git:** `docs: record front-end decisions` i `chore(app): add vitest and playwright`; tag `fe-stage-0`.

Kroki (3.12):

- [x] 0.1 Decyzje D1–D8, N1–N3 i zasady z 3.12 jako wiersze w `docs/decisions.md`; adres bloga sprawdzony (`curl`: 200, canonical).
- [x] 0.2 `docs/figma-links.md`: nazwa PS-Hi-Fi, ekrany Hi-Fi, wzorcowe komponenty; ID sprawdzone w pliku przez `use_figma` (odczyt), nieistniejące usunięte z tabel.
- [x] 0.3 `AGENTS.md` (nazwa pliku, struktura `app/`, komendy testów), `docs/README.md` (status), status spec i planu: approved.
- [x] 0.4 Test jednostkowy `tests/unit/smoke.test.tsx` (render `Button` z aliasem `@/`) — uruchomiony przed konfiguracją: FAIL; po `vitest.config.ts` i `tests/setup.ts` (jest-dom, cleanup): PASS. Bez `@vitejs/plugin-react` i `vite-tsconfig-paths`: Vite 8 kompiluje JSX (Oxc) i czyta aliasy z tsconfig; `@types/node` ^24 (wymóg Vitest 5, runtime Node 24). W drzewie produkcyjnym npm podniósł `postcss` 8.5.31 → 8.5.34 (Vite 8 wymaga `^8.5.34`) i `source-map-js` 1.2.2 → 1.3.0 (postcss 8.5.34 wymaga `^1.2.4`); obie zmiany to wersje poprawkowe, build bez zmian w wyniku testów — do akceptacji właściciela.
- [x] 0.5 Test E2E `tests/e2e/smoke.spec.ts` (`/` → 200, `lang="pl"`, `h1` widoczny) na projektach `mobile` 390×844, `tablet` 768×1024, `laptop` 1024×768, `desktop` 1440×900; `webServer`: `npm run build && npm run start -- --port 3100`; przeglądarka Chromium.
- [x] 0.6 Weryfikacja: `check_docs.py`, `npm run lint`, `npm run typecheck`, `npm run test`, `npm run test:e2e`, `npm run build`.
- [x] 0.7 Testy istniejących komponentów: `Accordion` (Base UI, rozwijanie kliknięciem) i `ContactForm` (`useActionState` + server action: podsumowanie błędów z fokusem, pole-pułapka, oraz test „KNOWN VIOLATION until stage 5” dla komunikatu o wysyłce przy zaślepce). Każdy sprawdzony mutacją: zepsuty krok, usunięte pole-pułapka, poprawiony komunikat → test pada.
- [x] 0.8 Po przeglądzie kodu: `reuseExistingServer: false` (wcześniej Playwright po cichu testował obcy serwer na porcie 3100), poprawki dokumentów.
- [x] 0.9 Test fokusu po błędzie czeka na efekt (`waitFor`): wcześniej wyścig z `useEffect`, 2/12 przebiegów czerwone; po poprawce 0/30; bez przeniesienia fokusu w komponencie test pada.
- [x] 0.10 Zależności (zaakceptowane 3.12): `shadcn` w `devDependencies`, `npm audit fix` bez `--force` (16 → 0), `engines` Node `>=24.15.0 <25`, `app/.nvmrc`; `npm ci`, `npm audit` i `npm audit --omit=dev` → 0; zbudowany CSS identyczny bajtowo z poprzednim buildem; `shadcn/tailwind.css` rozwiązuje się do `node_modules/shadcn/dist/tailwind.css`.
- [x] 0.11 Zakres v1.0.0 (demo): decyzje, spec, plan, `PRODUCT.md`, `AGENTS.md`, `docs/README.md`; nowe `docs/roadmap.md`, `docs/backlog.md`, `CHANGELOG.md` (dopuszczony w katalogu głównym przez `check_docs.py`).
- [x] 0.12 Końcowy przegląd kodu etapu 0, commit, przesunięcie lokalnego tagu `fe-stage-0` (nieopublikowany).

## Etap 1. Tokeny i fundamenty

- **Zakres:**
  - Eksport zmiennych (Semantic bez `prototype/*`, potrzebne skale Primitive, style tekstu) skryptem tylko do odczytu do `design/tokens/figma-variables.json`.
  - Generator `tokens.css`: wartości Mobile w `:root`, Desktop w `@media (width >= 64rem)`, margines tabletu w `@media (width >= 48rem)`.
  - Typografia jako tokeny `--text-h1…caption` z line-height i tracking, klasy `text-h1` itd.
  - Role sekcji (`--padding-section-x|y|y-compact|gap`, `--spacing-hero-top`, kontener 1280).
  - `globals.css`: import tokenów i aliasy shadcn; usunięcie `chart-*`, `sidebar-*`, `.dark` i nadpisań radius; `@custom-variant dark` nieaktywny (`&:not(*)`), bo bez niego klasy `dark:` z `components/ui` działają przy ciemnym motywie systemu.
  - `layout.tsx`: bez `ThemeProvider`, Geist Mono i `suppressHydrationWarning`; `color-scheme: light`, `metadataBase`. Usunięcie `next-themes`.
  - Ikony: generator SVG → eksporty nazwane, komponent `Icon` (rozmiary 20/24/32/40/48/56).
  - Prymitywy `Section`, `Container`, `SectionHeader`.
- **Pliki:** utworzyć `design/tokens/figma-variables.json`, `scripts/build_tokens.py`, `scripts/test_build_tokens.py`, `scripts/build_icons.py`, `scripts/test_build_icons.py`, `app/app/tokens.css` (generowany), `app/components/icons/icon.tsx`, `app/components/icons/material-symbols.ts` (generowany), `app/components/layout/section.tsx`, `app/tests/unit/icons/icon.test.tsx`, `app/tests/unit/layout/section.test.tsx`, `app/tests/unit/lib/cn.test.ts`, `app/tests/unit/source-rules.test.ts`, `app/tests/e2e/tokens.spec.ts`. Zmienić `app/app/globals.css`, `app/app/layout.tsx`, `app/package.json`, `app/lib/utils.ts` (`cn` zna klasy z tokenów; importy w `components/ui`). Usunąć `app/components/theme-provider.tsx`.
- **Interfejsy (produkuje):** klasy `text-h1|h2|h3|h4|subtitle|body-md|body-sm|caption`; zmienne z nazw ścieżek Figmy: `--padding-section-x|y|y-compact|gap`, `--spacing-hero-top`, `--component-input-min-height`, `--grid-gutter`; `Icon({ icon, size?, label?, className })` z danymi `<Nazwa>Icon`, `<Nazwa>FilledIcon`, `<Nazwa>Size20Icon`; `Section({ id?, tone?: "default" | "gradient", spacing?: "default" | "compact", children })`, `Container`, `SectionHeader({ badge?, title, description?, align?, as? })`. Kroki i uzasadnienie zmian względem pierwotnej listy: [etap 1](2026-12-03-frontend-etap-1.md).
- **Skille:** `figma-use` (tylko odczyt), `shadcn` (customization, design-system), `impeccable` (craft-floor), `vercel-react-best-practices` (bundle-barrel-imports, server-hoist-static-io), `ui-ux-pro-max` (weryfikacja tokenów: typografia, kontrast, odstępy, breakpointy).
- **Zależności:** etap 0.
- **Kryteria akceptacji:**
  - Wartości zgodne z Figmą: `--foreground` #0a0a0a, `--muted-foreground` #404040, `--input` #737373, `--card` #f5f5f5, `--cat-3d-foreground` #4d3119.
  - h1 36/44 przy 390 px i 48/56 przy 1440 px; h2 30/36 i 40/48.
  - `--padding-section-x` 20 / 32 / 80 przy 390 / 768 / 1440 px.
  - `rounded-lg` = 8 px, `shadow-sm` = Tailwind; grep w `app/components` i `app/app`: 0 trafień `#[0-9a-f]{3,6}` poza `tokens.css` i 0 `dark:` poza `components/ui` (te usuwa etap 2).
- **Testy:** `python3 -m unittest scripts/test_build_tokens.py scripts/test_build_icons.py`; Vitest (`Icon`: rozmiar, `aria-hidden`, `label` → `role="img"`); Playwright `tokens.spec.ts` na 4 szerokościach: `getComputedStyle` dla `body` i elementów z `text-h1`, `text-h2`, `px-(--padding-section-x)`; ciemny motyw systemu nie zmienia kolorów na `/` i `/kontakt`.
- **Git:** `feat(tokens): generate tokens from Figma Semantic and remove dark mode`, `feat(icons): generate Material Symbols icon data`, `feat(layout): add Section, Container and SectionHeader`, `docs: stage 1 plan, spec and changelog`; tag `fe-stage-1`. Etap zaakceptowany 3.12 ([odbiór](2026-12-03-frontend-etap-1.md#odbiór-312)).

## Etap 2. Prymitywy UI

- **Zakres:**
  - Button: `variant` primary/secondary/ghost/link, `surface` light/dark, 48 px, ikony przez `data-icon`, focus teal 2 px z odstępem 2, bez cienia (D5).
  - Badge: `variant` × `color` (web, 3d, dtp, marketing, neutral, important, info, white) × `size` sm/default. Kolor `white` według D10 ze [specu](../specs/frontend-hi-fi.md) po akceptacji właściciela; do tego czasu bez pary `white/fg` na `white/bg` (decyzja z 3.12).
  - Decyzja właściciela na starcie etapu: wyłączenie domyślnej palety Tailwinda (`@theme { --color-*: initial; }`; przeniesiona z etapu 1, [backlog](../backlog.md) B19).
  - Card: domyślnie `bg-card rounded-3xl`, `CardTitle` z `render` na nagłówek.
  - Input, Textarea, Select, Field według D1.
  - Checkbox; Accordion (motyw light/dark, `padding-y` 32, ikony Material).
  - Nowe przez CLI: `breadcrumb`, `tabs`, `radio-group`, `dialog`, `sheet`, `navigation-menu`. Własne: `TextLink`, `List`, `LinkList`, `Rating` (D6).
  - Zamiana lucide na `Icon`, usunięcie `lucide-react`. Obecne strony mają się kompilować (nadpisania `h-11` usunięte).
- **Pliki:** zmienić `app/components/ui/{button,badge,card,input,textarea,select,field,checkbox,accordion,carousel}.tsx`; utworzyć `app/components/ui/{breadcrumb,tabs,radio-group,dialog,sheet,navigation-menu,text-link,list,rating}.tsx`; testy `app/tests/unit/ui/*.test.tsx`; `app/README.md` (wymiana ikon po `shadcn add`).
- **Interfejsy:** `buttonVariants({ variant, surface, size })`; `Badge({ variant, color, size })`; `Rating({ value: 5 | 4.5 | 4, count?: number, size?: "sm" | "md" })` z etykietą dostępności; `TextLink({ href, icon?, children })`.
- **Skille:** `shadcn` (`npx shadcn@latest docs <komponent>` przed każdym komponentem, reguły base-vs-radix, forms, icons), `figma-design-to-code` (`get_design_context` każdego zestawu z rozdz. 5 spec), `vercel-composition-patterns` (jawne warianty), `impeccable`, `ui-ux-pro-max` (stany, dostępność, wzorce shadcn).
- **Zależności:** etap 1.
- **Kryteria akceptacji:**
  - Każdy wariant i stan z Figmy ma odpowiednik w `cva`.
  - Zrzut każdego stanu (default/hover/focus/disabled) porównany ze screenshotem zestawu z Figmy; różnice wypisane w opisie commita.
  - 0 importów `lucide-react`; `Rating` czytany przez czytnik jako tekst, nie gwiazdki.
  - Lint, typecheck, build.
- **Testy:** Vitest + Testing Library (`@testing-library/user-event` do testów klawiatury tylko po akceptacji nowej zależności): klasy wariantów, `aria-invalid` i `data-invalid` w `Field`, klawiatura w Tabs i Accordion, etykieta `Rating`. Weryfikacja wizualna na stronach od etapu 6.
- **Git:** commit na grupę komponentów; tag `fe-stage-2`. Etap zaakceptowany 4.12 ([odbiór](2026-12-03-frontend-etap-2.md#odbiór-412)).

## Etap 3. Dane i treść

- **Zakres:**
  - `content/courses.ts`: 4 kierunki roczne i 16 kursów krótkich (★ z mapy). Pola: `slug`, `kind`, `category`, `name`, `lead`, `price`, `hours`, `mode`, `term: string | null`, `program`, `faq`, `tools`; dane z copy-decku, braki według N2.
  - `content/navigation.ts`: menu, mega menu, stopka, linki prawne, link Blog (D4), strony z sekcją kontaktu dla CTA nagłówka.
  - `content/school.ts`: dane z `lib/contact.ts`.
  - Usunięcie `lib/courses.ts`, `lib/course-pages.ts`; z `lib/contact.ts` zostają typy formularza.
- **Pliki:** utworzyć `app/content/{courses,navigation,school}.ts`, `app/tests/unit/content/*.test.ts`; zmienić importy w obecnych stronach; usunąć `app/lib/courses.ts`, `app/lib/course-pages.ts`.
- **Interfejsy:** `getCourse(slug)`, `getAnnualCourses()`, `getShortCourses(category?)`, `courseHref(course)` → `/grafika-3d/` lub `/kursy-krotkie/{slug}/`; `navigation.main`, `navigation.footer`, `headerCta(pathname)` → `{ label, href }`.
- **Skille:** `vercel-react-best-practices` (`server-serialization`), `superpowers:test-driven-development`.
- **Zależności:** etap 0 (decyzje N2, D4).
- **Kryteria akceptacji:**
  - Slugi unikalne i równe adresom z mapy strony.
  - Każdy `href` w nawigacji kończy się `/` albo jest zewnętrzny.
  - `headerCta("/dla-firm/")` → „Zamów wycenę” `#zapytanie`; strona bez kontaktu → `/kontakt/`.
  - Brak terminów spoza copy-decku (test).
- **Testy:** Vitest dla wszystkich asercji wyżej.
- **Git:** `feat(content): typed course catalogue and navigation`; tag `fe-stage-3`.

## Etap 4. Obudowa strony

- **Zakres:**
  - Grupa tras `app/(site)/layout.tsx` z linkiem „przejdź do treści”.
  - Header desktop: nawigacja, mega menu Kursy, dropdown Zapisy, CTA z `headerCta`, pozycja absolutna, `aria-current` z trasy.
  - Header mobile: menu na pełny ekran (Sheet) w stanach z nakładek `8088:12586`, `8292:19009`, `8292:19129`.
  - Footer desktop; na mobile grupy w akordeonie.
  - `StickyCta` (montowany w etapie 6). Logo SVG z `8080:563`.
  - `trailingSlash: true`. Usunięcie `site-shell.tsx` i `app/kontakt/layout.tsx`.
- **Pliki:** utworzyć `app/app/(site)/layout.tsx`, `app/components/layout/site-header/{site-header,desktop-nav,mega-menu,mobile-menu,header-cta}.tsx`, `app/components/layout/site-footer.tsx`, `app/components/layout/sticky-cta.tsx`, `app/public/brand/logo.svg`, `app/tests/e2e/shell.spec.ts`. Zmienić `app/next.config.ts`. Usunąć `app/components/{site-header,site-footer,site-shell}.tsx`, `app/app/kontakt/layout.tsx`. Przenieść obecne trasy do `(site)`.
- **Skille:** `figma-design-to-code` (`6788:32338`, `6994:40818`, `6929:58365`, `8359:70585`, `7058:12616`, `7055:36704`), `shadcn` (navigation-menu, sheet), `vercel-react-best-practices` (mała wyspa klienta), `vercel-composition-patterns`, `impeccable`, `ui-ux-pro-max` (nawigacja: klawiatura, cele dotyku, responsywność; tylko raport).
- **Zależności:** etapy 2 i 3.
- **Kryteria akceptacji:**
  - Nagłówek 80 px na 390 i 1440, nad hero, bez przesunięcia treści.
  - Mega menu i menu mobilne: pełna obsługa klawiaturą (Tab, Esc, powrót fokusu), zamykanie po zmianie trasy.
  - `aria-current` tylko na bieżącej stronie.
  - Zrzuty nagłówka, mega menu, menu mobilnego i stopki zgodne ze screenshotami Figmy.
  - axe: 0 naruszeń.
- **Testy:** projekt Playwright `mobile` z emulacją dotyku (`isMobile`, `hasTouch`; uwaga z przeglądu etapu 0); Playwright `shell.spec.ts` (klawiatura, menu, `aria-current`, linki z `navigation.ts` bez 404 po etapach 6–9), axe; Vitest `headerCta`.
- **Git:** `feat(layout): header, mega menu, mobile menu, footer`; tag `fe-stage-4`.

## Etap 5. Formularz kontaktowy

- **Zakres:**
  - `ContactForm` z `type`: general, course-annual, course-short, business. Pola według Contact form `7518:20900` i zmiennych `forms/*` (np. course-short: termin; business: liczba osób, temat, potrzeby). Listy Termin i Temat z nakładek `7884:88131`, `7884:88133`, `8279:19593`, `8279:19595`.
  - Stany: błąd, wysyłanie, sukces, porażka z ponowieniem; zachowanie danych po błędzie; fokus na podsumowaniu.
  - Czysta walidacja i `handleContactSubmission(formData, sender)`; server action z senderem demonstracyjnym (bez sieci, D9). Parametr `sender` to jedyne przygotowanie pod n8n w v1.1.0 (formularz → Server Action albo Route Handler → webhook n8n); bez klienta n8n, zmiennych środowiskowych i kolejek. Dopóki sender jest zaślepką, formularz nie pokazuje komunikatu, że wiadomość lub potwierdzenie zostały wysłane (decyzja z 3.12); treść tego stanu do akceptacji właściciela.
  - Z obecnego kodu zostają honeypot, podsumowanie błędów i `useActionState`.
- **Pliki:** utworzyć `app/lib/contact-form/{schema,submit,action}.ts`, `app/components/contact-form/{contact-form,fields}.tsx`, `app/tests/unit/contact-form/*.test.ts(x)`. Usunąć `app/components/contact-form.tsx`, `app/app/kontakt/actions.ts`.
- **Interfejsy:** `type ContactFormType = "general" | "course-annual" | "course-short" | "business"`; `validateContact(type, data) → { errors, values }`; `handleContactSubmission(formData, sender: (msg) => Promise<void>) → ContactFormState`; `ContactForm({ type, courseSlug?, heading? })`.
- **Skille:** `shadcn` (forms), `figma-design-to-code` (`7518:20900`), `vercel-react-best-practices` (`server-auth-actions`), `superpowers:test-driven-development`.
- **Zależności:** etapy 2 i 3.
- **Kryteria akceptacji:**
  - Każdy typ ma pola, etykiety, podpowiedzi i komunikaty z Figmy. Wyjątek: komunikat sukcesu — w Figmie „Potwierdzenie wysłaliśmy”, co przy zaślepce łamie decyzję z 3.12; nowa treść do akceptacji właściciela. Test „KNOWN VIOLATION until stage 5” w `tests/unit/contact-form/` zmienia się wtedy w zwykłą asercję.
  - Sender z błędem daje stan „failed” z ponowieniem.
  - Bez JS: wysłanie i błędy działają (server action).
  - Podwójne kliknięcie nie wysyła dwa razy (przycisk zablokowany w `pending`).
  - Z senderem-zaślepką żaden stan nie zawiera „wysłaliśmy”, „wysłana”, „potwierdzenie” (test).
- **Testy:** Vitest (walidacja per typ, telefon opcjonalny, zgoda, honeypot, sender z błędem), Testing Library (fokus, ponowienie). E2E na stronach w etapach 6–9.
- **Git:** `feat(contact-form): four types and send states`; tag `fe-stage-5`.

## Etapy 6–9. Pionowe plasterki: sekcje i strony

Każdy plasterek ma ten sam schemat.

- **Zakres:** sekcje, których jeszcze nie ma (płaskie, jawne warianty), strony z metadata, usunięcie zastąpionych tras.
- **Pliki:** `app/components/sections/**`, `app/components/cards/**`, `app/app/(site)/**/page.tsx`, `app/public/img/**`, `app/tests/e2e/<strona>.spec.ts`.
- **Skille:** `figma-design-to-code` (`get_design_context` każdej sekcji i ekranu, zasoby pobrane do `public/img`), `vercel-composition-patterns`, `vercel-react-best-practices`, `shadcn`, `impeccable` (`audit` na koniec, bez zmian designu), `ui-ux-pro-max` (responsywność, użyteczność, dostępność; tylko raport).
- **Kryteria akceptacji:**
  - Każda strona przy 390 i 1440 px zgodna ze screenshotem ramki z Figmy: układ i odstępy ±2 px, style tekstu i kolory identyczne. Różnice tylko z N2 i D6, wypisane.
  - Przy 768 i 1024 px brak poziomego przewijania i nachodzenia.
  - axe: 0 naruszeń; Lighthouse dostępność ≥ 95.
  - Wszystkie linki wewnętrzne bez 404; lint, typecheck, build.
- **Testy:** Playwright na 4 szerokościach (zrzuty, overflow, axe, linki, formularz właściwego typu), Vitest dla logiki klienta (filtry, cennik, ścieżki).
- **Git:** commit na sekcję i na stronę; tag na koniec plasterka.

| Etap | Strony (desktop / mobile) | Nowe sekcje i komponenty | Zależności | Tag |
|---|---|---|---|---|
| 6 | Lista kursów `6511:50433` / `7022:102286`; Kurs krótki `6511:50443` / `7056:22145` (16 tras `/kursy-krotkie/{slug}/`) | Hero CenteredProof i Course; List / Courses z filtrem (Tabs) i kartą kursu; CTA final Dark i Business banner; Media split (list, list-2col) + listy; Contact Course z formularzem course-short; Social proof; Cards basic; Text + accordion Dark/Light; Instructor; Pricing krótkie; Anchor nav; montaż Sticky CTA | 1–5 | `fe-stage-6` |
| 7 | Home `6511:50398` / `8084:11225`; Kurs roczny `6655:56172` / `7056:24378` (4 trasy) | Hero Home; Cards course 2 kol. i wariant mobile „short course”; Funding overview; Reviews (karuzela, `ReviewCard`, `Rating`, `[OPINIA]`); Media split cards; Pricing roczne (raty/całość, Annual payment `7688:20861`); kroki (Cards basic); formularz course-annual | 6 | `fe-stage-7` |
| 8 | Rekrutacja `3873:19195` / `7233:23208`; Dofinansowanie `3873:19478` / `7328:23864`; Dla firm `6903:39539` / `8250:17296` | Enrollment paths i Funding paths (zakładki na desktopie, wybór ścieżki na mobile, jeden stan); Cards steps; Contact Business z formularzami general/business; Cards course 3 kol. i basic 3 kol. Usunięcie `/jak-sie-zapisac` | 6, 7 | `fe-stage-8` |
| 9 | O nas `3873:19308` / `8250:20045`; Kadra `6673:94144` / `8250:22355`; Galeria `6706:44967` / `8250:21462`; Kontakt `6023:35282` / `8250:20853`; strony pomocnicze (N3) | Hero Profile i ContactSplit; Cards feature, teacher (`[NAUCZYCIEL]`), gallery (`[ZDJĘCIE]`); List / Teachers; List / Gallery (6 → 16) z Lightbox (Dialog, strzałki, licznik, Esc); Miejsce nauki; School details; `not-found.tsx`, `/dziekujemy/`, `/dla-firm/dziekujemy/`, polityka prywatności, procedura reklamacyjna. Usunięcie starego `/kontakt` i `/kurs/[slug]` | 6–8 | `fe-stage-9` |

## Etap 10. SEO wersji demonstracyjnej

- **Zakres:**
  - Metadane każdej strony (tytuł, opis, OpenGraph, canonical z `/` na końcu względem adresu bazowego z konfiguracji), dane strukturalne `EducationalOrganization` i `Course`, `sitemap.ts`.
  - Indeksowanie dla demo (nieoficjalna propozycja redesignu prawdziwej szkoły): jedno ustawienie indeksowania, w demo wyłączone. Wtedy każda strona ma `noindex` (meta `robots` i nagłówek `X-Robots-Tag`), a `robots.txt` nie blokuje robotów (blokada uniemożliwiłaby im odczyt `noindex`) i nie wskazuje sitemapy. Włączenie indeksowania opisane w dokumencie migracji.
  - Kontrola semantyki: landmarki, jeden `h1`, kolejność nagłówków, `lang`, teksty alternatywne.
  - Dokumentacja ewentualnej przyszłej migracji: nowy `migration.md` w `docs/architecture/` (301 z §4 mapy strony, 410, domena, `/blog/`, indeksowanie). Przekierowań i `proxy.ts` nie implementujemy ([backlog](../backlog.md) B4, B5).
- **Pliki:** utworzyć `app/app/sitemap.ts`, `app/app/robots.ts`, `app/tests/e2e/seo.spec.ts`, `migration.md` w `docs/architecture/`; zmienić metadane w `app/app/(site)/**`.
- **Skille:** `vercel-react-best-practices`; przewodniki metadata, sitemap i robots z `node_modules/next/dist/docs/`.
- **Zależności:** etapy 6–9.
- **Kryteria akceptacji:** każda trasa z mapy (bez bloga) ma tytuł, opis i canonical; sitemap zawiera wszystkie trasy; w demo każda strona ma `noindex` (meta i nagłówek), `robots.txt` nie ma `Disallow: /` ani wpisu `Sitemap`; semantyka bez błędów axe.
- **Testy:** Playwright `seo.spec.ts` (metadane, `noindex` w meta i nagłówku, treść `robots.txt`, jeden `h1`); Vitest dla generatora sitemap.
- **Git:** `feat(seo): metadata, sitemap, demo indexing`; tag `fe-stage-10`.

## Etap 11. Odbiór końcowy

- **Zakres:**
  - Pełny Playwright na 4 szerokościach i przy 320 px; powiększenie tekstu do 200%.
  - Impeccable `audit`, `critique`, `adapt`, `harden`, `optimize`, `polish` jako raport (bez zmian zatwierdzonego designu), `impeccable detect` na serwerze lokalnym; audyt dostępności (axe, klawiatura, czytnik), wydajności (Lighthouse) i kontrola wizualna 390/768/1024/1440.
  - Przegląd kodu całej gałęzi (`superpowers:requesting-code-review`).
  - Aktualizacja `app/README.md`, `docs/README.md`, statusu spec i `CHANGELOG.md` (sekcja `1.0.0-rc.1`); `app/package.json` `version` → `1.0.0-rc.1`.
  - Opcjonalna publikacja demonstracyjna na Vercelu tylko po osobnej akceptacji właściciela.
- **Skille:** `impeccable`, `ui-ux-pro-max` (przegląd design systemu, dostępności i responsywności; tylko raport), `superpowers:requesting-code-review`, `superpowers:verification-before-completion`, `superpowers:finishing-a-development-branch`.
- **Zależności:** etap 10.
- **Kryteria akceptacji:**
  - Wszystkie testy domyślnych zestawów (`npm run test`, `npm run test:e2e`) zielone; build bez ostrzeżeń. Test wydania produkcyjnego to osobny skrypt `npm run test:release`, poza domyślnymi zestawami.
  - Raport Impeccable bez P0/P1 wynikających z kodu (uwagi do designu jako lista dla właściciela).
  - Test wydania: zbudowany HTML (`.next/server/app/**/*.html`) nie zawiera `[OPINIA]`, `[TERMIN]`, `[NAUCZYCIEL]`, `[ZDJĘCIE]` ani niezatwierdzonych tekstów prawnych. Dopóki brakuje treści, test jest czerwony, a wydanie produkcyjne zablokowane (N2). W v1.0.0 (demo) test jest czerwony z założenia, a jego wynik idzie do raportu; o publikacji demo z placeholderami decyduje właściciel.
  - Odbiór właściciela na 390 i 1440 px.
- **Git:** tagi `fe-release-candidate` i `v1.0.0-rc.1`; tag `v1.0.0` dopiero po końcowym odbiorze. Push i scalenie z `main` tylko na polecenie właściciela.

## Poza planem

Wszystko spoza zakresu v1.0.0 jest w [backlogu](../backlog.md) (m.in. n8n i wysyłka e-maili, komunikator AI, przekierowania i migracja domeny, CMS, blog, porządki w Figmie). Kolejne wersje: [roadmap](../roadmap.md). Publikacja demonstracyjna na Vercelu: tylko po osobnej akceptacji.
