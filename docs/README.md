# Docs — start here

Type: living
Status: in review

Redesign of the Publishing School website. Mockups in Figma ([links](figma-links.md)), static prototype in `prototype/`, Next.js app in `app/`. Product goals and audience: [PRODUCT.md](../PRODUCT.md). Owner decisions: [decisions.md](decisions.md).

## Plan prac — makieta na nd 29.11, 20:00

**Cel:** wszystkie podstrony z [mapy strony](architecture/site-map.md) w Figmie (desktop 1440 i mobile 360) oraz makieta w kodzie na Vercelu. Szczegóły zadań i warunki „gotowe”: [plans/2026-11-25-makieta-29-listopada.md](plans/2026-11-25-makieta-29-listopada.md). Zrobione zadanie oznacz ✓ przy numerze.

**Decyzje właściciela (blokery)**

| # | Decyzja | Do kiedy |
|---|---|---|
| D1 ✓ | Next.js 16.4.0 → 16.4.6. Bez tego nie ma builda, testów w przeglądarce ani Vercela | zdecydowane i wykonane 29.11 |
| D2 | Push `main` na GitHub, razem z audytami z 23–24.11 | na polecenie właściciela |
| D3 | Projekt na Vercelu, root `app` | sob 28.11, 12:00 |
| D4 | Akceptacja hero kursu na desktopie. Bez niej mobile kursów nie dostaje zmian | pt 27.11 |
| D5 ✓ | Termin Blendera; `sekretariat@` czy `krystyna@`; „Nabór 2026/27 trwa” | zdecydowane: termin 28.11, nabór trwa i sekretariat@ 29.11 |
| D6 | Która ramka „Kurs krótki <wzór> - mobile” zostaje: `7056:22145` czy `7107:48181` | pt 27.11 |
| D7 | Która wersja „Dla firm” zostaje: `6511:53973` czy `6903:39539` | pt 27.11 |

**Harmonogram**

| Kiedy | Figma | Kod |
|---|---|---|
| śr 25.11 | decyzje D1–D7 | C1 sprawdzanie linków |
| czw 26.11 | F1 lista kursów krótkich · F2 Jak się zapisać, mobile · F3 Kontakt, mobile | C0 Next.js 16.4.6 · C2 adresy kursów · C3 `/rekrutacja/` |
| pt 27.11 | F4 kurs roczny, mobile · F5 kurs krótki, mobile · F6 poprawki wzorów kursów · F7 Dofinansowanie, mobile | C4 16 kursów krótkich i `/kursy-krotkie/` · C5 nagłówek i stopka |
| sob 28.11 | F8 Dla firm, desktop · F9 Dla firm, mobile · F10 O szkole, mobile · F11 Kadra, mobile | C6 360/1440 i dostępność |
| nd 29.11 do 16:00 | F12 Galeria, mobile · F13 Blog – lista · F14 Blog – artykuł · F15 Blog, mobile | — |
| nd 29.11, 16–20 | F16 strony pomocnicze (prawna, 404, „Dziękujemy”) | R1 dokumentacja · sprawdzenie końcowe |

R2 (push i Vercel) — tylko na polecenie właściciela, bez stałego terminu.

**Przed startem strony (polecenie właściciela 29.11):** podłączyć wysyłkę e-maili formularza (`app/app/kontakt/actions.ts`, TODO). Potwierdzenia w `Contact form` i w kodzie mówią „Potwierdzenie wysłaliśmy na Twój e-mail”, a dziś nic nie jest wysyłane.

## Project status (2026-11-19)

**Figma — applied on 2026-11-16** ([design-system.md](design-system/design-system.md) ch. 14): corner radii unified, section spacing (7 `spacing/*` variables, four padding patterns, 4-pt grid in components), all planned colour variables added to `Semantic`.

**Figma — not done yet** (as of 2026-11-16):
- rebinding layers in source components to the new variables;
- typography styles;
- removing retired variables and the `shadcn` and `Buttons` collections (needs an approved list);
- 28 `Button Icon` instances in the carousel whose source component no longer exists.

**Mockup fixes, P0** ([audit 2026-11-16](audits/2026-11-16-audit-publishing-school.md)):
- A01: the annual-course price block appears on the short-course page;
- A02: course cards link to other courses;
- A03: main CTAs do not lead to the next step.

