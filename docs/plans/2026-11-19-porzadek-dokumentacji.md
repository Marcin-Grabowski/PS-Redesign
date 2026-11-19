<!-- check-docs: skip -->
# Porządek dokumentacji PS-redesign — plan wdrożenia

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Cel:** cała wiedza o projekcie trafia do `/Users/marcin/Work/PS-redesign` i ma jedno wejście dla agentów (`AGENTS.md`) oraz jedno dla ludzi (`docs/README.md`). Pilnuje tego skrypt, żeby dokumenty nie rozproszyły się znowu.

**Architektura:** `AGENTS.md` w katalogu głównym repo to jedyny plik instrukcji dla Claude Code i Codexa. To krótka mapa z twardymi zasadami (każda z powodem), komendami i nawykami pracy. `docs/` to jedyne miejsce na dokumenty. Katalogi są nazwane od rodzaju treści, nigdy od narzędzia, które ją wytworzyło. Skrypt `scripts/sprawdz_docs.py` (Python 3, tylko biblioteka standardowa) sprawdza linki, przestarzałe nazwy, nagłówki, katalogi nazwane od narzędzi i długość `AGENTS.md`.

**Stack:** Markdown, git, Python 3 (`unittest`), Claude Code ≥ 2.1.277 (czyta `AGENTS.md` natywnie; zainstalowana jest 2.1.328), Codex CLI 0.169.0.

**Spec:** propozycja z rozmowy 2026-11-19, poprawiona w tej samej rozmowie: źródła niżej, walidacja pliku od ChatGPT, porównanie z repozytoriami Konrada Bujaka i szkielet folderu zatwierdzony przez użytkownika. Ten plan jest jej jedynym zapisem.

## Źródła i co z nich bierzemy

