# Audyt architektury treści i ścieżek UX — Publishing School

Type: snapshot
Data: 16 listopada 2026
Projekt: https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6530-77736
Zakres: 11 makiet w sekcji „Makeita hi-fi” oraz 2 powiązane makiety bloga na stronie „Deskotop”.
Metoda: site-architecture + ux-designer; inwentaryzacja widocznych treści, odczyt połączeń prototypu i linków, przegląd obrazów kluczowych sekcji, kontrola wybranych ukrytych warstw akordeonów.
Status: audyt ukończony. Makiety nie były zmieniane w ramach audytu.

## Wniosek

Struktura obejmuje potrzebne obszary oferty, ale kandydat nie może jeszcze wiarygodnie przejść od wyboru kursu do zakończonego zgłoszenia. Największe problemy to pomieszanie oferty krótkiej i rocznej, błędne cele nawigacji, niedokończone CTA oraz stare treści współdzielonych sekcji.

Ocena dotyczy makiet i zapisanych reakcji w Figmie. Brak połączenia prototypowego nie dowodzi awarii strony produkcyjnej. Nie przeprowadzono badania z użytkownikami, testu backendu, oceny prawnej, audytu SEO wdrożenia ani pomiaru WCAG. Czarne tło transparentnych eksportów nie stanowi dowodu błędu kontrastu.

Przyjęte ustalenia użytkownika:
- Nabór na kursy roczne jest aktywny.
- Cena 739 zł × 11 rat = 8 129 zł została wcześniej dostarczona przez użytkownika. Problemem jest umieszczenie tego bloku także na stronie krótkiego kursu.
- Fikcyjne nazwiska i dwa portrety demonstracyjne na kartach są celowym wyborem. Nie są zgłaszane jako nieautoryzowany błąd.
- Galeria ma korzystać z komponentu „Gallery uczniow”, 6706:54108.

## Priorytety

P0: poprawić przed prezentacją ścieżki zapisu lub przekazaniem jej do wdrożenia.
P1: istotna przeszkoda w zrozumieniu oferty, wyborze lub nawigacji.
P2: poprawka porządkująca albo ukryte ryzyko przy kolejnych zmianach.

## Rejestr ustaleń

### A01 — P0 — Cennik roczny na stronie kursu krótkiego

Miejsce: [Blender — cena](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6694-40639), porównaj sekcję 6511:50446.

Dowód: strona opisuje Blender od podstaw, 16 godzin i 870 zł. Niżej pokazuje 739 zł miesięcznie, 11 rat, 8 129 zł, 200 godzin oraz świadczenia kursu rocznego.
Wpływ: użytkownik nie wie, którą ofertę kupuje i jaka cena obowiązuje.
Poprawka: rozdzielić dane kursu krótkiego i rocznego. Na Blenderze pozostawić wyłącznie właściwy pakiet po potwierdzeniu ceny; zachować zaakceptowany cennik roczny na stronie rocznej. Nie przenosić między ofertami obietnic nagrań, konsultacji i dokumentów bez potwierdzenia.
Zasada: spójność informacji i zapobieganie błędom.

### A02 — P0 — Karty prowadzą do innych kursów

Miejsce: [Home — oferta](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6511-50401), karty 6511:50409–50412 oraz 6511:50422.

Dowód: wszystkie cztery karty roczne kierują do 6655:56172, czyli Web Designer UI/UX. Karta InDesign średniozaawansowany prowadzi do 6511:50443, czyli Blender od podstaw.
Wpływ: kliknięcie nie realizuje obietnicy etykiety. Nie można zwalidować ścieżki trzech pozostałych kierunków rocznych.
Poprawka: przypisać właściwe strony kursów. Jeżeli to demonstracja jednego szablonu, oznaczyć zakres demonstracji i nie przedstawiać pozostałych połączeń jako gotowych ścieżek.
Zasada: zgodność etykiety z celem nawigacji.

### A03 — P0 — Główne CTA nie prowadzą do następnego kroku

Miejsce: [hero Blendera](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6530-81078), [hero rocznego](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6655-56174), [hero dla firm](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6511-53975).

