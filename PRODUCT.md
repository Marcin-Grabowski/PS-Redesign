# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Dorośli w wieku 25–50 lat, pracujący albo szukający pracy, którzy chcą zmienić zawód na graficzny albo zdobyć jedną konkretną umiejętność (program, narzędzie). Mają trzy obawy: że „nie dadzą rady”, że „to za drogo” i że stracą czas. Druga grupa: firmy, które szkolą zespoły (często z KFS), obsługiwane przez podstronę „Dla firm”.

## Product Purpose

Strona Publishing School, Szkoły Grafiki Komputerowej w Krakowie (od 1998). Prowadzi do zapisu: w czasie naboru przede wszystkim na kursy roczne (Grafika 3D, Web Designer UI/UX, Grafika DTP, Graphic Designer), poza nim na kursy krótkie (ponad 30 tematów). **Miarą sukcesu są zapisy.**

## Positioning

Dwa filary, których konkurencja w postaci kursów online i bootcampów nie może uczciwie skopiować:

1. **28 lat i status placówki oświatowej**: Rejestr Szkół i Placówek Oświatowych nr 277460, RIS WUP Kraków nr 2.12/00188/2021, dwujęzyczny dyplom z hologramem, status słuchacza honorowany przez ZUS, KRUS i urzędy pracy, Orły Edukacji 2019–2025.
2. **Dofinansowanie**: szkoła pomaga sfinansować naukę z urzędu pracy (bon szkoleniowy), KFS (przez pracodawcę) albo nieoprocentowanej pożyczki z możliwym częściowym umorzeniem.

Praktyczne zajęcia z praktykami są faktem wspierającym, nie rdzeniem pozycjonowania.

## Operating Context

- Zajęcia w weekendy, online albo w Krakowie (ul. Kosynierów 15B, II piętro).
- Zapis na kurs roczny: 4 kroki (formularz na stronie kierunku → 2 zdjęcia mailem → rozmowa wstępna → opłata startowa na 1. zajęciach). Kurs krótki: 3 kroki, bez zdjęć, opłata z góry.
- Sekretariat pon–pt 12:30–18:30; telefon codziennie 9:00–20:00.
- Nabór ma dwa stany (otwarty / zamknięty z listą na kolejny rok), co zmienia przekaz strony głównej.

## Capabilities and Constraints

- Wersja v1.0.0: strona demonstracyjna w `app/` (Next.js, shadcn, Tailwind) według Figmy Hi-Fi, do portfolio UX/UI i prezentacji klientowi, bez wdrożenia komercyjnego; formularze działają w trybie demonstracyjnym i nie mówią, że wiadomość została wysłana. Zakres i wyłączenia: `docs/specs/frontend-hi-fi.md`, rozdz. 1; kolejne wersje: `docs/roadmap.md`.
- Prototyp statyczny (wcześniejszy etap): `prototype/build.py` składa strony z komponentów, Tailwind CSS, interakcje w `prototype/assets/app.js`.
- Treści: `docs/strategy/copy-deck.md` (fakty z publishingschool.pl, stan na 15.09.2026).
- Język strony: polski. Zwracamy się na „Ty”.
- Informacje o dofinansowaniu są ogólne i wymagają zastrzeżenia, że nie są poradą prawną ani finansową.

## Brand Commitments

- Nazwa: Publishing School, Szkoła Grafiki Komputerowej.
- Ton: rzeczowy, ciepły, konkretny. Bez żargonu i wykrzykników. Obietnice tylko sprawdzalne.
- Główny przycisk w nagłówku: „Zapytaj o kurs”. Przewija do formularza na bieżącej stronie, a gdzie go nie ma, prowadzi do Kontaktu; na „Dla firm” ma napis „Zamów wycenę”. „Zapisz się” jest na stronach kursów.

## Evidence on Hand

- Fakty, ceny, terminy, kontakt, numery rejestrów: `docs/strategy/copy-deck.md`.
- **Status projektu: nieoficjalna propozycja redesignu dla szkoły.** Szkoła nie dostarczyła materiałów. Nie wolno zmyślać: liczby absolwentów, opinii i testimoniali, wyników zatrudnienia, zdjęć kadry i sali, prac absolwentów. Tam, gdzie ich brak, używamy oznaczonych miejsc na materiały.

## Product Principles

1. Każda strona prowadzi do zapisu; ścieżka zapisu jest zawsze widoczna i jasna.
2. Zaufanie budujemy weryfikowalnymi faktami (rejestry, staż, dyplom, status słuchacza), nie przymiotnikami.
3. Obawę „za drogo” rozbrajamy wcześnie: dofinansowanie pojawia się blisko ceny.
4. Obawę „nie dam rady” rozbrajamy konkretem: od podstaw, kroki, harmonogram.
5. Nabór roczny rządzi priorytetami; kursy krótkie przejmują pierwszy plan poza naborem.
