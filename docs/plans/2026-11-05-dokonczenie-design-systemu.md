# Dokończenie porządkowania design systemu PS-Lo-Fi — plan

> **Dla agentów:** wymagany sub-skill: superpowers:executing-plans (lub subagent-driven-development). Kroki w formacie `- [ ]`.

**Cel:** doprowadzić plik Figma PS-Lo-Fi (`KEeYXa2v9EHcMh95C4xxpc`) do stanu biblioteki bez zależności od Preline, ze spójnymi tokenami, wszystkimi komponentami przejrzanymi i zgodnością z kodem `app/`.

**Podejście:** praca strona po stronie w Figmie przez Plugin API (`use_figma`), każda zmiana weryfikowana skryptem kontrolnym + zrzutem, opisana w changelogu `docs/design-system/figma/figma-*.md`. Kod (`app/app/globals.css`) synchronizujemy z Figmą na końcu każdego etapu tokenów.

**Technologie:** Figma Plugin API (MCP), zmienne Figma (Primitive / Semantic / shadcn Light-Dark), Next.js + Tailwind v4 + shadcn w `app/`.

**Źródło:** [docs/archive/2026-11-05-design-system-plan.md](../archive/2026-11-05-design-system-plan.md) (kroki 1–10), [docs/design-system/figma/figma-nazewnictwo.md](../design-system/figma/figma-nazewnictwo.md).

## Zasady globalne

- Strony po polsku „Nazwa (EN)”, gdy polska nazwa niejasna — angielska (Tabs).
- Komponenty i propsy wg shadcn: lowercase, kebab-case (`state`, `variant`, `size`, `surface`, `show-…`, `label`).
- Komponenty płaskie; zagnieżdżamy tylko małe wspólne elementy (Link, Button, Icon).
- Tekst w komponentach zawsze przez właściwość TEXT (`label`, `title`) — nigdy nadpisywanie warstwy (lekcja z Linku: nadpisanie blokuje kolor stanów).
- Kolory, odstępy, promienie tylko z tokenów; przy rozbieżności Figma ↔ kod wygrywa kod.
- WCAG AA: tekst ≥ 4,5:1, ikony/obwódki/focus ≥ 3:1, na każdym `surface`.
- Przed zmianą sprawdzić aktualny stan (użytkownik edytuje równolegle); nie nadpisywać jego zmian bez informacji.
- Bez commitów, dopóki użytkownik nie poprosi.

## Na co uważać w przeglądzie

