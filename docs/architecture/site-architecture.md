# Architektura strony — Publishing School + ekran „Dla firm”

Type: living
Status: in review

Źródło: plik PS-Lo-Fi, strona *Deskotop*. Ekran 6903:39539 „Oferta dla firm=”, header 6788:31600, stopka, 11 ekranów hi-fi.
Nic w Figmie nie zmieniono.

---

## 1. Mapa strony (stan z ekranów + menu)

```
Strona główna (/)
├── Kursy (/kursy)                                  header: Kursy ▾
│   ├── Grafika 3D (/kursy/grafika-3d)              ekran: Wzór kursu rocznego
│   ├── Web Designer UI/UX (/kursy/web-designer-ui-ux)
│   ├── Grafika DTP (/kursy/grafika-dtp)
│   ├── Graphic Designer (/kursy/graphic-designer)
│   └── Kursy krótkie (/kursy-krotkie)              ekran: Lista kursów krótkich
│       └── {kurs} (/kursy-krotkie/{slug})          ekran: Kurs krótki <wzór>
├── Zapisy (/zapisy)                                header: Zapisy ▾
│   ├── Jak się zapisać (/zapisy/jak-sie-zapisac)   ekran: Jak się zapisać
│   ├── Formularz zapisu (/zapisy/formularz)        brak ekranu
│   └── Dofinansowania (/zapisy/dofinansowania)     ekran: Dofinansowanie
├── Dla firm (/dla-firm)                            ekran: Oferta dla firm (3 wersje)
├── O szkole (/o-szkole)                            header: „O nas” ▾
│   ├── Kadra (/o-szkole/kadra)                     ekran: Kadra
│   ├── Prace absolwentów (/o-szkole/galeria)       ekran: Galeria
│   └── Opinie (/o-szkole/opinie)                   brak ekranu
├── Blog (/blog)                                    ekran: Blog <lista>
│   └── {wpis} (/blog/{slug})                       ekran: Artykuł na bloga
├── Kontakt (/kontakt)                              ekran: Kontakt
└── Prawne: /polityka-prywatnosci, /rodo, /procedura-reklamacyjna
```

Głębokość: maks. 3 poziomy (Home → Kursy krótkie → kurs). Każda ważna strona jest w ≤ 2 kliknięciach. Struktura jest dobra, nie trzeba jej przebudowywać.

## 2. Nawigacja — niespójności

| # | Problem | Gdzie | Propozycja |
|---|---|---|---|
| 1 | „O nas” w headerze, „O szkole” w stopce i w breadcrumbach | header vs stopka | Jedna nazwa: **O szkole** (pasuje do URL i treści) |
| 2 | „Dla firm” i „Kontakt” w stopce są w kolumnie **Zapisy** | stopka | Kolumna Zapisy: Jak się zapisać, Formularz, Dofinansowania. „Dla firm” i „Kontakt” do kolumny O szkole albo osobnej „Kontakt” |
| 3 | „Dofinansowania” (stopka, menu) vs „Dofinansowanie” (ekran) | nazwy | Jedna forma: **Dofinansowanie** |
| 4 | Brak ekranów: Formularz zapisu, Opinie, Kursy (przegląd /kursy) | menu prowadzi donikąd | Zaprojektować albo usunąć z menu. „Kursy” jako przycisk może otwierać tylko mega menu, wtedy /kursy nie jest potrzebne |
| 5 | Header 6 pozycji + CTA | — | OK (limit 4–7) |

## 3. Ekran „Dla firm” — co jest nie tak

Kolejność dziś:
Hero → Zakres (6 kart) → Statystyki (ciemne) → Jak uczymy → „Dla kogo / 3 kroki” → „O szkole / Finansownia” → Dofinansowania (ciemne) → FAQ → Logotypy → Formularz → Stopka.