Dowód: „Zapytaj o kolejną edycję”, „Zapisz się na kurs” i „Zamów wycenę” mają zapisane ON_HOVER → CHANGE_TO. Nie znaleziono na nich akcji kliknięcia prowadzącej do formularza, kotwicy lub kontaktu.
Wpływ: trzy główne scenariusze zatrzymują się w prototypie.
Poprawka: krótkie kursy → zapytanie z wybraną nazwą kursu; roczne → formularz zgłoszenia; firmy → formularz wyceny. Efekt hover pozostawić jako osobny stan wizualny.
Zasada: zgodność działania z intencją użytkownika.

### A04 — P1 — „Zapytaj o szkolenie” przenosi firmę do zapisów indywidualnych

Miejsce: [nagłówek strony dla firm](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6511-53985), CTA I6511:53985;5811:22050.

Dowód: tekst CTA to „Zapytaj o szkolenie”, ale cel to 3873:19195 — „Jak się zapisać”.
Wpływ: osoba zamawiająca szkolenie zespołowe opuszcza właściwy kontekst.
Poprawka: przekierować do formularza 6511:53983, zachowując kontekst firmy.

### A05 — P1 — „Polityka prywatności” prowadzi do adresu środowiska roboczego

Miejsce: stopki wszystkich 11 makiet głównych; przykład [stopka Home](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6511-50431).

Dowód: tekst ma URL w domenie frame.claudeusercontent.com zakończony /#.
Wpływ: link nie wskazuje docelowego dokumentu szkoły; utrudnia sprawdzenie warunków przed wysłaniem danych.
Poprawka: ustawić potwierdzony adres dokumentu szkoły i sprawdzić pozostałe linki prawne oraz odnośniki przy formularzach. To ustalenie o celu linku, nie ocena zgodności prawnej.

### A06 — P1 — Dwie wersje stopki i stare powielone pozycje

Aktualizacja 16.11.2026: uporządkowano treść sześciu wskazanych stopek głównych do grup „Kursy / Zapisy / O szkole”, zgodnie ze stopką Home. Zachowano komponenty, układ i dane kontaktowe. Dwie makiety blogowe i cele linków pozostają poza zakresem tej poprawki.

Miejsce: [kurs roczny](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6655-56266), [dofinansowanie](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=5569-35492), O szkole 5569:35239, Kadra 6673:94154, Kontakt 6023:35448, Galeria 6706:44973. Również oba blogi.

Dowód: na sześciu makietach głównych są trzy kolumny „Kursy”, a „Grafika DTP”, „Grafik reklamy” i „Kursy krótkie” występują w nieodpowiednich grupach. Pozostałe pięć używa czytelniejszych grup „Kursy / Zapisy / O szkole”.
Wpływ: ta sama informacja zmienia miejsce między stronami.
Poprawka: jeden komponent stopki z uzgodnioną mapą pozycji i celami linków; treści adresowe współdzielone.

### A07 — P1 — Zapytanie i formalne zgłoszenie są traktowane zamiennie

Miejsce: [formularz roczny](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6655-56265), [Jak się zapisać](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=3873-19195).

Dowód: strona zapowiada wysłanie formularza zgłoszeniowego i rozmowę wstępną, lecz przycisk formularza mówi „Wyślij zapytanie o zapis”. Nie zidentyfikowano odrębnego ekranu potwierdzenia w audytowanym zestawie.
Wpływ: użytkownik nie wie, czy zgłosił kandydaturę, wysłał pytanie czy zarezerwował miejsce.
Poprawka: wybrać funkcję formularza i dopasować nagłówek, pola, CTA oraz potwierdzenie. Potwierdzenie powinno wyjaśniać dalszy krok i czy miejsce jest już potwierdzone. Dodać stany błędów oraz wysyłania do prototypu.

### A08 — P1 — Brak lokalnego formularza na stronie krótkiego kursu

Miejsce: [Blender — cała strona](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6511-50443).

