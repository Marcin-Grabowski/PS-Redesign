# Dla firm — edycja propozycji i ocena konwersji

Type: snapshot

Ekran: wersja strony „Oferta dla firm=” z opiniami (w Figmie leży na wierzchu, przykrywa drugą wersję; [link](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6903-39539)), desktop 1440. Stan 25.11.2026, po edycji. Wzorzec: 7 sekcji z [decisions.md](../decisions.md) i [for-business-content.md](../architecture/for-business-content.md). Metoda: tabela priorytetów `ui-ux-pro-max` (baza reguł skilla nie jest zainstalowana) i lista CRO strony z jednym celem.

## Co poprawiłem

| Sekcja | Było | Jest |
|---|---|---|
| Hero | odznaki „Nabór na kursy roczne do 30 września”, „Start: koniec wrzęsnia”; nagłówek „czego może nauczyć się zespół i co można dopasować” (opis z briefu) | odznaki „Szkolenia zamknięte dla firm”, „Online lub w Krakowie”; H1 „Szkolenia graficzne dopasowane do pracy Twojego zespołu”; nowy opis |
| Zakres | „Dedykowane kursy dla firm z możliwowśćia edytowania zakresu”; 6 kart pojedynczych kursów z „Zapytaj o termin”, godzinami i „Zobacz program” | „Czego ma się nauczyć Twój zespół?”; 6 tematów opisanych zadaniami (materiały marketingowe, teksty z AI, wideo i animacja, przygotowanie do druku, projektowanie stron, wizualizacje 3D), bez terminów i godzin, link „Wybierz ten temat” |
| Organizacja | druga lista tych samych kart kursów pod nagłówkiem „Organizacja i sposób nauki” | ukryta; jej rolę przejęła sekcja ze zdjęciem: poziom grupy, forma i termin, certyfikat, praca na zadaniach |
| Współpraca | „w czterech krokach”, nagłówek „Jak wygląda współpraca” nad listą o nauczaniu | 3 kroki: Zapytanie → Program i wycena → Realizacja; przycisk „Zamów wycenę” pod krokami |
| Finansowanie | „Szkolenie może sfinansować KFS”; karty dla osób prywatnych (urząd pracy, pożyczka na kształcenie) | „Jak można sfinansować szkolenie”: budżet firmy, KFS, inne programy, pomoc szkoły |
| FAQ | szkolenie indywidualne, program, koszt, KFS | koszt (z odpowiedzią), program, organizacja, formalności |
| Formularz | „Zapytaj o szkolenie…”, numer „+48 123 456 789”, pola Firma i Osoba kontaktowa, opis potrzeb opcjonalny, „Wyślij zapytanie”, zgoda „w celu przeprowadzenia rekrutacji” | „Zamów wycenę szkolenia dla zespołu”, „Zadzwoń: +48 504 068 626” jako przycisk drugorzędny; pola: temat, e-mail, telefon (opc.), liczba osób (opc.), potrzeby zespołu; „Zamów wycenę”; zgoda na przygotowanie oferty |
| Pasek faktów pod hero | „22 kursy · 4 roczne i 18 krótkich”, „szkoła w rejestrze MEN” | ukryty: nie ma go w 7 sekcjach, liczba kursów się nie zgadza (mapa strony: 4 roczne i 30 krótkich), rejestr MEN bez źródła |

Nic nie zostało usunięte. Ukryte warstwy: pasek faktów, druga lista kart, czwarty krok, pole „Osoba kontaktowa”.

## Ocena konwersji

Działa:
- Jeden cel i jedno główne wezwanie „Zamów wycenę” w hero, po krokach współpracy i w formularzu; telefon jest drugorzędny.
- Obiekcje (organizacja, finansowanie, koszt) są przed formularzem.
- Formularz ma 5 pól, z czego 2 opcjonalne; etykiety nad polami; „Wycena jest bezpłatna i niezobowiązująca” przy pierwszym przycisku.

Do zrobienia, od najważniejszego:

| # | Problem | Wpływ | Propozycja |
|---|---|---|---|
| 1 | Nagłówek strony ma „Zapisz się” — wezwanie dla kursanta, konkuruje z „Zamów wycenę” | wysoki | Wariant `Header / Desktop` z „Zamów wycenę” na stronie Dla firm (zmiana komponentu, wymaga zgody) |
| 2 | Brak dowodu zaufania po ukryciu paska faktów | wysoki | Jedna linia potwierdzonych faktów (np. „Uczymy grafiki od 1998 roku”) w hero lub organizacji — po podaniu źródła przez szkołę |
| 3 | „Temat szkolenia” to pole tekstowe | średni | Lista wyboru z 6 tematami z sekcji Zakres + „Inny”; „Wybierz ten temat” w prototypie przewija do formularza z wybranym tematem |
| 4 | Zgoda pod przyciskiem „Zamów wycenę” | średni | Zgoda nad przyciskiem (ten sam błąd co E2 w audycie mobile; zmiana w `Section / Contact`) |
| 5 | Trzy pytania FAQ bez odpowiedzi (zwinięte) | niski | Odpowiedzi z [for-business-content.md](../architecture/for-business-content.md) po potwierdzeniu przez szkołę |
| 6 | Zdjęcie w sekcji Organizacja (osoba przy biurku) jest też na Home, liście kursów i kursie | niski | Zdjęcie zespołu na szkoleniu |
| 7 | Stopka: „Formularz zapisu” i „RODO” — w mapie strony ich nie ma | niski | Poprawić w `Section / Footer` (dotyczy wszystkich stron) |
| 8 | Brak wersji mobile | — | Zadanie F9 w planie, z tych samych 7 sekcji |

### Wykonane po ocenie (25.11)

- Pkt 1: w `Header / Desktop` na tej stronie przycisk „Zapisz się” → „Zamów wycenę” (nadpisanie tylko w tej instancji, komponent bez zmian). Kliknięcie w prototypie przewija do formularza wyceny.
- Prototyp: „Zamów wycenę” w hero i pod krokami oraz 6 linków „Wybierz ten temat” przewijają do formularza; puste akcje odziedziczone z komponentu (kliknięcie i „po czasie” bez celu) usunięte. „Zadzwoń” w hero i w formularzu otwiera `tel:+48504068626`.
- Sekcja 3 przerobiona na „Co dopasujemy do Twojego zespołu” (zakres i łączenie tematów, poziom, forma, termin i liczba godzin, praktyczne zadania), zamiast dodawania osobnej sekcji o dopasowaniu.
- Zakres (decyzja właściciela, wersja 1): karty bez etykiet kategorii i bez „Wybierz ten temat”; pod kartami link „Zobacz pełną listę kursów” → ekran „Lista kursów krótkich”. Pkt 3 (lista wyboru tematu) nieaktualny — pole tematu zostaje tekstowe.
- Znalezione, bez zmian: baner „Szkolisz zespół?” na liście kursów prowadzi do drugiej wersji strony Dla firm (tej bez opinii, leżącej pod spodem), nie do tej propozycji. Do poprawy po decyzji D7.
- Nadal otwarte: pkt 2 (dowód zaufania — potrzebne źródło), pkt 3 (pole „Temat szkolenia” jako lista wyboru; link nie ustawia tematu w polu), pkt 4 (zgoda nad przyciskiem — zmiana komponentu), pkt 5–8.

## Otwarte

- Która wersja „Dla firm” zostaje (D7). Ta jest teraz zgodna z 7 sekcjami; druga (bez opinii) leży pod nią w tym samym miejscu.
