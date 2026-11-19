# Audyt architektury treści — Oferta dla firm

Type: snapshot

Data: 17.11.2026

Projekt: [PS Lo-Fi / Oferta dla firm](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6511-53973)

## Zakres i metoda

Odczyt aktualnych widocznych treści, kolejności i geometrii sekcji, zrzut całej strony oraz przegląd reakcji CTA i linków kotwic. Ocena ekspercka architektury pojedynczej podstrony. Nie przeprowadzono badania z użytkownikami, testu działającej strony ani pełnego testu mobilnego. Nie zmieniano makiety. Brak reakcji w Figmie oznacza lukę prototypu, nie dowód błędu przyszłego serwisu.

Założony odbiorca: osoba zamawiająca szkolenie dla zespołu, np. właściciel firmy, HR lub kierownik działu. Główne zadanie: ocenić dopasowanie oferty i wysłać użyteczne zapytanie o wycenę.

## Ocena

Oferta jest rozpoznawalna, a hero trafnie wskazuje szkolenia zamknięte i bezpłatną wycenę. Architektura wymaga jednak przejścia z opisu szkoły i kursów indywidualnych do procesu zakupu szkolenia dla zespołu. Samo skracanie odstępów nie rozwiąże luk informacyjnych.

## Obecna kolejność

| Sekcja | ID | Początek Y | Wysokość |
|---|---|---:|---:|
| Hero | 6511:53975 | 0 | 740 |
| Czego nauczymy Twój zespół | 6517:74438 | 740 | 740 |
| Pasek czterech faktów | 6511:53976 | 1480 | 208 |
| Jak uczymy | 6511:53978 | 1688 | 588 |
| Dofinansowanie | 6672:41290 | 2276 | 648 |
| Współpraca: trzy kroki | 6511:53980 | 2924 | 588 |
| Logotypy demo | 6511:53981 | 3512 | 176 |
| FAQ | 6673:96022 | 3688 | 672 |
| Kontakt / zapytanie | 6511:53983 | 4360 | 1186 |
| Stopka | 6515:63806 | 5546 | 390 |

Header i menu kotwic są pozycjonowane absolutnie. Menu kotwic znajduje się przy Y=1546 i ma 152 px wysokości — jego obszar nakłada się na pasek faktów, a kończy już w kolejnej sekcji. Docelowe zachowanie sticky wymaga sprawdzenia w prototypie.

## Ustalenia według priorytetu

### P1 — ścieżka do kontaktu nie jest podłączona w sprawdzonym prototypie

„Zamów wycenę” w hero i sekcji współpracy, „Zadzwoń”, „Zadaj pytanie”, „Pokaż numer telefonu” oraz „Wyślij zapytanie” mają na sprawdzonych warstwach tylko reakcje hover; ich rodzice nie zawierają reakcji kliknięcia. Linki kotwic mają ON_CLICK → CHANGE_TO wariantu linku, bez przewinięcia do sekcji.

Zalecenie: CTA wyceny prowadzą do jednego formularza; telefon jest widoczny i ma docelowo tel:; kotwice przewijają do odpowiadających sekcji z uwzględnieniem sticky headera. W formularzu zaprojektować potwierdzenie wysłania i stany błędów. Nie zastępować działania zmianą wyglądu.

### P1 — brakuje informacji pozwalających ocenić organizację szkolenia

Strona wielokrotnie deklaruje indywidualne dopasowanie, ale nie wyjaśnia konkretnie dostępnych form, miejsca realizacji, długości, zasad doboru poziomu, wielkości grup ani wymagań sprzętowych. Forma online/stacjonarna pojawia się dopiero w placeholderze formularza, a sekcja „Jak uczymy” odsyła do formy podanej przy kursie.

Zalecenie: rozszerzyć „Jak uczymy” o zweryfikowaną organizację szkolenia. Dla wartości zależnych od potrzeb podać, co jest ustalane w wycenie. Nie wymyślać limitów grup, terminów ani wyposażenia.

### P1 — dofinansowanie miesza odbiorców i poziomy informacji

Nagłówek obiecuje temat KFS, ale cztery karty obejmują urząd pracy, KFS, pożyczkę na kształcenie i pracodawcę. „Ustal z firmą, czy pokryje koszt” zwraca się do indywidualnego uczestnika, choć odbiorcą strony jest firma. Urząd pracy i KFS nie są też równorzędnymi kategoriami: instytucja i mechanizm finansowania to inne poziomy.