Dowód: instrukcja zapisów odsyła do formularza przy kursie, ale ta makieta obejmuje hero, program, prowadzącą, cenę, FAQ i CTA do innych kursów — bez sekcji formularza.
Wpływ: kandydat musi sam odnaleźć alternatywny kontakt i powtórzyć nazwę kursu.
Poprawka: dodać formularz zapytania o edycję albo wyraźne przejście do kontaktu z automatycznie wskazanym kursem. Nie wymaga to tworzenia nowej osobnej podstrony.

### A09 — P1 — Widoczne nagłówki robocze

Miejsce: [lista kursów](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6511-50436), [lista kadry](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6747-47760), [lista prac](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6706-45764), sekcja 6511:50448 na Blenderze.

Dowód: „title”, „lead text”, „<title>”, „informacje o kursie”.
Wpływ: użytkownik traci orientację, a sekcje nie objaśniają swojego celu.
Poprawka: kursy — „Wybierz kurs krótki”; kadra — „Poznaj prowadzących”; prace — „Prace uczestników”. Na Blenderze zastąpić ogólne intro szkoły konkretnymi efektami kursu. Jeśli hero już wystarczająco opisuje listę, usunąć zbędny nagłówek zamiast dodawać kolejny akapit.

### A10 — P1 — Lista bloga jest listą kursów, a menu omija ją

Miejsce: [Blog — lista](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=5963-25309), [artykuł](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=5385-23302).

Dowód: lista ma tytuł pojedynczego poradnika o portfolio, trzy jednakowe karty kursu rocznego i kartę kursu UX. Nagłówek głównych makiet prowadzi z „Blog” bezpośrednio do ramki „Artykuł na bloga”, nie do listy. Breadcrumbs zawierają „Link 01”, „Linki 02”.
Wpływ: nie ma przewidywalnego przejścia Blog → artykuł.
Poprawka: menu do listy artykułów; karty z tytułem, opisem i celem artykułu; oferta kursów jako odrębne rekomendacje. Usunąć robocze breadcrumbs. Przejrzeć stary pasek „Od stycznia 2026: kursy indywidualne i dla firm” pod kątem jego aktualnej roli.

### A11 — P1 — Filtr „Najbliższe” bez widocznych terminów

Miejsce: [katalog kursów krótkich](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6511-50436).

Dowód: pokazane karty mają „Zapytaj o termin”, a filtr obiecuje wybór najbliższych kursów.
Wpływ: etykieta sugeruje porównanie dat, którego użytkownik nie może wykonać na podstawie treści.
Poprawka: używać „Najbliższe” tylko dla potwierdzonych terminów; oddzielić stan „termin do ustalenia”. Dodać stan braku wyników. Lista w prototypie ma także linki do aktualnej strony szkoły — celowo rozróżnić test makiet od wyjścia na stronę zewnętrzną.

### A12 — P1 — Sprzeczny zakres pomocy w finansowaniu

Miejsce: [cennik roczny](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6747-45996), [dofinansowanie](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=3873-19478).

Dowód: cennik mówi „Wypełniamy i przygotowujemy wniosek” i „Rozliczenie bezpośrednio”, a proces na stronie finansowania mówi, że wniosek składa uczestnik albo pracodawca, a szkoła przekazuje ofertę. Wstęp cennika obiecuje pomoc we wniosku „o dofinansowanie 100%”, podczas gdy inne strony akcentują zależność od programu.
Wpływ: kandydat może inaczej rozumieć zakres obsługi i odpowiedzialność za dokumenty.
Poprawka: ustalić jedną, potwierdzoną operacyjnie wersję: kto przygotowuje, kto składa, kto rozlicza i kiedy możliwe jest finansowanie do określonego poziomu. Nie traktować wpisów BUR/RIS ani dostępności programów jako zweryfikowanych w tym audycie.

### A13 — P1 — Kotwice i treść strony rocznej nie odpowiadają sobie

Miejsce: [nawigacja kotwicowa rocznego](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6655-56173), sekcje 6655:56177 i 6655:56192.