| # | Problem | Waga |
|---|---|---|
| 1 | Sekcja `career-paths` „O szkole / **Finansownia**” z 4× „miejsce / interfejsy i prototypy” — pozostałość z kursu Web Designer, tekst o „zadaniach web designera” nie dotyczy firm | wysoka — usunąć |
| 2 | Sekcja „3 kroki”: eyebrow „Dla kogo”, podtytuł „Nie musisz umieć nic z grafiki 3D”, tytuły kart „Zaczynasz od zera / Chcesz tworzyć wizualizacje 3D / Myślisz o pracy grafika 3D” — z kursu 3D. Treść kart (1. Opisz cel… 2. Ustal… 3. Potwierdź…) jest dobra | wysoka — poprawić teksty |
| 3 | Logotypy klientów są na samym dole, za FAQ. Dla oferty B2B to główny dowód zaufania | średnia — przenieść pod hero |
| 4 | Dofinansowanie: tytuł o KFS, ale karty „Urząd pracy” i „Pożyczka na kształcenie” dotyczą osób prywatnych | średnia — zostawić KFS + Pracodawca, reszta link do /zapisy/dofinansowanie |
| 5 | Dwie ciemne sekcje (Statystyki, Dofinansowanie) + statystyki tuż po zakresie rozbijają rytm | niska |
| 6 | Trzy wersje ekranu: 6511:53973, 6903:39539, 6903:40501, nazwa z „=” na końcu | porządek — zostawić jedną, nazwa „Dla firm” |
| 7 | Hero „Zamów wycenę” powinien przewijać do formularza (#zapytanie); „Zadzwoń” = tel: | prototyp |
| 8 | Formularz: „Pokaż numer telefonu” nad formularzem konkuruje z „Wyślij zapytanie” | niska — zamienić na link tekstowy |

### Proponowana kolejność

```
Dla firm (/dla-firm)
1. Hero — CTA „Zamów wycenę” → #zapytanie, „Zadzwoń”
2. Logotypy klientów (Social proof)          ← przeniesione
3. Zakres szkoleń (6 kart)
4. Jak wygląda współpraca — 3 kroki          ← poprawione teksty
5. Jak uczymy + statystyki (1998, program, termin, certyfikat)
6. Dofinansowanie — KFS i pracodawca         ← link do /zapisy/dofinansowanie
7. FAQ
8. Formularz zapytania (#zapytanie)
9. Stopka
```
Usunięte: `career-paths` „Finansownia”.

## 4. Linkowanie wewnętrzne

| Strona | Powinna linkować do |
|---|---|
| Dla firm | Kursy (zakres → karta kursu), Dofinansowanie, Kontakt |
| Dofinansowanie | Dla firm (KFS), Jak się zapisać |
| Kurs roczny / krótki | Dofinansowanie, Formularz zapisu, Dla firm („szkolenie dla zespołu”) |
| Home | Dla firm (Business banner — już jest) |
| Blog wpis | 1–2 kursy powiązane tematem |

Karty „Zakres szkoleń” na Dla firm nie są dziś linkami — każda może prowadzić do odpowiadającego kursu (Grafika 3D, Web Designer, DTP…).

---

## 5. Nowa kolejność i treści — wersja pod konwersję

Cel strony: **wysłane zapytanie o wycenę** (formularz), cel poboczny: telefon.
Zasady: jedno główne CTA powtarzane co 2–3 sekcje, dowody zaufania wysoko, obiekcje (cena, KFS, forma) przed formularzem, krótszy formularz.
`[do uzupełnienia]` = dane, które musi podać szkoła — nie wpisuję wymyślonych liczb ani opinii.

| # | Sekcja | Tło | Zmiana względem dziś |
|---|---|---|---|
| 1 | Hero | biały | nowy nagłówek, 3 korzyści, CTA do formularza |
| 2 | Pasek zaufania: logotypy + fakty | biały | logotypy z dołu + statystyki z ciemnej sekcji, scalone |
| 3 | Zakres szkoleń | szary (alternate) | karty linkują do kursów, CTA „Nie widzisz tematu?” |
| 4 | Jak wygląda współpraca — 3 kroki | biały | poprawione teksty (nie z kursu 3D), CTA |
| 5 | Jak uczymy | biały | bez zmian w układzie, link do Kadry |
| 6 | Opinia klienta firmowego | szary | **nowa**, tylko jeśli jest prawdziwa opinia |
| 7 | Dofinansowanie KFS | gradient | tylko KFS i pracodawca, CTA „oferta do wniosku” |
| 8 | FAQ | biały | pytania ułożone wg obiekcji |
| 9 | Formularz wyceny + dane kontaktowe | szary | krótszy, kontakt obok formularza |
| 10 | Stopka | biały | — |

Usunięte: `career-paths` „Finansownia”, ciemna sekcja statystyk (treść w pasku zaufania), przycisk „Pokaż numer telefonu”.
Efekt: jedna ciemna sekcja zamiast dwóch, formularz o ~1 ekran wyżej.

### 1. Hero
- Eyebrow: **Szkolenia zamknięte dla firm**
- H1: **Szkolenia z grafiki i projektowania dla Twojego zespołu**
- Lead: Program dopasujemy do zadań zespołu: Adobe, Figma, grafika 3D, DTP i wideo. Szkolenie online lub stacjonarnie w Krakowie, w terminie ustalonym z Tobą.
- Korzyści (3 × ikona check):
  - Program pod zadania Twojego zespołu
  - Możliwe finansowanie z KFS
  - Certyfikat ukończenia dla każdego uczestnika
- CTA główne: **Zamów bezpłatną wycenę** → #zapytanie
- CTA drugie (link/secondary): **Zadzwoń: [numer]** → tel:
- Pod przyciskami: Wycena jest bezpłatna i niezobowiązująca. Odpowiadamy w ciągu [1 dnia roboczego].
- Header na tej stronie: przycisk „Zapisz się” → **„Zamów wycenę”** (wariant headera; „Zapisz się” dotyczy kursantów, nie firm).

### 2. Pasek zaufania
- Etykieta: **Szkoliliśmy zespoły m.in. z:** + 5–6 logotypów `[do uzupełnienia — tylko za zgodą firm]`
- Pod logotypami 4 fakty w jednym rzędzie (bez ciemnego tła):
  Od 1998 roku · Program pod zespół · Termin do ustalenia · Certyfikat ukończenia
- Brak zgód na logotypy → zostają same 4 fakty.

### 3. Zakres szkoleń
- Eyebrow: Zakres szkoleń
- H2: **Czego nauczymy Twój zespół**
- Lead: Wybierz temat albo połącz kilka. Zakres i poziom ustalimy pod umiejętności zespołu.
- 6 kart (teksty jak dziś) + link w każdej: **Zobacz program →** do kursu:
  Grafika i Adobe → Graphic Designer · Grafika 3D i animacja → Grafika 3D · Web i UX → Web Designer UI/UX · Social media i marketing → kursy krótkie · Druk i DTP → Grafika DTP · Wideo → kursy krótkie
- Pod siatką: **Nie widzisz swojego tematu? Opisz potrzeby — przygotujemy program.** → #zapytanie

### 4. Jak wygląda współpraca
- Eyebrow: **Współpraca**
- H2: **Od zapytania do szkolenia w 3 krokach**
- Lead: Formalności bierzemy na siebie.
- 1 **Wysyłasz zapytanie** — cel szkolenia, poziom zespołu i liczba osób. Zajmie to ok. 2 minuty.
- 2 **Dostajesz program i wycenę** — sekretariat ustala z Tobą zakres, termin i formę.
- 3 **Zespół się szkoli** — po zajęciach każdy uczestnik dostaje certyfikat.
- CTA: **Wyślij zapytanie** → #zapytanie

### 5. Jak uczymy
- Eyebrow: Jak uczymy
- H2: **Uczymy praktycznie, na konkretnych projektach**
- Lead i 3 punkty jak dziś; trzeci punkt zmienić na: **Zajęcia prowadzą praktycy z branży** (zamiast „Formę nauki sprawdzasz przy wybranym kursie” — to z kursu).
- Link: **Poznaj kadrę →** /o-szkole/kadra

### 6. Opinia klienta (nowa, warunkowa)
- Cytat 2–3 zdania, imię, stanowisko, firma, logo `[do uzupełnienia]`
- Brak prawdziwej opinii → sekcję pomijamy, nie wstawiamy przykładowej.

### 7. Dofinansowanie (gradient)
- Eyebrow: Dofinansowanie
- H2: **Szkolenie może sfinansować KFS**
- Lead: Krajowy Fundusz Szkoleniowy może pokryć część lub całość kosztów szkolenia pracowników. Przygotujemy ofertę do wniosku.
- 2 karty:
  - **Krajowy Fundusz Szkoleniowy** — Sprawdź nabór w urzędzie pracy właściwym dla firmy. Ofertę do wniosku przygotujemy na zapytanie.
  - **Budżet pracodawcy** — Firma może pokryć całość kosztu albo część, a resztę uczestnicy.
- CTA (biały): **Zapytaj o ofertę do wniosku KFS** → #zapytanie
- Link: Inne formy dofinansowania → /zapisy/dofinansowanie

### 8. FAQ (kolejność wg obiekcji)
- H2: **Pytania o szkolenia dla firm**
1. **Ile kosztuje szkolenie dla firmy?** — Cena zależy od liczby osób, liczby godzin i formy zajęć. Wycenę dostaniesz po wysłaniu zapytania, jest bezpłatna.
2. **Czy szkolenie może być finansowane z KFS?** — Tak, jeśli firma otrzyma dofinansowanie w naborze urzędu pracy. Przygotujemy ofertę do wniosku.
3. **Online czy stacjonarnie?** — Obie formy. Zajęcia stacjonarne w Krakowie `[lub u klienta — do potwierdzenia]`.
4. **Ile osób może wziąć udział?** `[min./maks. — do uzupełnienia]`
5. **Czy program musi być taki sam jak w katalogu?** — Nie. Program układamy pod zadania zespołu.
6. **Czy uczestnicy dostaną certyfikat?** — Tak, dokument ukończenia szkolenia.

### 9. Formularz wyceny (#zapytanie)
- Eyebrow: Wycena
- H2: **Zamów bezpłatną wycenę szkolenia**
- Lead: Napisz, czego ma się nauczyć zespół. Odpowiemy z propozycją programu i ceną.
- Układ 2 kolumny: formularz (szeroki) + panel kontaktu obok:
  telefon `[numer]` · sekretariat@publishingschool.pl · Sekretariat czynny pon–pt, 12:30–18:30
- Pola (7 → 6, w tym 2 wybory zamiast pisania):
  1. Firma
  2. Imię i nazwisko
  3. E-mail służbowy
  4. Telefon (opcjonalnie)
  5. **Tematy** — chipy wielokrotnego wyboru: Adobe · 3D · Web i UX · Social media · DTP · Wideo · Inny
  6. **Liczba osób** — select: 1–3 · 4–8 · 9–15 · 16+
  7. Dodatkowe informacje (opcjonalnie) — placeholder: termin, forma online / stacjonarnie
- Przycisk: **Wyślij zapytanie o wycenę**
- Pod przyciskiem: Odpowiemy w ciągu [1 dnia roboczego]. + krótka klauzula RODO z linkiem do polityki. Czy checkbox zgody jest konieczny przy odpowiedzi na zapytanie — do potwierdzenia z osobą od RODO (bez checkboxa jest mniej tarcia).
- Stan po wysłaniu: „Dziękujemy. Odezwiemy się do [dnia roboczego]” + link do Zakresu.

### Do pomiaru po wdrożeniu
- Konwersja: wysłane formularze / wejścia na /dla-firm
- Kliknięcia: CTA hero, CTA KFS, „Zadzwoń”, linki „Zobacz program”
- Porzucenia formularza na poszczególnych polach