Zalecenie: skrócić sekcję do finansowania szkolenia zespołu, zakresu pomocy szkoły i następnego kroku. Pozostałe ścieżki przenieść na ogólną stronę dofinansowań. Aktualne warunki kwalifikacji potwierdzić przed publikacją; audyt nie ocenia uprawnienia firmy do finansowania.

### P1 — formularz nie zbiera wprost kluczowej potrzeby

Wymagana jest liczba osób, a opis potrzeb jest opcjonalny. Tymczasem obietnica wyceny zależy również od celu i tematu szkolenia. Sekcja ma 1186 px wysokości, sam formularz z kartą 758 px; wymaga sprawdzenia, czy duża wysokość wnosi użyteczną treść. Numer telefonu jest schowany za dodatkowym kliknięciem.

Zalecenie: firma, kontakt e-mail, temat/cel szkolenia, orientacyjna liczba osób (z możliwością „jeszcze nie wiem”); telefon i szczegóły organizacyjne opcjonalne. Podać, co stanie się po wysłaniu i kiedy szkoła odpowie, jeśli termin jest potwierdzony. Pokazać bezpośredni kontakt obok formularza. Tekst o „rekrutacji” jest pozostałością z innej ścieżki — przekazać do dopasowania do zapytania B2B i weryfikacji przez właściciela treści prywatności.

### P2 — proces współpracy pojawia się po finansowaniu

Firma poznaje sposoby finansowania przed wyjaśnieniem przebiegu zamówienia. Ostatni z „trzech kroków” kończy się potwierdzeniem organizacji, mimo że nagłówek prowadzi „do szkolenia”.

Zalecenie: proces przed finansowaniem. Trzy etapy: potrzeby zespołu → program i wycena → realizacja szkolenia i ustalone podsumowanie. Nie obiecywać dodatkowej opieki po kursie bez potwierdzenia.

### P2 — powtórzenia zastępują konkrety

Hero, wstęp zakresu, pasek faktów, współpraca i FAQ powtarzają dobór programu i terminu. „Od 1998 roku” powraca w pasku i opisie szkoły. Sam pasek nie jest dowodem społecznym: trzy z czterech elementów opisują cechy usługi.

Zalecenie: pasek zintegrować z sekcją organizacji; doświadczenie podać raz. Zachować osobną sekcję zaufania dopiero przy realnym materiale. Demo logotypów jest świadomym elementem prezentacji — nie traktować go jako rzeczywistych referencji i nie publikować jako listy klientów.

### P2 — zakresy szkoleń częściowo się nakładają

„Grafika i Adobe” obejmuje InDesign, osobna karta „Druk i DTP” dotyczy składu. Animacja w After Effects występuje w „Grafika 3D i animacja” i „Wideo”. Nie jest jasne, czy karty są tematami do omówienia, czy odnośnikami do katalogu.

Zalecenie: grupować według zadań zespołu i doprecyzować granice, np. grafika marketingowa; skład i druk; 3D; wideo i animacja; web i UX. Łączyć kategorie tylko po potwierdzeniu zakresu oferty. Jeżeli karty nie są linkami, nie nadawać im pozornych affordancji nawigacyjnych.

### P2 — sekcja nauczania ma ślady treści B2C

„Ćwiczysz”, „Uczysz się”, „Formę nauki sprawdzasz przy wybranym kursie” zmieniają odbiorcę z zamawiającego szkolenie na kursanta. „Poznaj szkołę” kieruje poza główne zadanie przed wyceną.

Zalecenie: pisać o uczestnikach i zespole, opisać sposób prowadzenia zajęć i organizację; link do szkoły zostawić jako drugorzędny. Zdjęcie tej sekcji i sekcji współpracy jest wizualnie powtórzone — drugi obraz można zastąpić czytelną prezentacją kroków.

### P2 — FAQ nie zamyka najważniejszych pytań organizacyjnych

Cztery pytania dotyczą oferty dedykowanej, programu, ceny i KFS. Brakuje odpowiedzi o miejscu/formie, zróżnicowanym poziomie zespołu i przygotowaniu do zajęć. Pod FAQ jest ogólna uwaga o decyzji urzędu, choć dotyczy tylko części pytań.