Dowód: menu zawiera „Prowadząca”, ale w zinwentaryzowanych sekcjach rocznego nie ma bloku prowadzącej/kadry. Sekcje „Co potrafisz po kursie” oraz „Gdzie możesz pracować” mają nadtytuł „O szkole” i pierwsza zawiera CTA „Poznaj szkołę”.
Wpływ: obiecana informacja o prowadzących jest niejasna, a efekty nauki odsyłają w inny temat.
Poprawka: dopasować kotwice do istniejących sekcji; dla kursu rocznego stosować „Prowadzący” i faktyczną listę kadry lub usunąć tę kotwicę do czasu uzupełnienia. Nazwać bloki zgodnie z ich funkcją.

### A14 — P2 — Niejednolite nazwy tych samych obszarów

Miejsce: Home, stopki, oferta roczna i katalog.
Dowód: „Grafik reklamy”, „Graphic Designer”, „Graphic design”, „projektowanie reklamy”; „UI/UX Web Designer” i „Web Designer UI/UX”; menu „Kurs” i „Kursy”, „O nas” i „O szkole”; breadcrumbs „Home” i „Strona główna”.
Wpływ: użytkownik może interpretować jedną ofertę jako kilka różnych.
Poprawka: zatwierdzić słownik nazw kursów i nawigacji; dopuścić krótsze nazwy kategorii, ale mapować je jednoznacznie do kierunków.

### A15 — P2 — Dane demonstracyjne kadry nie są oddzielone od treści docelowej

Miejsce: [Kadra](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6673-94144).
Dowód: rzeczywista dyrektorka w hero, fikcyjne nazwiska i powtarzane dwa portrety na liście oraz CTA „Chcesz uczyć się u tych osób?”.
Wpływ: w nieopisanej prezentacji lub wdrożeniu demo można pomylić z rzeczywistą kadrą.
Poprawka: zachować uzgodnione dane fikcyjne w makiecie, oznaczyć status „dane demonstracyjne” w dokumentacji przekazania i wykluczyć je z treści produkcyjnych. Przed publikacją zweryfikować nazwiska, zdjęcia i przypisania do kursów. To ryzyko publikacyjne, nie zarzut wobec zaakceptowanego wariantu.

### A16 — P2 — Stare treści w ukrytych elementach akordeonów

Miejsce: [FAQ Blender](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6673-95870), [FAQ roczny](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6673-95718), [FAQ dla firm](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6673-96022).
Dowód: po odczycie warstw niewidocznych pojawiają się dodatkowe wiersze „<title>”, odpowiedzi o KFS przy pytaniach o dokument/tryb/termin oraz domyślne listy o Figmie i WordPressie wewnątrz FAQ Blendera.
Wpływ: kolejny agent może odsłonić stare teksty po włączeniu properties lub zmianie wariantu.
Poprawka: sprawdzić liczbę aktywnych wierszy i alternatywne body; usunąć zbędne nadpisania w instancjach albo wypełnić te, które rzeczywiście mają być używane. Nie usuwać globalnych wariantów komponentu tylko dlatego, że nie są użyte na tej stronie.
Rozróżnienie: te dodatkowe treści nie zostały uznane za obecnie widoczne odpowiedzi FAQ. Zwykłe zwinięcie akordeonu i wyłączony element to różne sytuacje.

### A17 — P2 — Pozostałości treści B2B w formularzach

Miejsce: [Kontakt](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6673-96478), [formularz dla firm](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6511-53983).
Dowód: ogólny kontakt obiecuje odpowiedź „z zakresem i ceną”, także dla spraw administracyjnych. Formularz B2B ma tekst o przetwarzaniu danych „w celu przeprowadzenia rekrutacji”.
Wpływ: formularz nie komunikuje właściwej usługi ani tego, co nastąpi po wysłaniu.
Poprawka: osobne microcopy dla kontaktu, zapisu i wyceny. Termin odpowiedzi publikować po potwierdzeniu organizacyjnym; treść informacji o danych zatwierdzić z osobą odpowiedzialną.

### A18 — P2 — Robocze elementy wiarygodności

