# Sekcje z zakładkami — wzorzec (03.11.2026)

Type: living
Status: in review

Plik: [PS-Lo-Fi](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi), strona „Ekrany i sekcje”.

## Wzorzec

Sekcja z zakładkami składa się z trzech warstw:
- **`Tabs`**, czyli zakładki u góry;
- **panel**, czyli wymienna instancja z rodziny `Panel / …`;
- **ramka sekcji** z tłem `magenta-glow`.

Warianty sekcji służą tylko do przełączania zakładek w prototypie. Treść każdej zakładki to nadpisania w instancji panelu, a nie osobna kopia warstw.

| Sekcja na płótnie | Komponent | Właściwości |
|---|---|---|
| Sekcja: Dofinansowanie – zakładki (Funding tabs) | `Section / Funding tabs` | `Active tab` (urzad-pracy, kfs, pozyczka, sponsoring, pracodawca, ulga-podatkowa), `Content` (podmiana panelu), `Show tabs` |
| Sekcja: Lista zapisów (Enrollment list) | `Section / Enrollment list` | `Type` (kursy-roczne, kursy-krotkie) |
| Sekcja: Panele treści (Panel) | `Panel / Text + accordion` | `Show badge`, `Show stats`, `Show cta`, `Show helper-text` |
| | `Panel / Text + media` | `Show badge`, `Show helper-text`, `Show media` |

`Tabs` (dawniej `Button-group`): `Active=1…6`. Zakładki używa 31 instancji w całym pliku.

## Co się zmieniło

- **Funding tabs:** zestaw nie miał nazwy, teraz to `Section / Funding tabs`. Właściwość `Tab` → `Active tab`. Lista paneli do podmiany zawiera teraz tylko dwa panele.
- **Panel / Text + accordion:** powstał z `Funding tabs / Content – akordeon fakty`.
  - Usunąłem ukryte wewnętrzne zakładki `category-tabs`.
  - Dodałem tekst pomocniczy z przełącznikiem `Show helper-text` (domyślnie wyłączony), przeniesiony z panelu `akordeon`.
- **Funding tabs / Content – akordeon:** usunięty, bo nie miał użyć, a jego funkcję przejął panel powyżej.
- **Funding tabs / Content – lista** → `Panel / Text + media`.
- **Enrollment list:**
  - ramka „nie wiem. jak nazewać” w obu wariantach zastąpiona instancją `Panel / Text + accordion`, z przeniesioną treścią: plakietka, nagłówek, lead, kafelki, CTA i akordeon;
  - ramki zewnętrzne `contariner` i `Frame 1000004005` → `container`;
  - warianty `Kursy roczne / Kursy krótkie` → `kursy-roczne / kursy-krotkie`.
- **Panele:** przeniesione z luźnej grupy „Funding tabs / Content” do sekcji „Sekcja: Panele treści (Panel)”.

Po zmianach wszystkie instancje na ekranach mają komponent główny.

## Otwarte

- **Zakładki w wariancie `kursy-krotkie`** mają strzałki i są szersze niż w `kursy-roczne`. Do decyzji: osobny wariant `Tabs` czy ujednolicenie.

## Aktualny stan: komponenty płaskie (03.11.2026)

> Ta sekcja zastępuje opisy niżej tam, gdzie mówią o `Panel / Text + accordion`.

Na prośbę projektanta sekcje są płaskie: zawierają własne warstwy, bez zagnieżdżonego komponentu-panelu. Zagnieżdżone zostają tylko małe wspólne elementy: `Badge`, `button`, `Accordion`, `Card / social-proof` i `Tabs`.

- **`Section / Text + accordion`:**
  - `Surface=dark` i `Surface=light` mają identyczną budowę: kontener (padding 96/48, gap 32) → ramka „Panel / Text + accordion” (gap 128) → kolumna tekstu (max-width 405) + akordeon;
  - padding sekcji: 128 u góry i na dole, 32 po bokach;
  - wersje różnią się tylko tłem: dark ma gradient, plamy, zaokrąglenie i cień.
- **`Section / Tabbed panel`, `Section=zapisy`:** panel w obu wariantach to też zwykła ramka.
- **`Section / Tabbed panel`, `Section=dofinansowanie`:** w 6 wariantach panel tekst + zdjęcie to zwykła ramka `content`. Właściwość `Content` (podmiana panelu) usunięta, bo nie ma już czego podmieniać. Zostały `Show tabs`, `Section` i `Active tab`.
- **`Panel / Text + accordion` i `Panel / Text + media`:** oba komponenty usunięte razem z pustą sekcją „Sekcja: Panele treści (Panel)”, bo po spłaszczeniu nic ich nie używało.

Przy każdym odpięciu treść instancji na ekranach (13 w Text + accordion, 1 w zapisach, 3 w dofinansowaniu: „Dofinansowanie”, „Dla firm”, „O szkole”) została zapisana i przywrócona. Wszystkie instancje mają komponent główny.

Max-width i inne parametry układu ustawia się w komponencie głównym. W instancjach na ekranach Figma ich nie udostępnia.

## Motyw przewodni: tekst + akordeon (03.11.2026)

Układ „tekst + akordeon” ma jedno źródło: **`Panel / Text + accordion`**. Korzystają z niego dwa zestawy:
- **`Section / Text + accordion`** (dawny Split, wcześniej bez nazwy): `Surface = light` (jasne tło, dawne `faq` i `curriculum`) albo `Surface = dark` (karta z gradientem, dawne `funding`);
- **`Section / Tabbed panel`**: zapisy.