| Źródło | Zasada w planie |
|---|---|
| [Claude Help: CLAUDE.md i lepsze prompty](https://support.claude.com/en/articles/14553240-give-claude-context-claude-md-and-better-prompts) | Plik instrukcji „under roughly 200 lines”. Zawiera komendy, konwencje, architekturę w 3 zdaniach, twarde zasady i pułapki. Nie zawiera changelogu, historii ani rzeczy oczywistych z drzewa plików. Gdy agent dwa razy pomyli się tak samo, dopisz jedną linię. Raz na kwartał przegląd. |
| [Claude Code: memory](https://code.claude.com/docs/en/memory) | `AGENTS.md` jest czytany natywnie, „only when you have no CLAUDE.md in your working directory or above it”. Blokuje go także `CLAUDE.local.md`. Pliki w podkatalogach (np. `app/CLAUDE.md`) ładują się na żądanie i nie blokują `AGENTS.md`. Pamięć automatyczna jest przypisana do repozytorium gita. |
| [Codex: AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md) | Codex czyta `AGENTS.md` od katalogu głównego gita w dół, do katalogu bieżącego, z limitem `project_doc_max_bytes` = 32 KiB łącznie. |
| [VS Code: context engineering](https://code.visualstudio.com/docs/agents/guides/context-engineering-guide) | Instrukcje to zwięzła lista linków do istniejących dokumentów plus polecenie „zgłoś niespójność”. Dokument pomocniczy tworzymy tylko wtedy, gdy brakuje informacji. „Markdown links don't guarantee that linked content reaches the model”, więc twarde zasady są w `AGENTS.md` wprost. |
| [Diátaxis](https://diataxis.fr/pl/) | Cztery typy dokumentów, rozróżniane kompasem („action or cognition?”, „acquisition or application?”). Struktura rośnie „from the inside”: bez pustych katalogów, małymi krokami, każdy krok osobnym commitem. |
| [OpenAI: harness engineering](https://openai.com/pl-PL/index/harness-engineering/) | **Nie udało się pobrać (403), treść niezweryfikowana.** Przyjmujemy tylko idee zgodne z pozostałymi źródłami: plik agenta jako mapa, repo jako jedyne źródło prawdy, zasady pilnowane skryptem. |
| ChatGPT: `struktura-moje-projekty.md` (zwalidowany 2026-11-19) | Bierzemy: `AGENTS.md` jako jeden plik dla obu narzędzi, plik z linkami do Figmy, stałe statusy dokumentów, zasadę „aktualizuj zamiast duplikować”. Nie bierzemy: `docs/sessions/`, osobnego pliku na każdą decyzję, `brief.md` (tę rolę pełni `PRODUCT.md`), nazw ze spacjami. |
| [github.com/konradbjk](https://github.com/konradbjk) (`building-knowledge-graphs`, `advanced-rag-talks`) | Tylko `AGENTS.md`, bez `CLAUDE.md`. Zasady z powodem („Do not introduce… unless there is a concrete gap”). Sekcja nawyków pracy wzorowana na „Change Rules”. Plany leżą przy temacie, nie w folderze narzędzia. |

## Ustalenia globalne

- Wszystkie dokumenty projektu są w `/Users/marcin/Work/PS-redesign/ps-redesign-repository`. Poza repo, w `/Users/marcin/Work/PS-redesign/figma/`, leżą tylko pliki `.fig`. W `PS-redesign` nie tworzymy pliku instrukcji. Sesje Claude i Codexa uruchamiamy w katalogu repo.
- Jedyny plik instrukcji w katalogu głównym repo to `AGENTS.md`. Ma poniżej 200 linii i poniżej 32 KiB. **W katalogu głównym repo ani w `PS-redesign` nie tworzymy `CLAUDE.md`, `.claude/CLAUDE.md` ani `CLAUDE.local.md`**, bo każdy z nich wyłącza czytanie `AGENTS.md` przez Claude Code.
- Katalogi w `docs/` są nazwane od rodzaju treści. Domyślne ścieżki zapisu ze skilli i pluginów (np. `docs/superpowers/plans/`, `docs/superpowers/specs/`) nie obowiązują. Wyjątkiem są pliki, które narzędzie musi znaleźć w stałym miejscu, żeby działać: `PRODUCT.md` (impeccable, `site/build.py:610`, `app/app/page.tsx:483`), `.claude/`, `.agents/`, `.impeccable/`.
- Język dokumentów: polski. Nazwy plików: małe litery, myślniki, bez polskich znaków, bez numerów wersji.
- Nagłówek dokumentu w kategoriach `docs/` to linie zaraz pod tytułem H1:
  - `Typ: żywy` + `Status: szkic | do przeglądu | zatwierdzony`. Dokument żywy pokazuje stan bieżący i jest nadpisywany. W Diátaxis to referencja albo wyjaśnienie. Istniejące opisowe linie `Status:` w żywych dokumentach zamieniamy na `Uwagi:`. Startowy status każdego żywego dokumentu to `do przeglądu`, a zmienia go użytkownik.
  - `Typ: migawka`: audyt lub analiza, nazwa `RRRR-MM-DD-temat.md`, nie edytujemy. Istniejące opisowe linie `Status:` zostają.
  - `Typ: archiwum` + `Zastąpiony przez: <ścieżka>`: nazwa `RRRR-MM-DD-temat.md`.
- Plany: `docs/plany/RRRR-MM-DD-temat.md`, bez linii `Typ:`. W zakończonych planach poprawiamy tylko ścieżki.
- Katalog tworzymy dopiero z pierwszym plikiem. Dotyczy to też `docs/specyfikacje/` i `docs/_do-przejrzenia/`.
- Niczego nie usuwamy bez akceptacji użytkownika. Wyjątek zaakceptowany 2026-11-19: 3 pliki PNG gradientów (Task 2). Pozostałe usunięcia czekają na zgodę w Task 6.
- Figmy nie zmieniamy.
- Każdy commit kończy się linią `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Docelowa mapa plików

| Skąd | Dokąd | Typ |
|---|---|---|
| `copy-deck.md` | `docs/strategia/copy-deck.md` | żywy |
| `PODSUMOWANIE.md` | `docs/archiwum/2026-10-25-podsumowanie.md` | archiwum → `docs/README.md` |
| `docs/plan-design-systemu.md` | `docs/archiwum/2026-11-05-plan-design-systemu.md` | archiwum → `docs/design-system/design-system.md` |
| `docs/figma-*.md` (9 plików) | `docs/design-system/figma/` (te same nazwy) | żywe: `figma-nazewnictwo`, `figma-dostepnosc`, `figma-color-text`, `figma-kolory-kategorii`, `figma-sekcje-z-zakladkami`, `figma-strony-komponentow`; migawki: `figma-zmienne-etap-1`, `figma-porzadki-etap-2`, `figma-wersja-1-0` |
| `docs/ikony-material-symbols.md`, `docs/pobierz-ikony.sh` | `docs/design-system/ikony/` | żywy |
| `docs/kolory-grup/` | `docs/design-system/kolory-grup/` | żywy |
| `docs/gradient/banner-magenta-glow.md` | `docs/archiwum/2026-11-03-gradient-banner-magenta-glow.md` | archiwum → `docs/design-system/design-system.md` (jeden gradient `bg/gradient`) |
| `docs/gradient/overprint-tide.md` | `docs/archiwum/2026-11-02-gradient-overprint-tide.md` | archiwum → jw. |
| `docs/gradient/*.png` (3 pliki, ok. 17 MB, poza gitem) | **usunięte** (zgoda użytkownika 2026-11-19: „w figmie jest już jeden gradient”) | |
| `docs/prompty/` | bez zmian | (pomijany przez nagłówki) |
| `docs/superpowers/plans/*.md` (4 pliki, z tym planem) | `docs/plany/` (te same nazwy) | plan |
| `~/plan-design-system-v5.md` | `docs/design-system/design-system.md` | żywy |
| `~/porownanie-kolory-tailwind.md` | `docs/design-system/kolory-figma-tailwind.md` | żywy |
| `~/plan-body-colors-wcag.md` | `docs/archiwum/2026-11-16-body-colors-v4.md` | archiwum → `docs/design-system/design-system.md` |
| `~/architektura-strony-dla-firm.md` | `docs/architektura/architektura-strony.md` | żywy |
| `~/propozycja-tresci-dla-firm-konwersja.md` | `docs/architektura/dla-firm-tresc.md` | żywy |
| `~/audyt-publishing-school-2026-11-16.md` | `docs/audyty/2026-11-16-audyt-publishing-school.md` | migawka |
| `~/analiza-social-proof.md` | `docs/audyty/2026-11-16-analiza-social-proof.md` | migawka |
| `~/audyt-architektury-dla-firm-2026-11-17.md` | `docs/audyty/2026-11-17-audyt-architektury-dla-firm.md` | migawka |
| `pko-menu-top.png`, `pko-scrollmenu.png` | `docs/referencje/` | (obrazy, do gita) |
| `PS Lo-Fi.fig` (35 MB, poza gitem) | `/Users/marcin/Work/PS-redesign/figma/PS Lo-Fi.fig` | poza repo |
| nowe | `AGENTS.md`, `docs/README.md`, `docs/decyzje.md`, `docs/figma-linki.md`, `scripts/sprawdz_docs.py`, `scripts/test_sprawdz_docs.py` | |

Daty w nazwach archiwalnych gradientów pochodzą z dat plików PNG (2.11 i 3.11). Wykonawca potwierdza je przez `git log --format=%as -1 -- docs/gradient/<plik>.md`. Jeśli data się różni, obowiązuje data z gita.

Szkielet po wdrożeniu (zatwierdzony przez użytkownika 2026-11-19):

```
PS-redesign/
├── figma/PS Lo-Fi.fig
└── ps-redesign-repository/
    ├── AGENTS.md · README.md · PRODUCT.md · .gitignore
    ├── docs/
    │   ├── README.md · decyzje.md · figma-linki.md
    │   ├── strategia/ · architektura/ · audyty/ · plany/ · prompty/ · referencje/ · archiwum/
    │   └── design-system/ (design-system.md, kolory-figma-tailwind.md, figma/, ikony/, kolory-grup/)
    ├── scripts/ · site/ · app/ · ikony-material/
    └── .claude/ · .agents/ · .impeccable/ · .backup/ · .playwright-mcp/   (poza gitem)
```

## Na co uważać przy przeglądzie

1. **Przestarzała nazwa w zwykłym tekście**, np. „rozdz. 15 pliku `plan-design-system-v5.md`” w `kolory-figma-tailwind.md:4`. Link nie jest zepsuty, ale czytelnik szuka nieistniejącego pliku. Test: `test_stara_nazwa_w_tekscie`.
2. **Skill zapisuje do swojej domyślnej ścieżki mimo reguły**, np. writing-plans do `docs/superpowers/plans/`. Test: `test_katalog_nazwany_od_narzedzia`.
3. **Plik, który wyłącza `AGENTS.md`**: ktoś (albo skill `/init`) tworzy `CLAUDE.md` w katalogu głównym i Claude przestaje czytać zasady. Test: `test_claude_md_blokuje_agents_md`.
4. **Linki do usuniętych obrazów PNG** w archiwalnych plikach gradientów, a także **linki względne w plikach przeniesionych o poziom głębiej**. Testy: `test_link_wzgledny_po_przeniesieniu` i krok 4 w Task 2.
5. **Ścieżki ze spacją i polskimi znakami** (`PS Lo-Fi.fig`, `Typ: żywy`). Test: `test_naglowek_z_polskim_znakiem`. Każde `mv` z cudzysłowami.

---

### Task 1: Skrypt sprawdzający dokumentację

**Pliki:**
- Utwórz: `scripts/sprawdz_docs.py`
- Test: `scripts/test_sprawdz_docs.py`

**Interfejsy:**
- Dostarcza (używane w Task 2–6). Każda funkcja zwraca `list[str]` problemów w formacie `ścieżka:linia: opis`:
  - `sprawdz_linki(root: Path)`: linki `[..](x)` do plików lokalnych, względne wobec pliku. Pomija `http(s):`, `mailto:` i część `#kotwica`.
  - `sprawdz_sciezki_w_kodzie(root: Path)`: tokeny w backtickach kończące się na `.md` i zawierające `/`. Muszą istnieć względem katalogu głównego albo względem pliku. Tokeny bez `/` są pomijane.
  - `sprawdz_stare_nazwy(root: Path)`: każde wystąpienie nazwy z `STARE_NAZWY` poza `docs/archiwum/`.
  - `sprawdz_naglowki(root: Path)`: dla `.md` w `docs/{strategia,architektura,design-system,audyty,archiwum}` w pierwszych 15 liniach musi być `Typ: żywy|migawka|archiwum`. `żywy` wymaga `Status: szkic|do przeglądu|zatwierdzony`, `archiwum` wymaga `Zastąpiony przez:`. Pliki w `docs/audyty/`, `docs/archiwum/` i `docs/plany/` mają prefiks `\d{4}-\d{2}-\d{2}-`.
  - `sprawdz_katalogi_narzedzi(root: Path)`: błąd, gdy istnieje katalog `docs/<nazwa>` z `NAZWY_NARZEDZI = {"superpowers", "impeccable", "claude", "codex", "figma-agent"}`.
  - `sprawdz_plik_instrukcji(root: Path)`: `AGENTS.md` istnieje, ma poniżej 200 linii i poniżej 32 768 bajtów. W katalogu głównym nie ma `CLAUDE.md`, `.claude/CLAUDE.md` ani `CLAUDE.local.md`.
  - `sprawdz_katalog_glowny(root: Path)`: w katalogu głównym repo nie ma plików `.md` poza `README.md`, `AGENTS.md` i `PRODUCT.md`.
  - `main() -> int`: uruchamia wszystkie funkcje dla katalogu nad `scripts/`, wypisuje problemy i zwraca 0 albo 1.
  - Wspólne wykluczenia skanowania treści: `node_modules`, `.next`, `.git`, `.claude`, `.agents`, `.backup`, `.impeccable`, `.playwright-mcp`, `app/` oraz pliki z komentarzem `<!-- sprawdz-docs: pomin -->`.
  - `STARE_NAZWY = ["plan-design-system-v5.md", "plan-body-colors-wcag.md", "porownanie-kolory-tailwind.md", "architektura-strony-dla-firm.md", "propozycja-tresci-dla-firm-konwersja.md", "audyt-architektury-dla-firm-2026-11-17.md", "audyt-publishing-school-2026-11-16.md", "analiza-social-proof.md", "PODSUMOWANIE.md", "plan-design-systemu.md"]`. Bez `docs/superpowers`: `AGENTS.md` wymienia tę ścieżkę jako przykład zakazanej, a sam katalog wyłapuje `sprawdz_katalogi_narzedzi`.

- [ ] **Krok 1: Zacommituj osobno oczekującą zmianę.** Diff nie może trafić do commita z przenosinami.

```bash
git add docs/figma-strony-komponentow.md
git commit -m "Uzupełnij opis stron komponentów w Figmie"
```

- [ ] **Krok 2: Napisz nieprzechodzące testy** (`unittest`, każdy test buduje drzewo w `tempfile.TemporaryDirectory()`)
  - `test_link_wzgledny_po_przeniesieniu`: `docs/archiwum/a.md` z `[x](figma-dostepnosc.md)`, a plik jest w `docs/design-system/figma/`. Oczekiwane: 1 problem zawierający `a.md:`. Po zmianie na `../design-system/figma/figma-dostepnosc.md`: 0 problemów.
  - `test_link_zewnetrzny_i_kotwica`: `[a](https://x.pl/b.md)` i `[b](istnieje.md#sekcja)` dają 0 problemów. `[c](brak.png)` daje 1.
  - `test_sciezka_w_backtickach`: `` `docs/brak.md` `` daje 1, `` `docs/jest.md` `` daje 0, `` `copy-deck.md` `` jest pominięty.
  - `test_stara_nazwa_w_tekscie`: „rozdz. 15 pliku plan-design-system-v5.md” w `docs/design-system/b.md` daje 1. To samo zdanie w `docs/archiwum/2026-01-01-c.md` i w pliku z `<!-- sprawdz-docs: pomin -->` daje 0.
  - `test_naglowek_z_polskim_znakiem`: `# T\n\nTyp: żywy\nStatus: do przeglądu\n` w `docs/architektura/t.md` daje 0. Bez linii `Status:` daje 1. Ze `Status: częściowo wdrożone` daje 1. `Typ: archiwum` bez `Zastąpiony przez:` daje 1.
  - `test_prefiks_daty`: `docs/audyty/audyt.md` (z poprawnym `Typ: migawka`) daje 1, `docs/audyty/2026-11-16-audyt.md` daje 0, `docs/plany/plan.md` daje 1.
  - `test_katalog_nazwany_od_narzedzia`: istniejący `docs/superpowers/plans/x.md` daje co najmniej 1 problem, `docs/plany/2026-11-19-x.md` daje 0.
  - `test_claude_md_blokuje_agents_md`: `AGENTS.md` (10 linii) daje 0. Do tego `CLAUDE.md` w katalogu głównym daje 1, `CLAUDE.local.md` daje 1, a `app/CLAUDE.md` daje 0. `AGENTS.md` z 200 liniami daje 1, z 33 000 bajtów w 50 liniach daje 1, a brak `AGENTS.md` daje 1.
  - `test_katalog_glowny`: `README.md`, `AGENTS.md` i `PRODUCT.md` dają 0. Dodatkowy `PODSUMOWANIE.md` daje 1.
  - `test_wykluczenia`: zepsuty link w `node_modules/x/README.md`, `app/AGENTS.md` i `.claude/worktrees/w/README.md` daje 0.

- [ ] **Krok 3: Uruchom testy i potwierdź, że nie przechodzą**

Uruchom: `python3 -m unittest scripts/test_sprawdz_docs.py -v`
Oczekiwane: `ModuleNotFoundError` / `ImportError` dla `sprawdz_docs`.

- [ ] **Krok 4: Zaimplementuj funkcje z bloku Interfejsy w `scripts/sprawdz_docs.py`**

Linki znajduj wyrażeniem `\]\(([^)\s]+)\)`, a backticki wyrażeniem `` `([^`\s]+\.md)` ``. Pliki czytaj z `encoding="utf-8"`. `if __name__ == "__main__": sys.exit(main())`.

- [ ] **Krok 5: Uruchom testy i potwierdź, że przechodzą**

Uruchom: `python3 -m unittest scripts/test_sprawdz_docs.py -v`
Oczekiwane: `OK`, 10 testów.

- [ ] **Krok 6: Zapisz stan wyjściowy**

Uruchom: `python3 scripts/sprawdz_docs.py; echo $?`
Oczekiwane: kod `1`. Lista zawiera co najmniej: brak `AGENTS.md`, `PODSUMOWANIE.md` i `copy-deck.md` w katalogu głównym oraz `docs/superpowers`. Liczbę problemów wpisz do opisu commita.

- [ ] **Krok 7: Commit** `git add scripts/ && git commit -m "Dodaj skrypt sprawdzający dokumentację"`

### Task 2: Przeniesienie dokumentów, które są już w repo

**Pliki:**
- Przenieś: wiersze tabeli „Docelowa mapa plików” ze źródłem w repo. Pliki śledzone przenoś przez `git mv`, nieśledzone (`docs/superpowers/plans/2026-11-09-design-system-jako-baza.md`, ten plan, `pko-*.png`, `docs/prompty/`) przez `mv` + `git add`.
- Usuń: `docs/gradient/banner-magenta-glow.png`, `docs/gradient/overprint-tide.png`, `docs/gradient/overprint-tide-m70.png`
- Zmień ścieżki w:
  - `docs/archiwum/2026-11-05-plan-design-systemu.md` (dawne linie 34, 125)
  - `docs/plany/2026-11-05-dokonczenie-design-systemu.md` (11, 42, 97, 113)
  - `docs/plany/2026-11-09-design-system-jako-baza.md` (5, 7, 100)
  - `docs/plany/2026-10-30-makieta-braki.md` (11, 15, 16, 49, 56, 69, 73, 90, 118, 129, 135)
  - `docs/archiwum/2026-10-25-podsumowanie.md` (8, 38, 40)
  - `PRODUCT.md` (36, 48)
  - `README.md` (14)
  - `docs/design-system/ikony/pobierz-ikony.sh:2` (komentarz)

**Interfejsy:**
- Korzysta z: `python3 scripts/sprawdz_docs.py` (Task 1)
- Dostarcza: katalogi `docs/strategia/`, `docs/design-system/{figma,ikony,kolory-grup}/`, `docs/plany/`, `docs/archiwum/`, `docs/referencje/`

- [ ] **Krok 1: Przenieś pliki wiersz po wierszu z tabeli.** Usuń 3 pliki PNG (`rm`, zgoda z 2026-11-19). Usuń puste katalogi `docs/gradient/` i `docs/superpowers/`.
- [ ] **Krok 2: Dodaj nagłówki według kolumny Typ.** W żywych dokumentach opisowe `Status:` zamieniasz na `Uwagi:` i dodajesz `Status: do przeglądu`.
- [ ] **Krok 3: Popraw ścieżki w plikach z listy.** W `pobierz-ikony.sh:2` wpisz `docs/design-system/ikony/ikony-material-symbols.md`. Domyślnego katalogu wyjściowego `ikony-material` nie zmieniasz.
- [ ] **Krok 4: Usuń linki do PNG w dwóch archiwalnych plikach gradientów.** Link `[banner-magenta-glow.png](banner-magenta-glow.png)` i analogiczne zastępujesz tekstem „podgląd usunięty 2026-11-19; obowiązujący gradient: `bg/gradient`, zob. `docs/design-system/design-system.md`”.
- [ ] **Krok 5: Uruchom skrypt**

Uruchom: `python3 scripts/sprawdz_docs.py`
Oczekiwane: brak problemów z linkami, nagłówkami, prefiksami i `docs/superpowers`. Zostają tylko: brak `AGENTS.md` oraz wystąpienia `STARE_NAZWY` w treściach, które przyjdą z `~` w Task 3, jeśli takie są.

- [ ] **Krok 6: Sprawdź, że historia przeszła**

Uruchom: `git log --follow --oneline docs/design-system/figma/figma-strony-komponentow.md | head -3`
Oczekiwane: na liście jest commit z Task 1, krok 1.

- [ ] **Krok 7: Commit** `git commit -m "Uporządkuj dokumentację w repo według rodzaju treści"`

### Task 3: Import dokumentów z katalogu domowego

**Pliki:**
- Skopiuj (`cp`, nie `mv`; oryginały usuwa dopiero Task 6): 8 wierszy `~/…` z tabeli
- Zmień: `docs/design-system/design-system.md` (dawne linie 1, 3, 5, 1104), `docs/design-system/kolory-figma-tailwind.md` (linia 4)

**Interfejsy:**
- Korzysta z: kategorii z Task 2 i skryptu z Task 1

- [ ] **Krok 1: Skopiuj 8 plików pod nowe nazwy.**
- [ ] **Krok 2: Dodaj nagłówki** (żywe dokumenty: `Status: do przeglądu`, a opisowy status przenosisz do `Uwagi:`). W `2026-11-16-body-colors-v4.md` dodaj `Zastąpiony przez: ../design-system/design-system.md`.
- [ ] **Krok 3: Zamień odwołania do starych nazw.**
  - `design-system.md:1`: tytuł bez „(wersja 5)”.
  - `design-system.md:5`: `plan-body-colors-wcag.md` → `[wersja 4](../archiwum/2026-11-16-body-colors-v4.md)`.
  - `design-system.md:1104`: `porownanie-kolory-tailwind.md` → `[kolory-figma-tailwind.md](kolory-figma-tailwind.md)`.
  - `kolory-figma-tailwind.md:4`: `plan-design-system-v5.md` → `[design-system.md](design-system.md)`.
- [ ] **Krok 4: Uruchom skrypt.** Oczekiwane: jedyny problem to brak `AGENTS.md`. Dodatkowo `grep -rn "Users/marcin/[a-z-]*\.md" docs` zwraca pusty wynik.
- [ ] **Krok 5: Porównaj migawki z oryginałami.** Dla każdej z 3 migawek:

Uruchom: `diff <(sed '/^Typ:/d' docs/audyty/2026-11-16-audyt-publishing-school.md) ~/audyt-publishing-school-2026-11-16.md`
Oczekiwane: brak różnic poza ewentualną pustą linią po nagłówku.

- [ ] **Krok 6: Commit** `git commit -m "Przenieś dokumenty projektu z katalogu domowego do docs/"`

### Task 4: `docs/decyzje.md`, `docs/figma-linki.md`, `docs/README.md`

**Pliki:**
- Utwórz: `docs/decyzje.md`, `docs/figma-linki.md`, `docs/README.md`

**Interfejsy:**
- Korzysta z: ostatecznych ścieżek z Task 2–3
- Dostarcza: trzy pliki, do których odsyła `AGENTS.md` (Task 5)

- [ ] **Krok 1: Napisz `docs/decyzje.md`.** Nagłówek `Typ: żywy`, `Status: do przeglądu`. Tabela `| Data | Obszar | Decyzja | Powód | Źródło | Status |`, gdzie Status to `obowiązuje` albo `zastąpiona → <data>`. Kolejność od najnowszych, każdy wiersz ze źródłem. Wiersze bierzesz z:
  - 9 pamięci Claude: `~/.claude/projects/-Users-marcin/memory/ps-lofi-*.md` (3) i `~/.claude/projects/-Users-marcin-Work-PS-Redesign/memory/*.md` (6, bez `MEMORY.md`). Źródło: „pamięć Claude, <data>”. Powód bierzesz z linii `**Why:**`.
  - `design-system.md`: tabela „Zmiany po Twoich decyzjach” i rozdz. 10 „Decyzje”.
  - `2026-11-16-audyt-publishing-school.md`: „Przyjęte ustalenia użytkownika”.
  - Z dzisiejszej rozmowy (2026-11-19):
    - jeden gradient `bg/gradient`, warianty z `docs/gradient` zarchiwizowane, PNG usunięte;
    - `AGENTS.md` jako jedyny plik instrukcji;
    - katalogi nazwane od treści, nie od narzędzi;
    - `figma-linki.md` w `docs/`;
    - `.playwright-mcp/` poza gitem.
  - Sprzeczność zapisujesz wprost jako dwa wiersze, oba ze statusem „obowiązuje”: w makiecie Figma opinie są zmyślone (2026-10-30), a w `site/` i `app/` nie zmyślamy (`PRODUCT.md`).
- [ ] **Krok 2: Napisz `docs/figma-linki.md`** (`Typ: żywy`, `Status: do przeglądu`).
  - Plik: `PS-Lo-Fi`, fileKey `KEeYXa2v9EHcMh95C4xxpc`, link `https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi`, kopia lokalna `/Users/marcin/Work/PS-redesign/figma/PS Lo-Fi.fig`.
  - Tabela `| Ramka / sekcja | node-id | Link | Gdzie opisana |`. Wypełniasz ją każdym `node-id`, który zwraca `grep -rhoE "https://www\.figma\.com/[^ )>\"]+" docs`. Nazwę ramki bierzesz z kontekstu linii w dokumencie źródłowym. Jeśli kontekst jej nie podaje, wpisujesz „(bez nazwy w dokumentach)”.
- [ ] **Krok 3: Napisz `docs/README.md`** (`Typ: żywy`, `Status: do przeglądu`, do ~120 linii) z sekcjami:
  - **Stan projektu (2026-11-19).** Tylko fakty ze źródłem: rozdz. 14 `design-system.md`, lista „Nie zrobione” z pamięci `ps-lofi-design-system-plan`, priorytety P0 z audytu 16.11. Z podsumowania 25.10 punkty 1 (commit) i 2 (`app/.git` nie istnieje) oznaczasz jako zamknięte, punkty 3–6 przenosisz jako otwarte.
  - **Mapa dokumentów.** Tabela `| Dokument | Typ | Status | Na jakie pytanie odpowiada |` dla każdego pliku w `docs/` poza `plany/` i `prompty/`.
  - **Gdzie zapisać nowy dokument.** Tabela: plan → `plany/`, specyfikacja → `specyfikacje/` (tworzysz przy pierwszej), audyt → `audyty/`, decyzja → wiersz w `decyzje.md`, design system → `design-system/`, link do Figmy → `figma-linki.md`. Dalej zdanie „niezależnie od skilla, który go wytworzył”, kompas Diátaxis w jednym zdaniu i zasada „katalog tylko z pierwszym plikiem”. Wzorce nazw zapisujesz bez ścieżki (`RRRR-MM-DD-temat.md`), bo skrypt sprawdza każdą ścieżkę `.md` z `/` w backtickach.
  - **Przegląd raz na kwartał.** Uruchom skrypt, przeczytaj `AGENTS.md` i usuń nieaktualne wpisy, a zakończone plany oznacz statusem. Następny przegląd: 2027-02-19.
- [ ] **Krok 4: Uruchom skrypt.** Oczekiwane: jedyny problem to brak `AGENTS.md`.
- [ ] **Krok 5: Commit** `git commit -m "Dodaj rejestr decyzji, linki do Figmy i stronę startową dokumentacji"`

### Task 5: `AGENTS.md`, `README.md`, `.gitignore`

**Pliki:**
- Utwórz: `AGENTS.md`
- Zmień:
  - `README.md`: tabela „Struktura”. Usuń wiersz `*.html w katalogu głównym` (takie pliki nie istnieją), dodaj `docs/`, `scripts/` i `AGENTS.md`, dodaj sekcję „Zacznij tutaj” z linkami do `docs/README.md`, `PRODUCT.md` i `docs/figma-linki.md`.
  - `.gitignore`: dopisz `*.fig`, `.playwright-mcp/` i `CLAUDE.local.md`.

**Interfejsy:**
- Korzysta z: `docs/README.md`, `docs/decyzje.md`, `docs/figma-linki.md` (Task 4), `scripts/sprawdz_docs.py` (Task 1)

- [ ] **Krok 1: Napisz `AGENTS.md`** (cel: 70–110 linii). Każda twarda zasada ma powód w tej samej linii, po „—”. Sekcje w tej kolejności:
  1. **Projekt.** Trzy zdania: Publishing School, Figma PS-Lo-Fi (`KEeYXa2v9EHcMh95C4xxpc`), prototyp `site/` (Tailwind, `site/build.py`), aplikacja `app/` (Next.js + shadcn). Cel strony to zapisy (`PRODUCT.md`).
  2. **Zanim zaczniesz.** Przeczytaj `docs/README.md` i `docs/decyzje.md`. Niespójność między dokumentami zgłoś, nie wybieraj po cichu. Istniejący dokument aktualizuj, zamiast tworzyć duplikat.
  3. **Komendy.**
     - `cd site && python3 build.py`
     - `python3 -m http.server 8765` → `http://localhost:8765/site/index.html`
     - `cd app && npm run dev`, `npm run lint`, `npm run typecheck`
     - `python3 scripts/sprawdz_docs.py`
     - `python3 -m unittest scripts/test_sprawdz_docs.py`
  4. **Dokumenty.**
     - Zapisuj tylko w `docs/` według tabeli w `docs/README.md`, nigdy w `~` — dokumenty rozsiane po katalogu domowym były przyczyną tego porządku.
     - Domyślne ścieżki zapisu ze skilli i pluginów (np. `docs/superpowers/…`) nie obowiązują — katalog wynika z rodzaju treści, nie z narzędzia.
     - Nagłówki `Typ:` / `Status:`; migawek nie edytujesz.
     - Nową decyzję dopisujesz jako wiersz w `docs/decyzje.md`.
     - Po przeniesieniu albo zmianie nazwy pliku uruchom `python3 scripts/sprawdz_docs.py`.
  5. **Twarde zasady:**
     - Figmy nie zmieniaj bez wyraźnego polecenia dotyczącego konkretnej części; zmiany zapisuj w dokumencie w `docs/` — użytkownik zatwierdza zmiany przed wdrożeniem.
     - Nie usuwaj plików, warstw, zmiennych ani kolekcji bez akceptacji listy — usunięte w Figmie i pliki spoza gita nie wracają.
     - Kolory: tylko własne zmienne `Semantic`, bez domyślnych kolorów shadcn i nowych ról o nazwach z shadcn — równoległe źródła kolorów były główną przyczyną bałaganu w zmiennych.
     - Nic z Preline — system ma być samodzielny i zgodny z kodem (shadcn + Tailwind v4).
     - Rozszerzaj istniejące style i zmienne, nie twórz równoległych zestawów; w razie wątpliwości pytaj — 13.11 powstał zdublowany zestaw typografii.
     - Komponenty sekcji płaskie, zagnieżdżaj tylko małe wspólne elementy — zagnieżdżone panele blokują edycję w instancjach.
     - `HEADER` (80 px) jest absolutny celowo; jego wysokość rezerwuj w górnym paddingu pierwszej sekcji — nagłówek nosi nakładkę mega menu.
     - Jeden gradient: `bg/gradient` — decyzja z 2026-11-19.
     - Opinie zmyślone tylko w makiecie Figma, w `site/` i `app/` nigdy (oznaczenia `[OPINIA]`) — makieta ma wyglądać na wypełnioną, a strona nie może wprowadzać w błąd.
     - Nazewnictwo w Figmie: `docs/design-system/figma/figma-nazewnictwo.md`.
  6. **Pułapki.**
     - Nie twórz `CLAUDE.md`, `.claude/CLAUDE.md` ani `CLAUDE.local.md` w katalogu głównym, także przez `/init` — wyłączają czytanie tego pliku przez Claude Code.
     - `app/` używa nowej wersji Next.js; przed zmianami przeczytaj `app/AGENTS.md`.
     - `PRODUCT.md` musi zostać w katalogu głównym — czyta go impeccable.
     - Pliki `.fig` są w `/Users/marcin/Work/PS-redesign/figma/`, poza gitem.
     - Repozytoria `kurs-ai` i `kurs-ai-repository` nie należą do projektu.
  7. **Nawyki pracy** (dopisuj jedną linię, gdy agent dwa razy popełni ten sam błąd):
     - Po polsku, zwięźle, bez wypełniaczy.
     - Po korekcie użytkownika nie streszczaj, co było źle; popraw.
     - Rozdzielaj ustalenia, hipotezy i otwarte pytania. Nie wymyślaj źródeł ani wyników testów.

  Nie dodawaj historii, changelogu ani opisu drzewa katalogów.
- [ ] **Krok 2: Popraw `README.md` i `.gitignore`. Przenieś `PS Lo-Fi.fig`.**

Uruchom: `mkdir -p /Users/marcin/Work/PS-redesign/figma && mv "PS Lo-Fi.fig" "/Users/marcin/Work/PS-redesign/figma/PS Lo-Fi.fig"`

- [ ] **Krok 3: Uruchom skrypt i testy**

Uruchom: `python3 scripts/sprawdz_docs.py && python3 -m unittest scripts/test_sprawdz_docs.py && wc -lc AGENTS.md`
Oczekiwane: kod 0, `OK`, poniżej 200 linii i poniżej 32 768 bajtów.

- [ ] **Krok 4: Commit** `git add AGENTS.md README.md .gitignore && git commit -m "Dodaj AGENTS.md jako mapę projektu dla Claude i Codexa"`

- [ ] **Krok 5: Sprawdź, czy narzędzia ładują kontekst.** To robi użytkownik.
  - Claude: `cd /Users/marcin/Work/PS-redesign/ps-redesign-repository && claude`, potem `/memory`. Oczekiwane: na liście jest `AGENTS.md`.
  - Pytanie kontrolne: „Gdzie zapiszesz nowy audyt i jak go nazwiesz?” Oczekiwana odpowiedź: w `docs/audyty/`, nazwa `RRRR-MM-DD-temat.md`, z `Typ: migawka`.
  - Codex: to samo pytanie w tym katalogu (`codex`), oczekiwana ta sama odpowiedź.
  - Jeśli Claude nie widzi `AGENTS.md`: `/config` → Project instructions = `claude-md-or-agents-md`.

### Task 6: Sprzątanie po migracji (każdy krok wymaga zgody użytkownika)

**Pliki:** poza repo. Bez commitów.

- [ ] **Krok 1: Pokaż użytkownikowi listę i zapytaj o zgodę.**
  - 8 oryginałów w `~` (zgodność potwierdzona w Task 3, krok 5).
  - 3 pamięci `ps-lofi-*` w `~/.claude/projects/-Users-marcin/memory/` razem z ich liniami w `MEMORY.md`.
  - 6 pamięci w `~/.claude/projects/-Users-marcin-Work-PS-Redesign/memory/`. Ich treść jest teraz w `docs/decyzje.md` i `AGENTS.md`.
  - Nieaktualny worktree `.claude/worktrees/nifty-lumiere-ed2088`, zablokowany na `df49674`, oznaczony jako `prunable`.
  - Pusty katalog `/Users/marcin/Work/PS-redesign/.git`.
- [ ] **Krok 2: Usuń tylko pozycje zaakceptowane.** Worktree usuń przez `git worktree prune` i `rm -rf .claude/worktrees/nifty-lumiere-ed2088`.
- [ ] **Krok 3: Sprawdź wynik**

Uruchom: `ls ~/*.md 2>/dev/null; git worktree list; python3 scripts/sprawdz_docs.py; echo $?`
Oczekiwane: brak plików projektu w `~`, jeden worktree (`main`), kod 0.

- [ ] **Krok 4: Przekaż użytkownikowi instrukcję na dokumenty z aplikacji Claude.** Eksport do `docs/_do-przejrzenia/`, potem przyporządkowanie w nowej rozmowie, według tabeli w `docs/README.md`.

---

## Execution notes (2026-11-19)

The owner changed one thing at the start of execution: folders, new files and header conventions are in English ("nikt nie pracuje w j. polskim"). Document content stays in its original language. The names used in this plan map as follows:

| In this plan | As built |
|---|---|
| `strategia/`, `architektura/`, `audyty/`, `plany/`, `prompty/`, `referencje/`, `archiwum/`, `specyfikacje/`, `_do-przejrzenia/` | `strategy/`, `architecture/`, `audits/`, `plans/`, `prompts/`, `references/`, `archive/`, `specs/`, `_inbox/` |
| `design-system/ikony/`, `design-system/kolory-grup/` | `design-system/icons/`, `design-system/group-colors/` |
| `decyzje.md`, `figma-linki.md` | `decisions.md`, `figma-links.md` |
| `kolory-figma-tailwind.md`, `architektura-strony.md`, `dla-firm-tresc.md` | `colors-figma-tailwind.md`, `site-architecture.md`, `for-business-content.md` |
| audits / archive file names | `2026-11-16-audit-publishing-school.md`, `2026-11-16-social-proof-analysis.md`, `2026-11-17-audit-for-business-architecture.md`, `2026-10-25-summary.md`, `2026-11-05-design-system-plan.md`, `2026-11-05-gradient-*.md` (git date wins over PNG dates), `2026-11-16-body-colors-v4.md` |
| `scripts/sprawdz_docs.py`, marker `sprawdz-docs: pomin` | `scripts/check_docs.py`, marker `check-docs: skip` |
| `Typ: żywy/migawka/archiwum`, `Status: szkic/do przeglądu/zatwierdzony`, `Zastąpiony przez:`, `Uwagi:` | `Type: living/snapshot/archive`, `Status: draft/in review/approved`, `Superseded by:`, `Notes:` |

Other deviations: `figma-dostepnosc.md` is a snapshot (it is a dated audit), not living. The checker also skips placeholder paths (`*`, `<…>`, `YYYY`) and the forbidden file names it warns about. `AGENTS.md` and new docs are written in English.