Miejsce: [hero Home](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6511-50399), [klienci firmowi](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi?node-id=6511-53981).
Dowód: „★★★★★ 49.5 (156 opinii)” i sześć etykiet „Logo”.
Wpływ: błędny zapis oceny i puste referencje podważają wiarygodność.
Poprawka: nie zgadywać oceny 4,9/5 ani 4,95. Potwierdzić ocenę, skalę, liczbę opinii i źródło albo czasowo ukryć blok. Logotypy zastąpić zatwierdzonymi materiałami lub ukryć sekcję.

## Mapa audytowanych stron

| Strona | Figma node | Rola i stan |
|---|---|---|
| Home | 6511:50398 | Główne wejście i wybór typu kursu |
| Kursy krótkie | 6511:50433 | Katalog; 6 kart w stanie początkowym, 18 w bibliotece |
| Blender od podstaw | 6511:50443 | Szczegóły krótkiego kursu; pomieszany cennik |
| Dla firm | 6511:53973 | Oddzielna ścieżka B2B i wycena |
| Web Designer UI/UX | 6655:56172 | Wzór strony rocznej; aktywny nabór |
| Jak się zapisać | 3873:19195 | Instrukcja procesu, nie zakończenie zgłoszenia |
| Dofinansowanie | 3873:19478 | Pomoc przy wyborze finansowania |
| O szkole | 3873:19308 | Wiarygodność i organizacja nauki |
| Kadra | 6673:94144 | Profile; obecnie dane demonstracyjne na liście |
| Kontakt | 6023:35282 | Kontakt ogólny i dane szkoły |
| Galeria | 6706:44967 | Prace uczniów, komponenty galerii źródłowej |
| Blog — lista | 5963:25309 | Roboczy szablon wymagający przebudowy treści |
| Artykuł | 5385:23302 | Roboczy artykuł, obecny cel menu Blog |

Nie znaleziono osobnych makiet pozostałych trzech kierunków rocznych ani strony potwierdzenia zgłoszenia w tym zestawie. Mogą istnieć poza audytowaną sekcją; nie uznano tego za dowód ich braku w całej organizacji.

## Docelowa architektura

Poniższe adresy są propozycją, nie zinwentaryzowanymi URL produkcyjnymi. Istniejących adresów nie należy zmieniać bez osobnego planu.

| Obszar | Proponowana ścieżka | Relacja |
|---|---|---|
| Start | / | Wybór: kurs roczny / krótki / szkolenie zespołu |
| Kursy roczne | /kursy-roczne/ | 4 kierunki lub konsekwentny wybór w sekcji Home |
| Kierunek roczny | /kursy-roczne/{kierunek}/ | Program, organizacja, kadra, cena, zgłoszenie |
| Kursy krótkie | /kursy-krotkie/ | Tematy, poziom i status terminu |
| Kurs krótki | /kursy-krotkie/{kurs}/ | Program, termin lub zapytanie o edycję |
| Dla firm | /dla-firm/ | Zakres, organizacja, finansowanie, wycena |
| Zapisy | /jak-sie-zapisac/ | Rozdzielenie procesu krótkiego i rocznego |
| Dofinansowanie | /dofinansowanie/ | Wsparcie decyzji bez zastępowania strony kursu |
| Szkoła | /o-szkole/, /kadra/, /prace-uczestnikow/ | Dowody wiarygodności i powiązania z ofertą |
| Poradniki | /blog/, /blog/{artykul}/ | Artykuły powiązane z odpowiednimi kursami |
| Kontakt | /kontakt/ | Kontakt ogólny; zachowany kontekst wejścia |

Proponowane menu: Kursy, Dla firm, Jak się zapisać, O szkole, Blog, Kontakt. W „Kursy” rozdzielić roczne i krótkie. W „O szkole” udostępnić kadrę i prace. Dofinansowanie pozostawić dostępne z zapisów i stron kursów; nie wymaga to kolejnej pozycji głównej.

## Ścieżki użytkownika

