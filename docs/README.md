# Docs — start here

Type: living
Status: in review

Redesign of the Publishing School website. Mockups in Figma ([links](figma-links.md)), static prototype in `prototype/`, Next.js app in `app/`. Product goals and audience: [PRODUCT.md](../PRODUCT.md). Owner decisions: [decisions.md](decisions.md).

## Front-end Hi-Fi (od 2026-12-03)

**Cel:** v1.0.0 — kompletna strona demonstracyjna w `app/` według Figmy PS-Hi-Fi, do portfolio UX/UI i prezentacji klientowi; bez wdrożenia komercyjnego i migracji domeny ([decyzje z 3.12](decisions.md)). Projekt wdrożenia: [specs/frontend-hi-fi.md](specs/frontend-hi-fi.md); etapy: [plans/2026-12-03-frontend-hi-fi.md](plans/2026-12-03-frontend-hi-fi.md); kolejne wersje: [roadmap.md](roadmap.md); odłożone zadania: [backlog.md](backlog.md); zmiany: [CHANGELOG.md](../CHANGELOG.md). Gałąź `frontend-development`, tryb Native: właściciel odbiera każdy etap przed następnym.

| Etap | Zakres | Stan |
|---|---|---|
| 0 | Dokumentacja, decyzje, narzędzia testowe, zależności i bezpieczeństwo | ✓ zakończony (tag `fe-stage-0`), raport do odbioru |
| 1 | Tokeny i fundamenty | ✓ zakończony i zaakceptowany 3.12 (tag `fe-stage-1`) |
| 2 | Prymitywy UI | zakres do akceptacji: [szkic](plans/2026-12-03-frontend-etap-2.md); nierozpoczęty |
| 3–5 | Dane i trasy, nagłówek i stopka, formularz | — |
| 6–9 | Strony w parach (sekcje razem ze stronami) | — |
| 10–11 | SEO wersji demonstracyjnej, odbiór końcowy (`v1.0.0-rc.1`) | — |

**Otwarte**
- Formularz: w v1.0.0 tryb demonstracyjny, bez n8n; nie może mówić, że wiadomość lub potwierdzenie zostały wysłane. **Dziś obecny formularz (`app/components/contact-form.tsx`) nadal pokazuje „Potwierdzenie wysłaliśmy na Twój e-mail”**; poprawka w etapie 5, naruszenie pilnuje test w `app/tests/unit/contact-form/`. Wysyłka przez n8n: v1.1.0.
- Badge `color=white`: propozycja D10 ([spec](specs/frontend-hi-fi.md), rozdz. 4) czeka na akceptację; do tego czasu kod nie łączy `white/fg` z `white/bg`.
- Paleta Tailwinda: decyzja o jej wyłączeniu zapada na starcie etapu 2 ([backlog](backlog.md) B19).
- Publikacja demonstracyjna na Vercelu — tylko po osobnej akceptacji.
- Pozostałe pozycje (push gałęzi, materiały do produkcji, porządki w Figmie, migracja, CMS, blog): [backlog.md](backlog.md).

Plan makiety na 29.11 ([plans/2026-11-25-makieta-29-listopada.md](plans/2026-11-25-makieta-29-listopada.md)) jest zamknięty. Jego decyzje D6 i D7 rozstrzygnął stan pliku: ramek `7107:48181` i `6511:53973` już nie ma, zostały `7056:22145` i `6903:39539`.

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
1. ✓ Target implementation: `app/` (2026-12-03, [spec](specs/frontend-hi-fi.md)).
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
| [specs/frontend-hi-fi.md](specs/frontend-hi-fi.md) | living | approved | How is the Figma Hi-Fi design built in `app/`: decisions D1–D10, component map, code structure? |
| [roadmap.md](roadmap.md) | living | in review | Which versions come after v1.0.0 and what goes into each? |
| [backlog.md](backlog.md) | living | in review | Which features, fixes and deferred tasks are outside the current plan? |
| [../CHANGELOG.md](../CHANGELOG.md) | living | — | What changed in each stage and release? |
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
| a spec or solution design | `specs/` | `topic.md` | `Type: living`, `Status: draft` |
| an audit or analysis | `audits/` | `YYYY-MM-DD-topic.md` | `Type: snapshot` |
| a decision | a new row in `decisions.md` | — | — |
| a future feature, fix or deferred task | a new row in `backlog.md` | — | — |
| a change in a stage or release | an entry in `../CHANGELOG.md` (Unreleased) | — | — |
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
