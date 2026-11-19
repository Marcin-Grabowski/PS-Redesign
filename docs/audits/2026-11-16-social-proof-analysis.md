# Analiza potrzeby sekcji Social proof z ikonami

Type: snapshot

Projekt: PS Lo-Fi  
Zakres: 11 głównych makiet na stronie Deskotop.  
Status: analiza bez zmian w Figmie.  
Metoda: ux-designer + cro; odczyt treści, porównanie z hero i przegląd wizualny wybranych sekcji.

## Wniosek

**Sekcja z czterema kartami i ikonami nie jest potrzebna jako obowiązkowy element każdej strony.** Większość jej treści to parametry oferty albo deklaracje szkoły, a nie dowód społeczny. Dla przyjętego minimalistycznego kierunku rekomenduję usunięcie samodzielnego, dużego pasa z ikonami na stronach kursów i katalogu oraz przeniesienie potrzebnych danych bliżej właściwej decyzji.

Nie usuwamy informacji razem z kontenerem. Czas, cena, poziom i dokument ukończenia powinny pozostać dostępne przy kursie. Zmiana ma uprościć prezentację i zlikwidować powtórzenia.

Nie stwierdzam, że usunięcie pasa automatycznie poprawi konwersję. To rekomendacja ekspercka do sprawdzenia na zadaniach użytkowników; brak danych analitycznych i testów porównawczych.

## 1. Co rzeczywiście znajduje się w makietach

Sześć instancji sekcji ikonowej korzysta z komponentu 6101:46806. Każda ma cztery pozycje i 210 px wysokości na desktopie.

| Strona | Obecne informacje | Ocena |
|---|---|---|
| [Home](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6511-50400) | Od 1998 roku; kursy krótkie; certyfikat; Kraków i online | Mieszanka sygnału doświadczenia i opisu oferty |
| [Katalog kursów](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6511-50437) | Od 1998 roku; wiele tematów; zajęcia na żywo; certyfikat | Ogólne deklaracje; certyfikat powtarza hero |
| [Kurs krótki](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6511-50446) | 16 godzin; 3 dni; 870 zł; certyfikat | Użyteczne parametry kursu, nie social proof |
| [Dla firm](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6511-53976) | Od 1998 roku; wiele tematów; KFS; certyfikat | Deklaracje i organizacja szkolenia |
| [Kurs roczny](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6655-56175) | 200 godzin; od podstaw; na żywo; dyplom PL/EN | Prawie w całości powtórzenie hero |
| [O szkole](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=5256-30566) | Od 1998 roku; praktyczne zajęcia; Kraków i online; RSPO | Fakty o instytucji; część już w hero |

Pomiar 210 px dotyczy obecnych makiet desktop. Zachowania na mobile nie zmierzono.

Osobno występuje pięć pasków z logotypami oprogramowania, po 176 px wysokości: katalog, Jak się zapisać, Dofinansowanie, Kadra i Galeria. Przykład: 6747:29626. Brak tekstu w odczycie nie oznaczał pustej sekcji: przegląd wizualny pokazał logotypy, w tym kilkukrotnie powtórzoną Figmę.

Na stronie Dla firm jest dodatkowo pas „Nasi klienci” z sześcioma etykietami „Logo” — 6511:53981. To placeholdery wymagające zastąpienia zweryfikowanymi materiałami lub ukrycia przed publikacją.

## 2. Rozdzielenie trzech funkcji

| Funkcja | Przykład | Gdzie umieścić |
|---|---|---|
| Parametry oferty | Godziny, forma zajęć, poziom, cena | Hero i karta konkretnego kursu |
| Wiarygodność instytucji | Historia działalności, właściwy wpis do rejestru, zasady organizacji | Krótka informacja o szkole lub sekcja dokumentów |
| Social proof | Opinie uczestników, studium konkretnego projektu, potwierdzona realizacja dla firmy | Przy obietnicy efektu albo przed decyzją o zgłoszeniu |

