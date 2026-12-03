# Jak się zapisać i Dofinansowanie — audyt układu

Type: snapshot

Plik PS-Hi-Fi (`KEeYXa2v9EHcMh95C4xxpc`), stan na 27.11.2026. Ramki: Rekrutacja desktop `3873:19195`, Jak się zapisać mobile `7233:23208`, Dofinansowanie desktop `3873:19478`, Dofinansowanie mobile `7328:23864`. Sprawdzone zrzuty ekranu i właściwości węzłów; w Figmie nic nie zostało zmienione. Nowe teksty obu stron są w [copy-deck](../strategy/copy-deck.md) (sekcje „Jak się zapisać” i „Dofinansowanie”).

Priorytety: **P0** blokuje cel strony, **P1** utrudnia go, **P2** to dopracowanie.

| # | Ramka | Problem | Wpływ na użytkownika | Priorytet | Poprawka |
|---|---|---|---|---|---|
| 1 | Rekrutacja desktop, `Section / Text + accordion` `6673:47514` | Brak kroków zapisu. Akordeon to FAQ ze strony kursu (te same 7 pytań co na Dofinansowaniu), jedna pozycja to puste pole `<title> • <hours>`. | Kandydat nie dowie się, co zrobić po kolei ani kiedy zapłaci, a to jest główny cel strony. | P0 | Kroki jako karty `Card / Step` (4 dla kursu rocznego, 3 dla krótkiego) z przełącznikiem ścieżki, tak jak w sekcji kroków Dofinansowania `6621:52197`. |
| 2 | Dofinansowanie desktop, `Section / Text + accordion` `6673:47837` | Zamiast sposobów finansowania są pytania o zapis i pracę. | Czytelnik nie znajdzie odpowiedzi, z jakiego źródła może skorzystać. | P0 | Podmienić na istniejący `Section / Funding / Panel` (`6322:85619`, 6 zakładek). |
| 3 | Wszystkie akordeony na obu stronach (desktop i mobile) | Odpowiedzi to domyślny tekst komponentu, czyli zdanie o KFS; nadpisania nie są ustawione. | Każda odpowiedź mówi to samo, więc strona wprowadza w błąd i wygląda na niedokończoną. | P0 | Wpisać odpowiedzi z copy-decku. |
| 4 | Dofinansowanie mobile, `Section / School intro / Mobile` (`7328:24067`) | Kontener listy ma 616 px, a trzeci punkt („Formę nauki sprawdzasz…”) stałą szerokość 588 px (Fixed). Wychodzi poza ekran 360 px i jest ucięty. | Zdanie urywa się w połowie. | P0 | W komponencie `Section / School intro / Mobile`: lista i punkty na Fill container, tekst z zawijaniem (Auto height). |
| 5 | Dofinansowanie mobile, akordeon ścieżek `7328:23952` | Są 4 z 6 sposobów (brak Sponsora i Kosztów firmy). Wszystkie 4 są otwarte i mają ten sam tekst, razem ok. 900 px powtórzeń. | Użytkownik przewija ścianę identycznego tekstu, zanim dotrze do kroków. | P1 | 6 pozycji, otwarta najwyżej pierwsza. Tytuł to sytuacja („Szukam pracy”), `subtitle` to źródło („Urząd pracy”). |
| 6 | Rekrutacja, desktop wobec mobile | Mobile ma w hero przyciski „Kurs roczny · 4 kroki / Kurs krótki · 3 kroki” i dwie ścieżki w akordeonie, desktop nie ma żadnej z nich. Na mobile obie pozycje są zwinięte, więc kroki są schowane. | Strona podaje różne informacje zależnie od urządzenia; na mobile do kroków trzeba dodatkowo stuknąć. | P1 | Jedna struktura na obu szerokościach: przyciski ścieżek w hero jako kotwice do sekcji kroków; na mobile karty kroków bez zwijania albo pierwsza pozycja otwarta. |
| 7 | Hero na desktopie obu stron (`6517:69658`, `5784:20236`) i hero mobile Dofinansowania | W hero nie ma przycisku. Jedyny „Zapisz się” jest w nagłówku. | Pierwszy ekran nie mówi, co kliknąć. | P1 | Rekrutacja: przyciski jak na mobile. Dofinansowanie: jeden główny „Sprawdź swoją sytuację” (kotwica do sposobów finansowania) i drugorzędny „Zadzwoń”. |
| 8 | `Accordion / Item` (`6516:68391`) | Warianty mają tylko stany `default` i `hover`, nie ma stanu `focus`. | Osoba korzystająca z klawiatury nie widzi, który element jest aktywny (checklista, punkt 4). | P1 | Dodać `state=focus` w obu motywach: obrys 2 px o kontraście co najmniej 3:1. Przy komponencie opisać, że Enter i Spacja otwierają pozycję. Fokus zakładek w `Section / Funding / Panel`: do sprawdzenia. |
| 9 | Koniec obu stron, desktop i mobile (`5130:49563` + `6517:70107`; `5242:121830` + `6673:52267`) | Dwa CTA jedno pod drugim, razem cztery przyciski o różnych celach. | Na końcu strony decyzja rozmywa się między czterema celami. | P1 | Zostawić jedno CTA final. Pasek kursów krótkich usunąć z Dofinansowania; na Rekrutacji zostawić go tylko wtedy, gdy kurs krótki nie dostanie własnych kroków. |
| 10 | Teksty pomocnicze pod przyciskami, 12 px (np. `I6673:47514;6111:58937`, `I7442:123019;6111:58937`, `I7233:23296;7051:21868`) | 12 px, białe na gradiencie. | Zastrzeżenia i warunki, czyli treść ważna przy decyzji, są najtrudniejsze do przeczytania. | P2 | 14 px, styl tekstu pomocniczego z systemu. Kontrast w najjaśniejszym miejscu gradientu: do sprawdzenia. |
| 11 | Rekrutacja mobile, karty kierunków | Cztery pełne karty zajmują ok. 1 700 px przed FAQ. | FAQ i kontakt są daleko od kroków. | P2 | Na mobile skrócona karta: tytuł, jedna linia opisu, link „Zobacz program”. |
| 12 | Rekrutacja, okruszki | W okruszkach „Rekrutacja”, w menu i stopce „Jak się zapisać”. | Trudniej rozpoznać bieżącą stronę. | P2 | Jedna nazwa: „Jak się zapisać”. |

## Kolejność sekcji (propozycja)

- **Jak się zapisać:** hero z przyciskami ścieżek → kroki (kurs roczny / kurs krótki) → programy kierunków rocznych → FAQ → jedno CTA final.
- **Dofinansowanie:** hero → sposoby finansowania (zakładki na desktopie, akordeon na mobile) → 4 kroki → szkoła w rejestrach (RIS, MEN) → FAQ → jedno CTA final.

## Do sprawdzenia w pliku

- Połączenia prototypu: ramki mają 49 (desktop) oraz 35 i 28 (mobile) węzłów z interakcjami; cele przycisków nie były sprawdzane jeden po drugim.
- Stan fokusu i obsługa klawiatury w `Section / Funding / Panel`.
- Kontrast tekstów 12–14 px na gradiencie `bg/gradient`.