1. Zmiana wariantu w instancji gubi kolor tekstu → test przełączania wszystkich stanów na instancji z własnym tekstem.
2. Przeniesienie wariantu między zestawami psuje instancje → przed przeniesieniem `getInstancesAsync()`, po — liczba instancji bez zmian.
3. Ukryte warstwy pomijane przez API → zawsze `figma.skipInvisibleInstanceChildren = false` w skryptach kontrolnych.
4. Ciemne tło gradientu (#B04090) łamie kontrast → kontrast liczony na 4 tłach: #0A0A0A, #2B1224, #7C2D65, #B04090.
5. Fragmenty tekstu z innym kolorem niż warstwa → skrypt kontrolny porównuje `fills` warstwy z `getStyledTextSegments`.

---

### Zadanie 1: Domknięcie Linku (decyzje kontrastu)

**Zakres:** wprowadzić wybrany wariant teal (A lub B z rozmowy 04.11), naprawić focus primary (`magenta/500`), disabled dark.
**Skille:** figma:figma-use, figma:figma-generate-library, design:accessibility-review.

- [ ] Decyzja użytkownika: wariant A/B.
- [ ] Przepiąć `color/icon/secondary*`, `component/link/secondary*` na wybrane wartości.
- [ ] Kontrola: skrypt kontrastu (Python `cr()`) dla 15 wariantów × tła → 0 wyników < progu.
- [ ] Zrzut sekcji Linki; wpis w `docs/design-system/figma/figma-strony-komponentow.md`.

### Zadanie 2: Tokeny — statusy, focus, component → semantic (krok 2)

**Skille:** figma:figma-generate-library, design-system, figma:figma-use.

- [ ] Dodać `color/bg/{error,success,warning,info}`, `color/border/{error,success,warning,info}` (scope FRAME_FILL/STROKE_COLOR, code syntax `var(--…)`).
- [ ] Jeden token focus: `color/ring` (shadcn) — pozostałe ringi aliasują go.
- [ ] Przepiąć 57 tokenów `component/*` z prymitywów na semantic.
- [ ] Usunąć `prototype/*`, `String`, `_deprecated/*` po sprawdzeniu zerowego użycia.
- [ ] Kontrola: skrypt — 0 tokenów component → primitive, 0 zmiennych bez scope/code syntax.

### Zadanie 3: Typografia bez Preline (krok 3)

**Skille:** figma:figma-generate-library, figma:figma-use.

- [ ] Przepiąć 45 stylów tekstu na lokalne `typography/*`.
- [ ] Dodać style ról `heading/h1…h4`, `body/lg|md|sm`, `label`, `caption`.
- [ ] Ujednolicić nazwy `text-2xl/…`.
- [ ] Kontrola: 0 stylów z odwołaniem do zdalnych zmiennych Preline.

### Zadanie 4: Pozostałe komponenty (krok 5)

**Skille:** figma:figma-use, figma:figma-generate-library, design:accessibility-review, shadcn (porównanie API z kodem).
Na każdej stronie: nazwy/API, stany z focus, tokeny, `label`, opis, instancje na ekranach.

- [ ] Przełącznik (Switch) 4517:19133 — porównać z `switch` shadcn.
- [ ] Paginacja 4208:2428 — oprzeć na Button Icon + Carousel / Pagination.
- [ ] Alerty 4213:1662 — po statusach z zadania 2.
- [ ] Akordeon — dokończyć hover i focus.
- [ ] Kontrola dla każdej strony: test stanów na instancji z własnym tekstem, kontrast, zrzut.

### Zadanie 5: Formularze — odcięcie od Preline (krok 6)

**Skille:** figma:figma-generate-library, shadcn, design:accessibility-review.
Strony: 537:7300, 4205:43238, 4205:46563, 4205:48369, 4205:46884, 4205:49671, 4205:39712, 4205:50991, 4205:51179.

- [ ] Input, Textarea, Field/Label, Checkbox, Radio, Select, Number, File, Dropdown — lokalne tokeny, stany walidacji ze statusów.
- [ ] Nazwy zgodne z `app/components/ui` (shadcn).
- [ ] Kontrola: 0 zdalnych zmiennych Preline w plikach formularzy.

### Zadanie 6: Sekcje i ekrany (krok 7)

**Skille:** figma:figma-generate-design, figma:figma-use, impeccable (krytyka wizualna).

- [ ] Hero, Cennik, CTA final, Galeria, Stopka (na Link List), Header — płaskie sekcje z komponentów.
- [ ] Scalić `List kursów` z `Section / Course list`; zastąpić ręczne `feature-item` przez `List / Item`.
- [ ] Usunąć gołe kolory (Cennik 12, CTA 8, Hero 3).
- [ ] Kontrola: skrypt — 0 wypełnień bez tokenu w sekcjach, 0 odpiętych instancji.

### Zadanie 7: Dostępność — przegląd całości (krok 8)

**Skille:** design:accessibility-review, web-design-guidelines.

- [ ] Kontrast wszystkich komponentów na każdym `surface`, focus w każdym interaktywnym, cel dotyku ≥ 44 px (mobile) / ≥ 24 px (WCAG 2.5.8).
- [ ] Raport w `docs/design-system/figma/figma-dostepnosc.md`.

### Zadanie 8: Synchronizacja z kodem i Code Connect (krok 9)

**Skille:** figma:figma-code-connect, shadcn, design-system.

- [ ] Eksport tokenów do `app/app/globals.css` (w tym stare `--cat-*`).
- [ ] Code Connect dla komponentów z odpowiednikiem w `app/components/ui` (Button, Badge, Card, Carousel, Accordion, Separator, Avatar).
- [ ] Kontrola: `npm run build` w `app/` przechodzi; zrzut strony w przeglądarce bez regresji.

### Zadanie 9: Dokumentacja i publikacja (kroki 9–10)

**Skille:** figma:figma-use, doc-coauthoring, writing-guidelines.

- [ ] Szablon strony komponentu (przegląd, anatomia, warianty, kiedy używać, tokeny, dostępność) na każdej stronie.
- [ ] Rozdzielenie: biblioteka vs makiety; publikacja wersji 1.0 z notą zmian.
- [ ] Aktualizacja `docs/archive/2026-11-05-design-system-plan.md` — wszystkie kroki ✅.
