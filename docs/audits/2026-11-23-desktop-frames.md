# Ramki zamiast komponentów — ekrany desktop

Type: snapshot

Plik: [PS-Lo-Fi](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi), strona Deskotop: 13 ekranów z sekcji „Dekstop hi-fi” oraz Blog <lista> i Artykuł na bloga. Stan na 23.11.2026. Sprawdzone ramki na pierwszym poziomie ekranu; nic nie zostało zmienione.

Wynik: 19 ramek, które nie są instancjami komponentu.

## 1. Wzorzec „Section / Cards” — 10 ramek, ten sam szkielet

Szkielet: `text-block` (Badge, nagłówek, lead) + `Card list` + przycisk.

| Ekran | Ramka | node-id | Nagłówek | Karty |
|---|---|---|---|---|
| Home | Section / Cards | `6511:50401` | Poznaj obszary nauki | Card / Course ×4 |
| Home | Section / Cards | `6511:50414` | Czego chcesz się nauczyć? | Card / Course ×3 |
| Jak się zapisać | Section / Cards | `6621:48140` | Programy kierunków rocznych | Card / Course ×4 |
| Oferta dla firm= (`6903:39539`) | audience | `6903:39541` | Czego nauczymy Twój zespół | Card / Course ×6 |
| Oferta dla firm= (`6511:53973`) | audience | `6517:74438` | Czego ma się nauczyć Twój zespół? | Card / Feature ×6 |
| Oferta dla firm= (`6903:40501`) | audience | `6903:40503` | Czego nauczymy Twój zespół | Card / Feature ×6 |
| Kurs krótki <wzór> | audience | `6578:84585` | Zacznij tworzyć w 3D | Card ×4 |
| Oferta dla firm= (`6903:39539`) | audience | `6903:44779` | Od zapytania do szkolenia w czterech krokach | Card ×4 |
| Wzór kursu rocznego | audience | `6673:95649` | Ten kurs jest dla Ciebie, jeśli | Card ×4 |
| Wzór kursu rocznego | audience | `6655:56251` | Jak zapisać się na kurs roczny? | Card ×4 |
| Dofinansowanie | audience | `6621:52197` | Jak uzyskać dofinansowanie w 4 krokach? | Card / Step ×4 (jedna warstwa więcej) |
| Wzór kursu rocznego | career-paths | `6655:56179` | Narzędzia i technologie, które opanujesz | Card / Highlight ×6, bez przycisku |

Powiązany błąd: ekran O szkole ma instancje `Section / Cards` (`breakpoint=Desktop`) i `Section / Card grid`, których komponenty główne nie mają rodzica w pliku — najpewniej zostały usunięte.

Propozycja: jeden komponent `Section / Cards` z wariantem typu karty (`course`, `feature`, `card`, `step`, `highlight`) i liczbą kolumn, przełącznik `show-button`. Ramki zamienić na instancje, treść przenieść jako nadpisania.

## 2. Section / Pricing — 2 ramki nowsze niż komponent

| Ekran | node-id | Wysokość | Nagłówek |
|---|---|---|---|
| Kurs krótki <wzór> | `6694:40639` | 846 | Cena i organizacja kursu |
| Wzór kursu rocznego | `6747:45996` | 986 | Cena kursu i formy dofinansowania |

Komponent `Section / Pricing` (`4516:14628`, 3 warianty, ok. 600 px) ma inną strukturę i treść zastępczą („Default”, „Prosta cena”). Ramki to aktualny projekt.
Propozycja: zbudować warianty komponentu z tych ramek, potem podpiąć ekrany.

## 3. Pojedyncze ramki

| Ekran | Ramka | node-id | Problem | Propozycja |
|---|---|---|---|---|
| Kadra | Section / Hero | `6673:95066` | odpięty hero profilu nauczyciela | nowy wariant `Section / Hero`, np. `Type=Teacher profile` |
| O szkole | Section / Funding | `6673:52233` | nazwa nie pasuje do treści: nagłówek „Poznaj prace uczestników”, w środku `Section / Funding / Panel` | sprawdzić treść i zdecydować, czy to zapowiedź galerii, czy dofinansowanie |
| Blog <lista> | article | `5963:25312` | lista artykułów jako ramka; komponent `Section / Blog list` (`5405:19032`) ma inną strukturę i treść zastępczą | zaktualizować komponent na podstawie ramki |
| Kontakt | school-details | `6694:42376` | dane rejestracyjne, jedno użycie | komponent opcjonalny (`Section / Contact details`) |
| Artykuł na bloga | blog-lsit | `5977:27754` | treść artykułu; literówka w nazwie | może zostać ramką; zmienić nazwę na `article-body` |
