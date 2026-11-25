# Strony kursów a prawo Jakoba

Type: snapshot

Prawo Jakoba: użytkownicy spędzają większość czasu na innych stronach, więc oczekują, że Twoja strona działa jak tamte. Punkt odniesienia to wzorce znane z serwisów z kursami (platformy kursów online, szkoły, bootcampy) i ogólne konwencje stron.

Ekrany w [PS-Lo-Fi](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi), stan 24.11.2026:
- desktop: Wzór kursu rocznego (`6655:56172`), Kurs krótki <wzór> (`6511:50443`), Lista kursów krótkich (`6511:50433`);
- mobile: Wzór kursu rocznego - mobile (`7056:24378`), Kurs krótki <wzór> - mobile (`7056:22145`), Lista kursów krótkich - mobile (`7022:102286`).

Strony mobile mają jeszcze treść sprzed poprawek desktopu (zgodnie z decyzją z 24.11). Oceniam na nich wzorce, nie treść. W Figmie nic nie zmieniono.

## Zgodne z konwencją (zostawić)

- Logo po lewej prowadzi na stronę główną, menu w poziomie, główny przycisk „Zapisz się” w prawym górnym rogu. Na mobile hamburger po prawej.
- Nagłówek przypięty przy przewijaniu. Na mobile dolny pasek z ceną i „Zapisz się”, jak przycisk „Do koszyka” w sklepach.
- Okruszki nad H1, potem H1, krótki opis, cena i dwa przyciski (zapis i program).
- Pasek kluczowych parametrów z ikonami (godziny, forma, dyplom).
- Menu kotwic pod hero: na desktopie pasek, na mobile przewijane zakładki.
- Program jako akordeon modułów z liczbą godzin, FAQ jako akordeon.
- Formularz: etykiety nad polami, zgoda na dole, jedno pole na wiersz.
- Stopka z kolumnami linków, danymi kontaktowymi i linkami prawnymi na dole. Na mobile grupy zwijane.
- Lista kursów: filtry jako chipy, karta z ikoną, kategorią, tytułem, opisem i parametrami.

## Łamie konwencję

### P1 — użytkownik dostaje złą informację

| # | Gdzie | Co jest | Czego oczekuje użytkownik | Poprawka |
|---|---|---|---|---|
| 1 | Kurs krótki, desktop, hero | „Nabór na kursy roczne do 30 września” i „739 zł / miesiąc, 11 rat, 8 129 zł (200 godz.)”, choć kurs kosztuje 870 zł i trwa 16 godz. Przyczyna: odznaka i blok ceny są w komponencie `Section / Hero` (Type=Course), więc kurs krótki je dziedziczy | Cena i termin tego kursu, który ogląda | Cenę i odznakę ustawić jako właściwości komponentu (tekst i `show-price`). Na kursie krótkim wpisać „870 zł brutto · 16 godz.” i najbliższy termin |
| 2 | Lista kursów krótkich, desktop i mobile | Na każdej karcie „Zapytaj o termin”. Jest filtr „Najbliższe”, a na mobile przycisk „Zobacz najbliższe terminy”, ale żadna karta nie ma daty ani ceny | Na liście kursów: najbliższy termin i cena na karcie, a filtr „Najbliższe” sortuje po dacie | Dodać do karty wiersz „Najbliższy termin: 12–14.12” i cenę. Gdy termin nie jest znany, zostawić „Zapytaj o termin” tylko na tej karcie |

### P2 — utrudnia decyzję albo myli

| # | Gdzie | Co jest | Czego oczekuje użytkownik | Poprawka |
|---|---|---|---|---|
| 3 | Okruszki, wszystkie strony | Linki są czarne, a bieżąca strona magentowa (wygląda na link) | Linki w kolorze linku, bieżąca strona zwykłym tekstem, nieklikalna | Odwrócić kolory w komponencie `Breadcrumb` |
| 4 | Cennik, kurs roczny i krótki | Dwie równe karty obok siebie: cena oraz „Sprawdź dofinansowanie” dużym nagłówkiem z przyciskiem | Dwie karty obok siebie to dwa plany cenowe do porównania | Dofinansowanie jako pasek pod kartą ceny albo karta w innym stylu (bez dużego nagłówka w miejscu ceny) |
| 5 | Kontakt, kurs roczny | Główny przycisk „Pokaż numer telefonu” | Numer widoczny od razu jako link do dzwonienia. Ukrywanie numeru to wzorzec z serwisów ogłoszeniowych | Numer jako link `tel:`, bez przycisku |
| 6 | Stopka mobile | Zwijane grupy „Kursy” i „Zapisy” mają tę samą strzałkę „›” co zwykłe linki | „›” prowadzi na inną stronę. Grupa zwijana ma „⌄” albo „+” | W grupach zwijanych strzałka w dół, obracana po otwarciu |
| 7 | Kurs krótki: przyciski | Desktop: „Zapisz się na kurs”. Mobile: „Zapytaj o termin” w hero i cenniku, a „Zapisz się” w pasku | Ta sama akcja ma tę samą nazwę na każdym urządzeniu | Jedna nazwa. „Zapisz się” prowadzi do wyboru terminu |
| 8 | Lista kursów, mobile | Paginacja „‹ 1/3 ›” w okrągłych przyciskach | Okrągłe strzałki z licznikiem to karuzela (przesuwanie). Na listach są numery stron albo „Pokaż więcej” | Numery stron „1 2 3” albo przycisk „Pokaż więcej (6 z 21)” |

### P3 — porządki

| # | Gdzie | Co jest | Poprawka |
|---|---|---|---|
| 9 | Lista kursów | Klikalny jest tylko link „Zobacz program ›” w rogu karty | Cała karta jako link (w prototypie: interakcja na karcie) |
| 10 | Lista kursów | Filtr „Web design”, a znacznik na karcie „Web i UX” | Ta sama nazwa w filtrze i na karcie |
| 11 | Lista kursów | Okruszki „Lista kursów krótkich”, a H1 i menu „Kursy krótkie” | Okruszek = nazwa strony: „Kursy krótkie” |
| 12 | Stopka desktop | Strzałka „›” przy każdym linku | Zwykłe linki tekstowe, bez strzałek |
| 13 | Kurs krótki, cennik desktop | Dwa przyciski główne obok siebie: „Zapisz się na kurs” i „Zapytaj o pomoc w dofinansowaniu” | Drugi jako `secondary`, jak na kursie rocznym |
| 14 | Kurs krótki, mobile, hero | Przycisk „- Zobacz program” (myślnik na początku) | „Zobacz program” |

## Kolejność

1. Punkt 1: błędna cena na kursie krótkim, poprawka w komponencie hero.
2. Punkt 2: termin i cena na kartach listy. Wymaga danych o terminach od szkoły.
3. Punkty 3–8, potem P3.

## Źródło oceny

Wtyczka `ui-ux-pro-max` jest zainstalowana bez skryptu wyszukiwania i bazy reguł (jest tylko `SKILL.md`). Ocena opiera się na jej tabeli priorytetów (nawigacja, interakcja, formularze) i na znanych konwencjach, nie na wynikach z bazy.