Zalecenie: podstawowe informacje o organizacji pokazać przed FAQ; w akordeonie pozostawić szczegóły i obiekcje. Uwagę o finansowaniu umieścić przy odpowiednim pytaniu. Zamkniętych odpowiedzi nie uznano za brakujące — pełnego działania wszystkich wariantów akordeonu nie testowano.

### P3 — etykiety i kontekst nawigacji

„Współpraca” jest mniej konkretna niż „Jak zamówić”; „Wycena” prowadzi do sekcji nazwanej wizualnie „Kontakt”. Header zawiera ogólne „Zapisz się”, podczas gdy celem B2B jest zapytanie. Header jest wspólnym elementem serwisu i nie musi zmieniać się lokalnie, ale nie powinien wizualnie konkurować z celem strony.

Zalecenie: lokalnie używać „Zakres”, „Organizacja”, „Jak zamówić”, „Finansowanie”, „FAQ”, „Zapytaj o wycenę”. Zachować breadcrumb „Strona główna → Dla firm”.

## Proponowana architektura

| Kolejność | Sekcja | Pytanie użytkownika | Decyzja |
|---:|---|---|---|
| 1 | Hero + dwa kanały kontaktu | Czy szkolenie jest dla mojego zespołu? | Zachować; podłączyć CTA wyceny i telefonu |
| 2 | Zakres szkoleń | Czy uczycie tego, czego potrzebujemy? | Zachować; uporządkować kategorie |
| 3 | Jak wygląda szkolenie | Jak, gdzie i na jakim poziomie pracujemy? | Przebudować „Jak uczymy”; włączyć fakty z paska |
| 4 | Jak zamówić — trzy kroki | Co muszę zrobić i co dostanę? | Przesunąć przed finansowanie |
| 5 | Finansowanie dla firmy | Czy możliwe jest wsparcie i kto pomaga? | Skrócić i dopasować do B2B |
| 6 | FAQ | Jakie szczegółowe wątpliwości pozostały? | Uzupełnić po uporządkowaniu treści |
| 7 | Zapytaj o wycenę | Jak rozpocząć rozmowę? | Formularz + jawny telefon/e-mail + dalszy krok |
| 8 | Stopka | Gdzie znajdę dane szkoły i pozostałe informacje? | Zachować |

Osobny blok referencji jest opcjonalny i wymaga autentycznych materiałów. Demo logotypów może pozostać w prezentacji, z jednoznacznym oznaczeniem. Nie ma obowiązku zastępowania go kolejną sekcją tylko po to, by utrzymać długość makiety.

## Docelowe ścieżki

1. Gotowy do rozmowy: hero → wycena lub telefon → kontakt / potwierdzenie.
2. Porównujący ofertę: zakres → organizacja → proces → wycena.
3. Zależny od finansowania: hero / kotwica → finansowanie → wycena lub szczegóły finansowania.

Każda ścieżka powinna prowadzić do tego samego kontekstowego formularza B2B, a nie do indywidualnego zapisu na kurs roczny. Proponowana lokalizacja w serwisie: Strona główna → Dla firm; adres docelowy można ustalić jako /dla-firm/ po sprawdzeniu istniejących adresów. Nie zaleca się zmiany działających URL bez inwentaryzacji i przekierowań.

## Kolejność prac

1. Podłączyć CTA i kotwice w prototypie oraz zapewnić bezpośredni telefon.
2. Potwierdzić organizację szkoleń i zakresy oferty z właścicielem biznesowym.
3. Przeredagować sekcje B2C, finansowanie i formularz.
4. Przenieść proces współpracy, zintegrować powtarzające się fakty.
5. Sprawdzić mobile oraz scenariusze: wycena bez znajomości liczby osób, wybór szkolenia dla marketingu i pytanie o finansowanie. Odrębnie przetestować potwierdzenie i błędy formularza.

## Źródła zasad

- [NN/g: IA a nawigacja](https://www.nngroup.com/articles/ia-vs-navigation/) — audyt obejmuje organizację i użyteczność treści, nie tylko menu.
- [NN/g: Contact Us Page Guidelines](https://www.nngroup.com/articles/contact-us-pages/) — dostępność bezpośrednich kanałów kontaktu, ograniczanie niepotrzebnych pól i wyjaśnienie dalszego kontaktu.

Wskazane priorytety i proponowana kolejność są oceną ekspercką dotyczącą tej makiety; nie są wynikami pomiaru konwersji.