| Scenariusz | Obecna przeszkoda | Docelowa ścieżka |
|---|---|---|
| Znam temat krótkiego kursu | Niezgodna cena i brak lokalnego formularza | Katalog → właściwy kurs → program/organizacja/cena → zapytanie o edycję → potwierdzenie |
| Chcę zmienić zawód | 4 kierunki do jednej strony, niejasny zapis | Home → porównanie kierunków → wybrany kierunek → zgłoszenie → informacja o rozmowie i dalszych krokach |
| Szkolę zespół | CTA B2B wyprowadza do zapisów indywidualnych | Dla firm → zakres → formularz wyceny → potwierdzenie zapytania |
| Potrzebuję finansowania | Różne obietnice pomocy szkoły | Kurs → finansowanie → właściwa instytucja/oferta szkoły → decyzja → potwierdzenie udziału według uzgodnionych zasad |
| Sprawdzam wiarygodność | Demo kadry i robocze referencje | O szkole → kadra/prace/opinie → powiązany kurs → zgłoszenie lub kontakt |

Schemat logiczny:

```mermaid
flowchart TD
  H[Start] --> R[Kursy roczne]
  H --> K[Kursy krótkie]
  H --> B[Dla firm]
  R --> RD[Wybrany kierunek]
  K --> KD[Wybrany kurs]
  RD --> Z[Zgłoszenie]
  KD --> E[Zapytanie o edycję]
  B --> W[Zapytanie o wycenę]
  Z --> P[Potwierdzenie i dalsze kroki]
  E --> P
  W --> P
  RD --> F[Dofinansowanie]
  KD --> F
  B --> F
  O[O szkole / kadra / prace] --> RD
  O --> KD
```

## Kolejność napraw i kryteria odbioru

1. Rozdzielić ofertę krótką i roczną; zatwierdzić źródło danych każdego kursu. Odbiór: w obrębie kursu zgodne nazwa, wymiar, cena, forma, dokument i CTA.
2. Naprawić cele kart i CTA. Odbiór: pięć scenariuszy z tabeli da się przejść w prototypie bez wejścia do innej oferty i bez samodzielnego szukania kontaktu.
3. Ujednolicić nagłówek, stopkę i linki do dokumentów. Odbiór: te same nazwy i cele na wszystkich 13 makietach; brak adresów środowisk roboczych.
4. Rozdzielić zgłoszenie, pytanie i wycenę. Odbiór: użytkownik wie, co wysłał, czy ma miejsce i jaki jest następny krok.
5. Usunąć widoczne placeholdery i przejrzeć ukryte nadpisania. Odbiór: brak title/lead text/Link 01/Logo w treści docelowej; żaden włączony wariant nie odsłania obcej oferty.
6. Zweryfikować źródła ocen, logotypów, kadry i obietnic kursowych; zachować dane demo jako jawnie oznaczone w dokumentacji.
7. Wykonać test z kandydatami na pięciu scenariuszach: zanotować pierwszy wybór, ukończenie zadania, pomylenie kursów i liczbę próśb o pomoc. Oceniać wyniki projektu, bez przyjmowania uniwersalnego „dobrego” procentu konwersji.

## Co zachować

- Wyraźne rozdzielenie kursów rocznych, krótkich i oferty firmowej na wejściu.
- Aktywny nabór roczny zgodnie z ustaleniem użytkownika.
- Programy, efekty nauki i organizację blisko decyzji o kursie.
- Jedną bibliotekę kart i galerie prac korzystające ze wskazanego źródła.
- Kategorie tematyczne spójne z ikonami i tagami.
- Obsługę sytuacji „termin do ustalenia”, ale bez pozornego filtrowania po nieznanych datach.

## Podstawa oceny

Skille: site-architecture oraz ux-designer.
Nielsen Norman Group: [10 Usability Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/) — spójność, zgodność z oczekiwaniami, widoczność stanu i zapobieganie błędom.
Nielsen Norman Group: [Information Scent](https://www.nngroup.com/articles/information-scent/) — etykieta linku i jej kontekst powinny pozwalać przewidzieć cel.
Fakty o makietach pochodzą z bezpośredniego odczytu wskazanego pliku Figma. Bieżące ceny, wpisy do rejestrów, dostępność finansowania i faktyczna kadra nie zostały niezależnie potwierdzone na potrzeby tego audytu.

