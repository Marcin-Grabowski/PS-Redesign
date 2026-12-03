# Porządek plików desktop w Figmie

Type: living
Status: draft

Plik `KEeYXa2v9EHcMh95C4xxpc`, odczyt 2.12.2026. Wykonane 2.12 po akceptacji („tak cały plan”); wynik w rozdz. „Wykonane”. Zakres: desktop. Mobile i blog tylko porządkowo, bez zmian w treści.

## Zasady

- Ekrany na stronie **Desktop**, komponenty sekcji na stronach grupy **SECTIONS**, komponenty podstawowe na stronach **COMPONENTS** (struktura z 30.11).
- Na każdej stronie tylko sekcje płótna (`SECTION`), bez luźnych ramek. Nazwy sekcji: `Obszar / Zawartość`, po angielsku, bez ✅ i numerów.
- Niczego nie usuwamy i nie zmieniamy komponentów. Przenosimy elementy i zmieniamy nazwy sekcji płótna.
- Elementy, których rola jest niejasna, trafiają do sekcji `Inbox / To review` na tej samej stronie.

## Stan 2.12

- Desktop: sekcja `Desktop / 1440 px` (11 ekranów w kolejności niezgodnej z mapą strony), `Components / Header`, `Components / Footer`, `Group 1` (2 ramki bloga i 2 nakładki formularza), luźne: pusta `Frame 2`, instancja `Header / Dropdown`, pusty tekst `Text` w sekcji nagłówka.
- Lists: 20 komponentów sekcji desktop obok list, galerii i podglądów; 13 sekcji płótna o różnych konwencjach nazw (`✅ Hero`, `04 Funding`, `componety ligtboxy`, `Dofinansowania - rekruatacja`); luźne: `Frame 1`, `Frame 1000004042`, `helper-text`, ukryty `image 1`, zestaw `opcja b` (dwa warianty o tej samej nazwie).
- Strony SECTIONS: puste, z wyjątkiem Lists.
- Prototyp desktop: 879 akcji z celem; 8 wskazuje usunięte warianty (CHANGE_TO, przed tą pracą); nakładki menu (11 + 11) i formularza (1 + 1) na stronie Desktop, nakładki lightboxa galerii (6 + 6) na stronie Lists.

## Zmiany

| # | Strona | Zmiana | Ryzyko |
|---|---|---|---|
| D1 | Desktop | 11 ekranów w kolejności mapy strony: Strona główna, Lista kursów, Kurs roczny, Kurs krótki, Rekrutacja, Dofinansowanie, Dla firm, O nas, Kadra, Galeria, Kontakt; równy odstęp 200 px | brak; prototyp wskazuje ID |
| D2 | Desktop | Nowa sekcja `Desktop / Overlays`: `Contact form / Termin — Desktop`, `Contact form / Temat — Desktop` | cel nakładki zostaje na tej samej stronie |
| D3 | Desktop | Nowa sekcja `Desktop / Blog`: Blog – lista, Blog – artykuł | brak |
| D4 | Desktop | Pusta po D2–D3 `Group 1` znika (Figma usuwa pustą grupę; to sam kontener) | wymaga zgody |
| D5 | Desktop | Nowa sekcja `Inbox / To review`: `Frame 2`, instancja `Header / Dropdown`, pusty `Text` | brak |
| D6 | Desktop | Układ: ekrany na górze, pod nimi Overlays i Blog, niżej Components / Header i Footer, na dole Inbox | brak |
| S1 | SECTIONS | 20 komponentów sekcji desktop z Lists na strony: Hero, Social proof, Media split (2), Text + accordion, Pricing (2), Funding (3), Enrollment (2), Reviews (2), Blog (2), CTA, Contact (2) oraz Anchor nav na stronę Anchor nav | przeniesienie razem z sekcją płótna; formularz razem ze swoimi listami wyboru |
| S2 | Contact | Sekcja `Contact form / Prototype review` razem z formularzem; punkt startowy „Contact form — scenariusze” ustawiony na stronie Contact | link w `figma-links.md` do poprawy (page-id) |
| S3 | Lists | Zostają: listy kursów, kadry i galerii, Lightbox, podglądy i prototypy galerii, ukryte archiwum Tabs. Nazwy sekcji: `List` → `Lists`, `componety ligtboxy` → `Lightbox` | brak; nakładki galerii zostają na stronie |
| S4 | Lists | Nowa sekcja `Inbox / To review`: `Frame 1`, `Frame 1000004042`, `helper-text`, `image 1`, `opcja b`, ukryta specyfikacja siatki | brak |
| S5 | Getting started | Ramka `Index` (spis sekcji) ze strony Lists | brak |
| S6 | Header | Krótka notka: nagłówek i stopka są na stronie Desktop, bo mają linki do ekranów | nowy tekst, bez komponentu |

Nazwy sekcji płótna po S1: tak jak strona, np. `Hero`, `Social proof`, `Pricing`, `Funding`, `Enrollment`.

