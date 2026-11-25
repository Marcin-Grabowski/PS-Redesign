# Działająca makieta do 1 grudnia — zakres i plan zamknięcia

Type: plan
Status: draft (do zatwierdzenia przez właściciela)

> **25.11:** termin przesunięty na niedzielę 29.11, 20:00. Plan wykonawczy: [2026-11-25-makieta-29-listopada.md](2026-11-25-makieta-29-listopada.md).

**Cel:** do wtorku 1 grudnia 2026 działająca makieta strony w kodzie (Codex / Claude Code), zacommitowana na GitHub (`origin/main`) i udostępniona na Vercel (root directory `app`).

**Termin:** dziś środa 25.11, dostawa we wtorek 1.12. Są 6 dni robocze.

**Próba AI przez n8n (3 grudnia)** to osobny wątek. Nie wchodzi w ten zakres.

## 1. Decyzje do podjęcia (blokery, dziś)

| # | Decyzja | Rekomendacja | Dlaczego |
|---|---|---|---|
| D1 | Docelowa implementacja: `prototype/` czy `app/`? (otwarta od 2026-10-25, [docs/README.md](../README.md)) | `app/` (Next.js + shadcn) | AGENTS.md wskazuje `app/` jako miejsce pracy nad kodem, a Vercel ma root `app`. `prototype/` zostaje jako referencja wizualna. |
| D2 | Wypchnięcie lokalnych commitów na GitHuba (issue #1) | Tak, po przeglądzie `git log origin/main..main` | Vercel buduje tylko to, co jest na GitHubie. Push jest działaniem na zewnątrz, więc wymaga Twojego OK. |
| D3 | Zakres kursów w makiecie | Jeden kurs roczny jako wzorzec + lista kursów krótkich z danymi z copy-deck | Pełne 60 podstron nie zmieści się w 6 dniach. |

## 2. Zakres

### MUST (bez tego makieta nie jest „działająca")

| Ekran / funkcja | Źródło treści | Uwagi |
|---|---|---|
| Nagłówek i stopka | `app/components/site-header.tsx`, `site-footer.tsx` | Przycisk „Zapisz się" w nagłówku. Nawigacja klawiaturą. |
| Strona główna | `app/app/page.tsx`, [copy-deck](../strategy/copy-deck.md) | Hero (krótszy, z CTA), kursy roczne, dofinansowanie w skrócie, opinie jako `[OPINIA]`. |
| Szablon kursu rocznego | Copy-deck, [PRODUCT.md](../../PRODUCT.md) | Jeden kurs (proponuję Web Designer UI/UX) jako wzorzec. Blok ceny tylko na stronach kursów rocznych (A01). |
| Szablon kursu krótkiego | Copy-deck | Oddzielny blok ceny, bez zdjęć, opłata z góry (A01). Karty kursów linkują tylko do właściwej strony (A02). |
| Jak się zapisać | `prototype/jak-sie-zapisac.html`, copy-deck | 4 kroki dla kursu rocznego i 3 dla krótkiego. |
| Kontakt | `app/app/kontakt/page.tsx`, `contact-form.tsx` | Formularz już istnieje. Sprawdzić, czy przyciski CTA prowadzą do kroku następnego (A03). |
| Responsywność | — | Mobile 375 px i desktop 1440 px dla wszystkich ekranów MUST. |
| Dostępność | — | Kontrast, fokus klawiatury, etykiety formularza. Pozycje 2–3 z listy otwartych w docs/README. |

### SHOULD (jeśli zostanie czas)

- Strona „Dla firm" i „Dofinansowanie" (szkielet + treści z copy-deck).
- Pozostałe kursy roczne i krótkie jako dane w szablonie.
- „O szkole" i „Kadra" z zaznaczonymi miejscami na materiały.

### WON'T do 1 grudnia

- Migracja 60 podstron i publikacja na żywej stronie publishingschool.pl (issue #4 — zakres po 1 grudnia).
- Blog (411 wpisów).
- Prace absolwentów i zdjęcia szkoły (brak materiałów od szkoły).
- Synchronizacja design systemu z Claude Design (issue #5) — po makiecie.
- Pełne przeniesienie wszystkich mockupów z Figmy 1:1.

## 3. Zasady obowiązujące przy każdej zmianie

- **Żadnych zmyślonych liczb ani opinii w kodzie.** Używamy `[OPINIA]` i oznaczonych miejsc na materiały (PRODUCT.md, decyzja z 2026-09-18). Figma może mieć zmyślone opinie, kod nie.
- **Tylko shadcn/Tailwind.** Nic z Preline.
- **Fakty tylko z** [docs/strategy/copy-deck.md](../strategy/copy-deck.md). Brak faktu w copy-decku = placeholder, nie wymysł.
- **Komendy przed każdym commitem:** `cd app && npm run lint && npm run typecheck`, a przed wdrożeniem także `npm run build`.
- **Commit po każdym ekranie MUST**, z krótkim opisem. Push co najmniej raz dziennie, żeby Vercel tworzył podglądy.

## 4. Harmonogram

| Dzień | Co | Wyjście |
|---|---|---|
| Śr 25.11 | D1, D2, D3; przegląd `origin/main..main`; zamknięcie zakresu tym dokumentem | Zatwierdzony zakres, zrobiony push (po OK) |
| Czw 26.11 | Podłączenie Vercela (root `app`, issue #2); nagłówek, stopka, layout bazowy | Pierwszy podgląd na Vercel |
| Pt 27.11 | Strona główna | Ekran MUST 1 gotowy |
| Sob 28.11 | Szablon kursu rocznego i krótkiego, bloki ceny (A01, A02) | Dwa szablony działają |
| Nd 29.11 | Jak się zapisać, Kontakt, CTA (A03) | Ścieżka zapisu przejdzie od początku do końca |
| Pon 30.11 | Responsywność, dostępność, testy w przeglądarce (mobile, klawiatura) | Lista poprawek zamknięta |
| Wt 1.12 | Ostatni push, sprawdzenie wdrożenia na Vercel, aktualizacja docs/README i decisions.md | Makieta dostępna pod adresem Vercel |

Każdy etap kończy się zieloną komendą lint/typecheck i commitem.

## 5. Definicja ukończenia (1 grudnia)

- [ ] `npm run lint`, `npm run typecheck` i `npm run build` w `app/` przechodzą.
- [ ] Wszystkie ekrany z sekcji MUST działają na 375 px i 1440 px.
- [ ] Ścieżka zapisu: strona główna → kurs → „Zapisz się" → „Jak się zapisać" → kontakt, bez martwych linków.
- [ ] Zero zmyślonych liczb i opinii w kodzie; wszystkie miejsca na materiały oznaczone `[OPINIA]` lub podobnie.
- [ ] Audyty A01–A03 zamknięte.
- [ ] Commit na `origin/main` i działający adres na Vercel.
- [ ] `docs/README.md` ma aktualny status, a `docs/decisions.md` zawiera D1–D3 z datą.
- [ ] `python3 scripts/check_docs.py` kończy się kodem 0.

## 6. Ryzyka

| Ryzyko | Skutek | Plan |
|---|---|---|
| Brak materiałów od szkoły (zdjęcia, opinie, wyniki) | Puste bloki na stronie | Oznaczone miejsca na materiały; to nie blokuje makiety. |
| Otwarta decyzja D1 (prototype vs app) | Praca w dwóch miejscach | Rozstrzygnąć dziś. |
| Zakres większy niż 6 dni | Niedokończone ekrany | Ograniczyć się do MUST; SHOULD tylko po zamknięciu MUST. |
| Rozjazd Figma ↔ kod | Makieta różni się od projektu | Źródłem prawdy jest Figma (link w [figma-links.md](../figma-links.md)). Różnice notować w PR lub w tym dokumencie. |

## 7. Powiązane

- [PRODUCT.md](../../PRODUCT.md) — cel: zapisy.
- [docs/strategy/copy-deck.md](../strategy/copy-deck.md) — treści i fakty.
- [docs/audits/2026-11-16-audit-publishing-school.md](../audits/2026-11-16-audit-publishing-school.md) — poprawki A01–A03.
- [docs/decisions.md](../decisions.md) — decyzje właściciela.
- Projekt GitHub: https://github.com/users/Marcin-Grabowski/projects/3
