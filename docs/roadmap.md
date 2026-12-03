# Roadmap

Type: living
Status: in review

Orientacyjny kierunek rozwoju strony Publishing School w `app/`. Konkretne wersje zatwierdza właściciel ([decyzja z 3.12](decisions.md)). Zadania bez przypisanej wersji i szczegóły: [backlog.md](backlog.md). Zmiany w wydanych wersjach: [CHANGELOG.md](../CHANGELOG.md).

## Wersje

| Wersja | Zakres | Stan |
|---|---|---|
| v1.0.0 | Kompletna implementacja Figmy Hi-Fi jako strona demonstracyjna (portfolio UX/UI, prezentacja klientowi) | w realizacji: [plan](plans/2026-12-03-frontend-hi-fi.md), etapy 0–11 |
| v1.0.1 | Poprawki UX, UI i błędów technicznych po odbiorze v1.0.0 | — |
| v1.1.0 | Integracja formularzy z n8n i automatyzacja e-maili | — |
| v1.2.0 | Komunikator AI i baza wiedzy | — |
| v1.3.0 | Dalsze automatyzacje i optymalizacja | — |

Numeracja według Semantic Versioning: `v1.0.x` to poprawki błędów, `v1.x.0` nowe funkcje, `v2.0.0` zmiany niekompatybilne. Wersja do końcowego odbioru v1.0.0 ma tag `v1.0.0-rc.1`; tag `v1.0.0` powstaje dopiero po odbiorze.

## v1.0.0 — strona demonstracyjna

Zakres i kryteria: [spec front-endu](specs/frontend-hi-fi.md), rozdz. 1. W skrócie: design system w kodzie (tokeny Primitive i Semantic, komponenty), wszystkie zaakceptowane podstrony, responsywność 390–1440 px, nawigacja i interakcje z prototypu Figmy, filtrowanie kursów, galeria z lightboxem, formularze w trybie demonstracyjnym, lokalne typowane dane, podstawowe SEO, WCAG 2.2 AA, testy jednostkowe, funkcjonalne i wizualne. Uruchamiana lokalnie; publikacja demonstracyjna na Vercelu tylko po osobnej akceptacji.

Bez: hostingu produkcyjnego, migracji domeny i WordPressa, CMS, bazy danych, wysyłki e-maili, n8n, komunikatora AI, przekierowań produkcyjnych.

## v1.1.0 — formularze i n8n

Przepływ: formularz (UI) → Server Action albo Route Handler → webhook n8n → workflow e-mail.

- Obsługa zgłoszeń kontaktowych, wysyłka e-maili, powiadomienia, kategoryzacja zapytań, potwierdzenia dla wysyłającego, obsługa błędów integracji.
- Przygotowanie w v1.0.0: UI formularza nie zna transportu. Logika wysyłki dostaje funkcję `sender` (etap 5 planu), więc w v1.1.0 dochodzi sender n8n bez zmian w UI. Wersja demonstracyjna działa bez n8n i nie mówi, że wiadomość została wysłana.
- Sekrety (adres webhooka, klucze) tylko w zmiennych środowiskowych, nigdy w repozytorium.

## v1.2.0 — komunikator AI

Możliwa architektura: interfejs czatu → API Next.js → workflow AI w n8n → model językowy i baza wiedzy. Model, dostawca API i infrastruktura n8n nie są wybrane.

- Zakres: informacje o szkole, kursach, rekrutacji, cenach i dofinansowaniu, pomoc w wyborze kierunku, przekazanie rozmowy pracownikowi szkoły.
- Wymagania: tylko zatwierdzone źródła wiedzy, ograniczanie nieprawdziwych odpowiedzi, obsługa błędów, limity zapytań, ochrona przed nadużyciami, prywatność danych, klucze API po stronie serwera, dostępny komponent czatu.

## v1.3.0 — automatyzacje i optymalizacja

Zakres do ustalenia po v1.2.0; kandydaci w [backlogu](backlog.md).