Sam symbol certyfikatu, zegara lub komputera nie dowodzi jakości nauki. Podobnie logotyp Figmy lub Adobe pokazuje narzędzie, nie rekomendację szkoły przez producenta ani efekt osiągnięty przez kursanta.

Odróżnienie to odpowiada rozumieniu social proof jako wpływu doświadczeń i zachowań innych osób. [NN/g: Social Proof in the User Experience](https://www.nngroup.com/articles/social-proof-ux/)

## 3. Rekomendacja dla każdej strony

| Strona | Decyzja dotycząca obecnej sekcji | Co zrobić z treścią |
|---|---|---|
| Home | Zastąpić dużą sekcję krótkim komunikatem wiarygodności | Zostawić 1–2 najważniejsze, potwierdzone fakty. Parametry typów kursów pozostawić przy ofertach |
| Katalog kursów krótkich | Usunąć samodzielny pas ikonowy | Formę, czas i dokument przenieść lub zachować na kartach; ogólne „wiele tematów” pominąć |
| Kurs krótki | Zachować dane, usunąć oddzielny kontener Social proof | Zwięzły wiersz przy hero: wymiar zajęć, forma, poziom, cena lub status terminu |
| Kurs roczny | Usunąć powtórzoną sekcję | Pozostawić jeden zestaw kluczowych parametrów przy hero; dokument ukończenia opisać raz |
| Dla firm | Usunąć obecną ogólną wersję | KFS do sekcji finansowania, zakres do oferty, certyfikat do organizacji szkolenia; dowody współpracy oddzielnie |
| O szkole | Uprościć do faktów o instytucji | Historia i zweryfikowany wpis z odnośnikiem do dokumentów; bez czterech dekoracyjnych kart |

Dla kursu krótkiego przed przeniesieniem ceny trzeba rozwiązać wcześniej wykrytą sprzeczność między 870 zł w parametrach a wstawionym cennikiem rocznym 8 129 zł. Ta analiza nie potwierdza aktualności żadnej ceny.

Nie powtarzać tych samych danych w hero, osobnym pasie, kolejnej sekcji i CTA. Powtórzenie przy końcowej decyzji może mieć sens, ale powinno odpowiadać na realną wątpliwość, a nie wynikać z szablonu.

## 4. Czy ikony są potrzebne

W obecnych czterech pozycjach ikony zazwyczaj powtarzają etykietę. Pełnią funkcję pomocniczą lub dekoracyjną, nie są niezbędne do zrozumienia.

Rekomendowany domyślny wariant: **tekst bez ikon**.

Opcjonalnie można pozostawić niewielkie, jednolite ikony przy praktycznych metadanych, np. czasie i formie zajęć, jeżeli poprawiają skanowanie. Nie trzeba dodawać ikony do każdego faktu ani zamykać każdej pozycji w osobnej karcie.

Obecna rakieta przy „Od podstaw” nie ma jednoznacznego związku z poziomem początkującym. W tym miejscu prosty opis jest czytelniejszy od dodatkowego symbolu.

Jeżeli ikony zostają:
- zawsze towarzyszy im tekst;
- jedna wielkość z istniejącego systemu, np. 24 px, bez powiększania dekoracji;
- bez dodatkowych kolorowych pól, jeśli nie przekazują znaczenia;
- ikony powtarzające etykietę traktować we wdrożeniu jako dekoracyjne;
- ikona konieczna do zrozumienia informacji musi mieć odpowiedni kontrast; dekoracja nie może być jedynym nośnikiem znaczenia.

Ikona wymaga zrozumiałej interpretacji, a etykieta pomaga wyjaśnić jej znaczenie. [NN/g: Icon Usability](https://www.nngroup.com/articles/icon-usability/)

## 5. Co z paskami oprogramowania

- Na Jak się zapisać, Dofinansowaniu, Kadrze i Galerii rekomenduję usunąć paski narzędzi ze ścieżki treści.
- Na katalogu lepiej pokazać narzędzie przy odpowiednim kursie; globalny pasek nie wyjaśnia, którego programu dotyczy oferta.
- Jeśli potrzebna jest prezentacja programów, umieścić ją w programie wybranego kierunku i usunąć powtarzające się logotypy.
- Nie nazywać takiego bloku Social proof ani Nasi klienci. To informacja o narzędziach nauki.

## 6. Co może budować zaufanie skuteczniej

Zamiast automatycznego pasa czterech ikon:
- rzeczywista opinia z kontekstem kursu i źródłem;
- przykład pracy z informacją, czego uczestnik nauczył się podczas jej wykonania;
- potwierdzona realizacja dla firmy z zakresem szkolenia;
- jasne informacje o prowadzącym, organizacji i dalszych krokach po zgłoszeniu.

Nie dopisywać liczby absolwentów, skuteczności zatrudnienia ani oceny bez źródła. Dotychczasowe „49.5 (156 opinii)” wymaga wyjaśnienia przed wykorzystaniem jako dowód.

Fikcyjne nazwiska i stockowe portrety kadry są uzgodnionymi danymi demonstracyjnymi. Nie należy przedstawiać ich jako autentycznych referencji. Prace przypisane do szkolenia i cytaty również wymagają potwierdzenia źródła.

Dla strony kursu materiał dowodowy powinien dotyczyć tego kursu lub mieć jasno opisany inny kontekst. Opinie z Web Design nie powinny sugerować, że pochodzą od uczestników Blendera.

## 7. Docelowy prosty układ

Home:
Hero → wybór kursu → zwięzły argument wiarygodności / szkoła → rzeczywiste prace lub opinie → CTA.

Strona kursu:
Hero z kluczowymi parametrami → efekty i program → prowadzący / przykłady prac → cena i organizacja → FAQ → zgłoszenie.

Strona Dla firm:
Hero → zakres → organizacja współpracy → potwierdzone realizacje lub referencje → finansowanie → wycena.

To propozycja kolejności, nie wymóg dodania wszystkich bloków. Każda sekcja powinna odpowiadać na konkretną potrzebę użytkownika.

## 8. Konsekwencje dla komponentów

- Komponentu 6101:46806 nie usuwać globalnie. Może pozostać w bibliotece jako opcjonalny układ faktów.
- Jeżeli zostaje używany, docelowa nazwa „Section / Key facts” trafniej opisuje jego obecną funkcję.
- Nie tworzyć osobnych wariantów Social proof dla każdej podstrony.
- Najpierw ograniczyć instancje w makietach i połączyć dane z hero; dopiero później rozważać porządki biblioteki.
- Zachować prostą paletę z planu Body colors: biały body, neutralny alternate i jeden gradient. Pas z faktami nie potrzebuje własnego gradientu tylko dlatego, że dotychczas go miał.

## 9. Sprawdzenie przed wdrożeniem

Kandydat powinien umieć znaleźć:
1. czego dotyczy kurs i dla kogo jest;
2. ile trwa, w jakiej formie odbywają się zajęcia oraz jaka cena dotyczy oferty;
3. kto prowadzi i jakie są rzeczywiste przykłady efektów;
4. jak wysłać zgłoszenie lub zapytać o edycję.

Porównać wersję z pasem i bez pasa, obserwując odnajdywanie informacji i rozumienie oferty. Nie mierzyć skuteczności samą preferencją estetyczną. Bez badania nie deklarować wzrostu konwersji.

**Rekomendacja końcowa: nie utrzymywać osobnej ikonowej sekcji Social proof jako stałego elementu. Parametry kursów połączyć z hero, fakty o szkole podać krótko, a social proof oprzeć na potwierdzonych doświadczeniach uczestników.**

Zmiany w Figmie wymagają osobnej akceptacji. W ramach tej analizy nie dokonano modyfikacji.