Poza zakresem: Mobile (powstaje od nowa), zmiany nazw komponentów i właściwości, naprawa 8 akcji do usuniętych wariantów, strona Stare.

## Kontrola po wykonaniu

Te same ID i liczba dzieci w każdym przenoszonym elemencie, 867 akcji z celem i te same 8 brakujących, te same cele nakładek, instancje na 11 ekranach z tymi samymi źródłami, punkty startowe (Desktop 2, Lists 2, Contact 1), identyczne zrzuty przenoszonych komponentów i 11 ekranów.

## Wykonane 2.12

| Strona | Wynik |
|---|---|
| Desktop | Panel warstw i płótno od góry: `Desktop / 1440 px` (11 ekranów według mapy strony, co 1640 px), `Desktop / Overlays`, `Desktop / Blog`, `Components / Header`, `Components / Footer`, `Inbox / To review` (`Frame 2`, instancja `Header / Dropdown`, pusty `Text`). `Group 1` zniknęła po opróżnieniu. |
| Hero, Social proof, Media split, Text + accordion, Pricing, CTA, Blog | Po jednej sekcji płótna o nazwie strony; `Section / Media split / Instructor` w sekcji Media split. |
| Funding | `Section / Funding overview`, `Section / Funding paths`, `Funding / Paths panel`. |
| Enrollment | `Section / Enrollment paths`, `Enrollment / Panel`. |
| Reviews | `Carousel / Reviews`, `test`. |
| Contact | Sekcja `Contact`: `Components` (`Section / Contact`, `Contact form`) i `Prototype review`; punkt startowy „Contact form — scenariusze”. |
| Anchor nav | Sekcja `Section / Anchor nav` obok istniejącej strony komponentu. |
| Getting started | Sekcja `Index`. |
| Header | Notka, gdzie są nagłówek i stopka. |
| Lists | `Lists`, `Lightbox`, `Prototypes` (2 punkty startowe galerii), `Inbox / To review` (6 elementów), ukryte archiwum Tabs. |

Kontrola (ten sam skrypt przed i po):

- 31 z 34 przeniesionych elementów ze strony Lists: identyczny odcisk (ID, warstwy, wypełnienia, zmienne, style, interakcje, właściwości). `Prototype review` różni się tylko nazwą sekcji. `Section / Hero` i `Section / Media split` zmieniły się w trakcie pracy niezależnie od przeniesienia: odcisk jest ten sam na Lists i na nowej stronie (próba z przeniesieniem z powrotem), a w pliku pracowała równolegle inna sesja.
- Desktop: 19 z 20 elementów identycznych; `Components / Header` ma jedną warstwę mniej (pusty `Text` w Inbox). 879 akcji z celem i te same 8 bez celu, nakładki bez zmian, 1812 instancji z tymi samymi źródłami, punkty startowe Desktop 2, Lists 2, Contact 1.
- Nakładki formularza: 7 z 7 celów na tej samej stronie przed i po przeniesieniu.
- Po pracy: zniknęła wewnętrzna sekcja w Social proof (`7684:45949`), a `Section / Social proof` ma 2429 px szerokości zamiast 1563. Nie było tego w planie; zmiana spoza tej sesji. Sekcje płótna Social proof i CTA dopasowane do komponentów.

Nazwy ramek ekranów („Lista kursow”, „Rekrutacja”) bez zmian: czekają na decyzję.

## Wykonane 2.12 — Mobile i listy

| Strona | Wynik |
|---|---|
| Mobile | Same sekcje płótna, bez luźnych elementów. Od góry: `Mobile / 390 px` (11 ekranów w kolejności mapy strony, co 590 px). Pod nim: `Mobile / Overlays` (Menu, Menu — Kursy, Menu — Rekrutacja, Contact form / Termin, Contact form / Temat), `Components / Header` (`Header / mobile`, `oldHeader / mobile`) i `Components / Sticky CTA`. Na dole: `Inbox / To review` (luźna instancja `Section / Contact`, nieużywany komponent właściciela `Section / Media split`, dwie ukryte notatki Mobile 360). |
| Lists | `List / Teachers`, `List / Courses` i `List / Gallery` mają właściwość `viewport=desktop|mobile`. Warianty mobile przeniesiono ze strony Mobile do zestawów desktop; Teachers ma dodatkowo `menu=closed|open`, a desktop ma `menu=closed`. Zestawy leżą jeden pod drugim w sekcji `Type of list`. Luźna ramka `Lists / Preview` jest w nowej sekcji `Preview`, a `Lightbox` przesunięty, żeby sekcje się nie nakładały. |

Kontrola: identyfikatory bez zmian. Na stronie Mobile 65 akcji nawigacji z celem, 0 bez celu i 0 do innej strony. Punkt startowy prototypu bez zmian. Linki z wariantów `List / Courses` mobile do ekranów Mobile zostały po przeniesieniu: test na tymczasowym komponencie pokazał, że link w komponencie na stronie Lists działa w jego instancji na stronie Mobile.