**Open since 2026-10-25** ([summary](archive/2026-10-25-summary.md); items 1–2 there are closed):
1. Choose the target implementation: `prototype/` or `app/`.
2. Audit fixes in code: mobile, contrast, keyboard support.
3. Hero: shorten it on course pages; move the Kontakt form higher.
4. Materials from the owner: photos of student work, brand-book colours, enrolment dates.

**Open since 2026-10-12, status not confirmed** (from the Marcin-OS notes in workspaces/client-publishing-school/CURRENT.md, outside this repo):
- Course cards: show dates with month and year (today "23, 25, 28 i 29.09"); the variant was not chosen.
- Icon tokens (colour, size, padding): waiting for approval.
- Social proof copy: waiting for approval; see the [social proof analysis](audits/2026-11-16-social-proof-analysis.md) from 2026-11-16.

## Document map

| Document | Type | Status | Answers |
|---|---|---|---|
| [decisions.md](decisions.md) | living | in review | What did the owner decide, and why? |
| [figma-links.md](figma-links.md) | living | in review | Where is a screen or section in Figma? |
| [strategy/copy-deck.md](strategy/copy-deck.md) | living | in review | What copy and facts go on each page? |
| [architecture/site-map.md](architecture/site-map.md) | living | in review | What pages, URLs, menus and breadcrumbs does the site have? |
| [architecture/site-architecture.md](architecture/site-architecture.md) | living | in review | What was wrong with the old site map, navigation and the "Dla firm" page? |
| [architecture/for-business-content.md](architecture/for-business-content.md) | living | in review | What content and order should the "Dla firm" page have? |
| [design-system/design-system.md](design-system/design-system.md) | living | in review | Variables, colours, typography, spacing: rules and what was applied. |
| [design-system/colors-figma-tailwind.md](design-system/colors-figma-tailwind.md) | living | in review | How Figma colour variables map to Tailwind v4 and shadcn names. |
| [design-system/figma/](design-system/figma/) | living / snapshot | in review | Figma naming, components, accessibility, per-stage change notes. |
| [design-system/icons/](design-system/icons/ikony-material-symbols.md) | living | in review | Which Material Symbols icons are used and how to download them. |
| [design-system/group-colors/](design-system/group-colors/filozofia.md) | living | in review | Category colour concept for course groups. |
| [audits/](audits/) | snapshot | — | What did each audit find on a given date? |
| [plans/](plans/) | plan | — | Step-by-step plans, newest last. |
| [prompts/](prompts/) | — | — | Reusable prompts for agents. |
| [archive/](archive/) | archive | — | Superseded docs; each names its replacement. |

## Where to save a new document

Pick the folder by what the document **is**, regardless of the skill, plugin or tool that produced it.

| It is… | Save to | Name | Header |
|---|---|---|---|
| a plan | `plans/` | `YYYY-MM-DD-topic.md` | plan's own header |
| a spec or solution design | `specs/` (create with the first one) | `topic.md` | `Type: living`, `Status: draft` |
| an audit or analysis | `audits/` | `YYYY-MM-DD-topic.md` | `Type: snapshot` |
| a decision | a new row in `decisions.md` | — | — |
| design-system knowledge | `design-system/` | `topic.md` | `Type: living`, `Status: draft` |
| a Figma frame link | a row in `figma-links.md` | — | — |
| content strategy or copy | `strategy/` | `topic.md` | `Type: living`, `Status: draft` |
| a replaced document | `archive/` | `YYYY-MM-DD-topic.md` | `Type: archive`, `Superseded by: <path>` |
| a design input: screenshot, visual reference, icon set, export for review | `../design/` (outside `docs/`) | `topic` | — |
| code | `../app/` (Next.js) or `../prototype/` (static); a new codebase gets its own folder in the repo root | — | — |

Rules:
- Update an existing document instead of creating a duplicate.
- Living docs are overwritten; git keeps history, so no version numbers in names.
- Snapshots are never edited after the date in their name.
- Status values for living docs: `draft`, `in review`, `approved`. Only the owner sets `approved`.
- Diátaxis compass: does the reader need to *do* something or *understand* something, while *learning* or while *working*? Keep those apart in one document.
- Create a folder only together with its first file.
- Documents exported from the Claude app go to `_inbox/` first, then get sorted with this table.
- After moving or renaming a file, run `python3 scripts/check_docs.py`.

## Quarterly review

Run `python3 scripts/check_docs.py`. Then read `AGENTS.md` and delete stale lines, and mark finished plans. Next review: **2027-02-19**.