W panelu:
- **Kafelki:** dwie instancje `Card / social-proof` z ikoną domyślnie ukrytą i wartością w kolorze `color/text/brand`. Zastąpiły ramki `stat`.
- **CTA i plakietka:** wystawione do panelu właściwości (exposed instances), więc wariant przycisku (primary albo Secondary) i etykietę plakietki ustawia się bez zagłębiania w warstwy.
- **Przełączniki:** `Show badge`, `Show stats`, `Show cta`, `Show helper-text`.

**Migracja.** 13 instancji na ekranach przeszło na `Surface=light`: strony kursów rocznych, „Kurs krótki”, „Dofinansowanie”, „Dla firm”. Przed przebudową zapisałem treść każdej instancji (plakietka, nagłówek, lead lub dawny `description`, kafelki, przycisk, akordeon), a potem wpisałem ją do panelu. Wariant `curriculum` usunąłem, gdy nie miał już instancji. Wszystkie instancje w pliku mają komponent główny.

**Do sprawdzenia:**
- **Kafelki w dawnych `curriculum`** pokazują teksty z oryginału („Fetured / Fetured info”, karta innego typu niż w komponencie). Na „Dla firm” (sekcja „Pytania przed szkoleniem”) kafelki są widoczne. Jeśli w oryginale były ukryte, wyłącz `Show stats` w tej instancji.
- **Zakładki w `Section / Tabbed panel`** (zapisy) są obecnie w środku karty, a nie nad nią. Wygląda to na ręczną zmianę, której nie ruszałem.

## Jeden komponent: Section / Tabbed panel (03.11.2026)

`Section / Funding tabs` (wersja A) i `Section / Enrollment list` (wersja B) to teraz jeden zestaw **`Section / Tabbed panel`** w sekcji „Sekcja: Zakładki z panelem (Tabbed panel)”.

| Właściwość | Wartości |
|---|---|
| `Section` | `dofinansowanie` (panel `Text + media`), `zapisy` (panel `Text + accordion`) |
| `Active tab` | urzad-pracy, kfs, pozyczka, sponsoring, pracodawca, ulga-podatkowa (dla `dofinansowanie`); kursy-roczne, kursy-krotkie (dla `zapisy`) |
| `Show tabs` | pokazuje albo ukrywa zakładki w obu sekcjach |
| `Content` | podmiana panelu |

- **Układ:** we wszystkich 8 wariantach zakładki są na górze sekcji, a pod nimi, w odstępie 32, karta z gradientem. Padding sekcji: 32 u góry, 64 na dole.
- **Bez utraty powiązań:** warianty zostały przeniesione, a nie zbudowane od nowa. Instancje na ekranach „Dofinansowanie”, „Dla firm”, „O szkole” i „Jak się zapisać” są nadal podpięte. Wszystkie 166 interakcji prototypu wskazuje na istniejące warianty.
- **Puste elementy usunięte:** pusty zestaw `Section / Enrollment list` i pusta sekcja „Lista zapisów” zniknęły.
- **Ograniczenie:** zestaw jest „rzadki”. Nie każda kombinacja `Section` × `Active tab` istnieje, np. `zapisy` + `kfs`. Figma pokaże w panelu tylko istniejące warianty.

## Zakładki nad kartą (03.11.2026)

Lista zapisów (`Section / Enrollment list`, warianty `kursy-roczne` i `kursy-krotkie`) ma teraz układ jak Galeria na ekranach:
- zakładki `Tabs` na górze sekcji, wyśrodkowane, na jasnym tle;
- pod nimi, w odstępie 32, karta z gradientem i panelem `Panel / Text + accordion`.

Zakładki zostały przeniesione, a nie zbudowane od nowa. Dzięki temu zostało 8 interakcji prototypu w każdym wariancie, w tym przełączanie „Kursy roczne” ⇄ „Kursy krótkie”, a instancja na ekranie „Jak się zapisać” przejęła zmianę bez utraty treści.

`Section / Funding tabs` ma jeszcze zakładki w środku karty. Ten sam zabieg można powtórzyć dla 6 wariantów.

## Opis w akordeonie

`Accordion-item` ma przełącznik `Show description` (domyślnie włączony, więc istniejące użycia się nie zmieniły). Steruje pierwszą warstwą `Description` w obu stanach. Na ekranie „Home” wróciło zdanie „Sekretariat pomoże przygotować dokumenty do wniosku.”.

Uwaga: w obu stanach `Accordion-item` są dwie identyczne warstwy `Description`. Druga wygląda na pozostałość i można ją usunąć po sprawdzeniu, czy nigdzie nie jest używana.

## Split funding na wspólnym panelu (03.11.2026)

`Split variant=funding` (sekcja „Tekst + akordeon lub media”) korzysta teraz z `Panel / Text + accordion` zamiast własnej ramki `content` i akordeonu.
- Ustawienia panelu: `Show stats` wyłączone, `Show helper-text` włączone.
- CTA to przycisk `variant=Secondary`.
- Teksty, plakietka i tekst pomocniczy mają kolor `color/text/inverse`.
- Ukryta lista cech (`feature-list`) nie została przeniesiona, bo nie była widoczna.
- Tło, plamy i paddingi kontenera zostały bez zmian.

Na ekranie „Home” przywróciłem treść akordeonu („Pracuję lub prowadzę działalność”, „Szukam pracy…”, „Szkolę pracowników”), z wyjątkiem opisu wymienionego wyżej.
- **Drugi komponent `Button-group`** (pojedynczy, nie zestaw) siedzi jeszcze w kilku instancjach jako `category-tabs`. Do scalenia z `Tabs`.
