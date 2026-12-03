# Backlog

Type: living
Status: in review

Przyszłe funkcje, poprawki i zadania odłożone poza bieżący plan. Kierunek wersji: [roadmap.md](roadmap.md). Zadania etapów v1.0.0 są w [planie front-endu](plans/2026-12-03-frontend-hi-fi.md), nie tutaj. Nowa pozycja = nowy wiersz; zrobioną oznacz `done (wersja)` zamiast usuwać.

| # | Pozycja | Skąd | Wersja (propozycja) | Stan |
|---|---|---|---|---|
| B1 | Rzeczywista wysyłka wiadomości z formularzy przez webhook n8n (Server Action lub Route Handler → n8n → e-mail); sekrety w zmiennych środowiskowych | D9, decyzja z 3.12 | v1.1.0 | open |
| B2 | n8n: powiadomienia, kategoryzacja zapytań, potwierdzenia dla wysyłającego, obsługa błędów integracji i ponowień | decyzja z 3.12 | v1.1.0 | open |
| B3 | Komunikator AI z bazą wiedzy (wymagania w [roadmapie](roadmap.md#v120--komunikator-ai)); wybór modelu, dostawcy i infrastruktury | decyzja z 3.12 | v1.2.0 | open |
| B4 | Przekierowania 301 (30 starych adresów `/kurs-…/` z [mapy strony](architecture/site-map.md), §4) i kod 410 dla 3 usuniętych stron (`proxy.ts`) | D4 | przy migracji domeny | open |
| B5 | Migracja domeny publishingschool.pl, hosting produkcyjny, WordPress; obsługa `https://publishingschool.pl/blog/` po przeniesieniu domeny | D4, decyzja z 3.12 | poza roadmapą | open |
| B6 | Produkcyjny CMS dla treści (kursy, terminy, kadra, galeria) | decyzja z 3.12 | poza roadmapą | open |
| B7 | Blog w nowej stronie (ramki desktop w Figmie: `5963:25309`, `5385:23302`; brak mobile) | decyzja z 3.12 („bez bloga”) | do ustalenia | open |
| B8 | Prawdziwe materiały w miejsce placeholderów N2: zdjęcia prac i kadry, nauczyciele, terminy kursów krótkich, opinie; zatwierdzone teksty prawne. Warunek wydania produkcyjnego | N2, N3 | przed wydaniem produkcyjnym | open |
| B9 | Porządki w Figmie z [specu](specs/frontend-hi-fi.md), rozdz. 9 (cienie przycisków, Rating, legacy Input, duplikaty, `text-4xl`, siatka mobile, zdalne zmienne) | spec, rozdz. 9 | po akceptacji właściciela | open |
| B10 | ESLint 9 → 10: npm oznacza `eslint@9.39.5` jako niewspierany; aktualizacja, gdy `eslint-config-next` ją obsłuży | `npm ci` 3.12 | v1.0.1 | open |
| B11 | npm 11 nie uruchamia niezatwierdzonych skryptów instalacyjnych (`fsevents`, `unrs-resolver`); dziś bez skutków (lint, testy i build działają). Ocenić `npm install-scripts approve` | `npm install` 3.12 | v1.0.1 | open |
| B12 | Push gałęzi `main` (17 commitów) i `frontend-development` na GitHub | README, dawne D2 | na polecenie właściciela | open |
