# Copy deck: Publishing School (makiety lo-fi)

Type: living
Status: in review

Teksty zamiast lorem ipsum dla wszystkich makiet. Fakty (ceny, godziny, terminy, nazwiska, adresy) pochodzą z publishingschool.pl, stan na 15.09.2026. Teksty marketingowe są napisane od nowa, nie skopiowane ze strony. Makieta zakłada, że dziś jest 1 lipca 2026: terminy kursów krótkich leżą w najbliższych tygodniach, nabór na kursy roczne 2026/2027 trwa do 30 września (decyzja z 28.11.2026).

**Odbiorca:** dorosły, 25–50 lat, pracuje albo szuka pracy, chce zdobyć konkretną umiejętność lub zmienić zawód. Boi się, że „nie da rady”, że „to za drogo” i że straci czas.
**Ton:** rzeczowy, ciepły, konkretny. Mówimy „Ty”, bez żargonu i wykrzykników. Obietnice tylko takie, które da się sprawdzić.

**Teksty podstron desktop (30.11.2026):** Kurs krótki, Rekrutacja, Dofinansowanie, Dla firm, O nas, Lista kursów, Kontakt, Galeria i Kadra mają w makiecie teksty z [plans/2026-11-29-teksty-podstron-desktop.md](../plans/2026-11-29-teksty-podstron-desktop.md). Tam, gdzie różnią się od sekcji poniżej, obowiązuje tamten plik.

---

## Ustalenia do makiet (15.09.2026)

| # | Temat | Decyzja |
|---|---|---|
| 1 | Kursy roczne | **Szkoła prowadzi nabór na kursy roczne.** Zostają na stronie głównej, w menu i w Szablonie A |
| 2 | Godziny | Sekretariat **pon–pt 12:30–18:30**, telefon **codziennie 9:00–20:00**. Wpisane w stopce, kontakcie i na „Jak się zapisać” |
| 3 | Staż szkoły | **28 lat** (od 1998 roku) |
| 4 | Zapis | Dwie ścieżki. **Kurs roczny:** 4 kroki (formularz → dokumenty ze zdjęciami → rozmowa wstępna → opłata startowa na 1. zajęciach). **Kurs krótki:** 3 kroki, bez zdjęć, opłata z góry |

---

## Stałe elementy

**Nazwa:** Publishing School, Szkoła Grafiki Komputerowej
**Telefony:** +48 504 068 626 · +48 12 411 65 66 (codziennie 9:00–20:00)
**E-mail:** sekretariat@publishingschool.pl
**Adres:** ul. Kosynierów 15B, II piętro, 31-572 Kraków
**Sekretariat na miejscu:** pon–pt, 12:30–18:30

**Główny przycisk w nagłówku:** Zapisz się
**Pasek B2B w stopce:** Szkolisz zespół? Zobacz ofertę dla firm · przycisk **Dla firm**
**NIP:** 675-178-63-00 · **REGON:** 388971036 (podane przez właściciela 28.11.2026)
**Copyright (stopka desktop i mobile):** © 2026 Publishing School · NIP 675-178-63-00 · REGON 388971036 · Rejestr Szkół i Placówek Oświatowych nr 277460
**Godziny w stopce:** Sekretariat: pon–pt, 12:30–18:30 / Telefon: codziennie 9:00–20:00 (dwie linie)

---

## Formularz kontaktowy i zgłoszeniowy (`Contact form`, 29.11.2026)

Jeden komponent na całą stronę (`7518:20900`), treść zależy od kontekstu (`type`). W sekcjach `Section / Contact` formularz jest instancją bez własnego nagłówka; tytuł i lead daje sekcja. Kod: `app/components/contact-form.tsx` (na razie tylko typ general). Słowo kluczowe typu powtarza się w tytule, przycisku, zgodzie i potwierdzeniu: general „wiadomość”, kursy „zgłoszenie”, business „zapytanie”. Pola oznaczamy tylko jako opcjonalne; podpowiedzi zaczynają się od „np.”.

| | general (Kontakt, Home, lista kursów, Rekrutacja, Dofinansowanie) | course-annual | course-short | business (Dla firm) |
|---|---|---|---|---|
| Tytuł | Napisz do nas | Zapisz się na kurs roczny | Zapisz się na kurs krótki | Zamów wycenę szkolenia dla zespołu |
| Lead | Odpowiemy na pytania o kursy, terminy i dofinansowanie. | Wyślij zgłoszenie, a sekretariat umówi z Tobą rozmowę wstępną online. Opłatę wnosisz dopiero po przyjęciu. | Po wysłaniu dostaniesz e-mail z potwierdzeniem i informacją o wpłacie. | Opisz krótko, czego ma się nauczyć zespół. Na tej podstawie przygotujemy program i wycenę. |
| Pola | Imię i nazwisko · Firma (opcjonalnie) · E-mail · Telefon (opcjonalnie) „Podaj, jeśli wolisz rozmowę telefoniczną.” · Wiadomość „np. Który kurs wybrać na początek?” | Kurs (tylko do odczytu) · Imię i nazwisko · Firma (opcjonalnie) · E-mail · Telefon „Zadzwonimy, żeby umówić rozmowę wstępną.” · Pytanie (opcjonalnie) „np. Czy mogę płacić w ratach?” | Kurs · Termin · Imię i nazwisko · Firma (opcjonalnie) · E-mail · Telefon (opcjonalnie) „Podaj, jeśli wolisz rozmowę telefoniczną.” · Dodatkowe informacje (opcjonalnie) „np. Proszę o fakturę na firmę.” | Temat szkolenia · Potrzeby zespołu „np. skład katalogów w InDesignie albo grafiki do kampanii” · Orientacyjna liczba osób (opcjonalnie) · Firma (opcjonalnie) · E-mail · Telefon (opcjonalnie) |
| Pole Firma (wszystkie typy) | Firma (opcjonalnie) · „np. Przykładowa sp. z o.o.” · podpowiedź „Podaj nazwę firmy, jeśli pytasz o szkolenie zespołu lub potrzebujesz faktury na firmę.” | | | |
| Przycisk | Wyślij wiadomość | Wyślij zgłoszenie | Wyślij zgłoszenie | Wyślij zapytanie o wycenę |
| Notka | Telefon odbieramy codziennie od 9:00 do 20:00. (w `Section / Contact` wyłączona, bo godziny są w leadzie) | Następny krok: 2 zdjęcia legitymacyjne wyślesz mailem. | Miejsce jest Twoje, gdy opłacisz kurs. | Zapytanie nie zobowiązuje do zamówienia szkolenia. |
| Potwierdzenie | Dziękujemy za wiadomość · Potwierdzenie wysłaliśmy na Twój e-mail. Jeśli sprawa jest pilna, zadzwoń: +48 504 068 626, codziennie od 9:00 do 20:00. | Dziękujemy za zgłoszenie · Potwierdzenie wysłaliśmy na Twój e-mail. Teraz wyślij 2 zdjęcia legitymacyjne na adres z potwierdzenia. Potem sekretariat zadzwoni, żeby umówić rozmowę wstępną online. | Dziękujemy za zgłoszenie · Potwierdzenie i informację o wpłacie wysłaliśmy na Twój e-mail. Miejsce jest Twoje, gdy opłacisz kurs. | Dziękujemy za zapytanie · Potwierdzenie wysłaliśmy na Twój e-mail. Skontaktujemy się w sprawie potrzeb zespołu i szczegółów szkolenia. |
| Cel w zgodzie | odpowiedzi na wiadomość | przeprowadzenia rekrutacji i kontaktu w jej sprawie | obsługi zgłoszenia na kurs | przygotowania wyceny szkolenia |

**Zgoda (wzór):** Wyrażam zgodę na przetwarzanie moich danych osobowych przez Publishing School w celu {cel}. Szczegóły w polityce prywatności. Zatwierdzone przez właściciela 29.11.2026 („rodo jest ok”).

**Komunikaty walidacji (pod polem):** Wpisz imię i nazwisko. · Wpisz adres e-mail w formacie nazwa@domena.pl. · Wpisz numer telefonu, np. 600 100 200. · Napisz, w czym możemy pomóc. · Wybierz termin kursu. · Wybierz temat szkolenia. · Opisz krótko, czego ma się nauczyć zespół. · Wpisz liczbę, np. 8. · Zaznacz zgodę. Bez niej nie możemy {odpowiedzieć na wiadomość / przyjąć zgłoszenia / przygotować wyceny}.
**Podsumowanie błędów (na górze; w kodzie fokus po wysłaniu):** Uzupełnij lub popraw: {lista pól}. Lista zawiera tylko brakujące wymagane pola i zgodę. Po poprawieniu wszystkich pozycji: „Formularz jest gotowy do wysłania.”
**Wysyłanie:** przycisk nieaktywny, „Wysyłanie…”.
**Błąd wysyłki:** Nie udało się wysłać formularza. Twoje dane zostały w polach. Spróbuj ponownie albo zadzwoń: +48 504 068 626.
**Przycisk po błędzie wysyłki:** Wyślij ponownie.
**Warunek wdrożenia:** potwierdzenia zakładają automatyczny e-mail (course-annual: adres do wysłania zdjęć; course-short: informacja o wpłacie). Dziś `kontakt/actions.ts` niczego nie wysyła (TODO dostawca poczty).

**Prototyp Figma (30.11.2026, po akceptacji właściciela):** kliknięcie pola wstawia przykładowe dane; listy wyboru i zgoda są interaktywne. Zachowano kolejność, wymagane i opcjonalne pola oraz treść zgód. Test obejmuje pusty formularz, poprawne wysłanie oraz awarię i ponowienie z zachowaniem danych. To symulacja bez swobodnego wpisywania tekstu, walidacji dowolnego adresu e-mail i wysyłania wiadomości. Szczegóły: [design-system.md, 14.16](../design-system/design-system.md#1416-prototyp-contact-form-2026-11-30).

---

## Strona główna

**Kolejność sekcji (29.11.2026, desktop w Figmie):** hero → pasek faktów → kursy roczne → dofinansowanie → kursy krótkie → „Kurs w Twoim terminie” → o szkole → opinie → formularz „Zapytaj o kurs” `#kontakt`. Poza naborem kursy krótkie przed kursami rocznymi.

### hero
**Badge (nabór otwarty):** Nabór na kursy roczne 2026/2027 trwa
**Badge (nabór zamknięty):** Nabór 2026/2027 zakończony · zapisz się na listę na kolejny rok
**H1:** Zostań grafikiem. Od podstaw do portfolio
**Lead:** Kursy roczne przygotowują do pracy w grafice 3D, DTP, web designie i reklamie. Uczysz się w weekendy, online albo w Krakowie, u praktyków, którzy pracują w zawodzie.
**CTA 1:** Zobacz kursy roczne
**CTA 2:** Przeglądaj kursy krótkie

| Wariant | H1 | Ton | Kiedy użyć |
|---|---|---|---|
| A (zalecany) | Zostań grafikiem. Od podstaw do portfolio | O zmianie zawodu | W czasie naboru na kursy roczne |
| B | 28 lat uczymy grafiki, której potrzebuje rynek | Budujący zaufanie | Gdy liczy się doświadczenie szkoły |
| C | Naucz się grafiki, której potrzebujesz w pracy | Rzeczowy, o umiejętności | Poza naborem, gdy w centrum są kursy krótkie |

### course-type-router (kursy roczne)
**Badge:** Kursy roczne
**H2:** Zmień zawód i zdobądź portfolio
**Lead:** Kurs roczny to pełne przygotowanie do pracy. Zaczynasz od podstaw, kończysz z portfolio i dwujęzycznym dyplomem z hologramem.

| Karta | Opis | Meta |
|---|---|---|
| Grafika 3D | Modelowanie, animacja i wizualizacje w Blenderze, Mayi i 3ds Max. | Weekendy · online / Kraków |
| Web Designer UI/UX | Badania z użytkownikami, projekt interfejsu w Figmie i strony www. | Weekendy · online / Kraków |
| Grafika DTP | Skład publikacji, typografia i przygotowanie plików do druku. | Weekendy · online / Kraków |
| Graphic Designer | Identyfikacja wizualna i reklama do internetu i druku. | Weekendy · online / Kraków |

**CTA karty:** Zobacz program

### stat-bar
| Etykieta | Wartość |
|---|---|
| Doświadczenie | 28 lat, od 1998 roku |
| Wyróżnienie | Orły Edukacji 2019–2025 |
| Status słuchacza | Honorowany przez ZUS, KRUS i urzędy pracy |
| Rejestr MEN | Nr 277460 |

Liczby absolwentów nie ma na stronie szkoły. Nie wpisuj jej, dopóki szkoła jej nie poda.

### short-courses-band
**Badge:** Kursy krótkie
**H2:** Jedna umiejętność, kilka dni nauki
**Lead:** Nie musisz zapisywać się na cały rok. Wybierz program albo narzędzie i zacznij w najbliższy weekend.

| Karta | Tytuł | Opis | CTA |
|---|---|---|---|
| 1 | Kurs w Twoim terminie | Ustal harmonogram dla siebie albo zespołu, bez czekania na start grupy. | Ustal termin |
| 2 | Najbliższe terminy | Grupy z potwierdzoną datą startu. Zapisujesz się na konkretny dzień. | Sprawdź wolne miejsca |
| 3 | Katalog kursów | Ponad 30 tematów: od Canvy po Blendera. | Zobacz katalog |

**Lista terminów (flaga CMS):**
- 18–25.07 · **Blender 3D od podstaw** · 14 h · online · 880 zł
- 17–28.10 · **InDesign dla początkujących** · 14 h · online · 760 zł
- 02–05.10 · **Photoshop dla początkujących** · online

### funding-and-enrollment
**Badge:** Finansowanie nauki
**H2:** Nie musisz płacić z własnej kieszeni
**Lead:** Kurs może sfinansować urząd pracy, KFS, pracodawca albo nieoprocentowana pożyczka. Pomożemy wybrać źródło.
**CTA:** Sprawdź możliwe dofinansowania
**Zastrzeżenie:** Informacje ogólne, nie stanowią porady prawnej ani finansowej.

| Pozycja akordeonu | Treść |
|---|---|
| Urząd pracy | Jeśli jesteś osobą bezrobotną lub szukasz pracy, możesz dostać dofinansowanie albo bon szkoleniowy. Zapytaj w swoim urzędzie pracy o skierowanie. |
| Krajowy Fundusz Szkoleniowy (KFS) | Pracodawca może sfinansować szkolenie pracowników ze środków KFS. Wniosek składa firma w urzędzie pracy. |
| Nieoprocentowana pożyczka | Pożyczka na kształcenie dla każdego, kto podnosi kwalifikacje. Część kwoty może zostać umorzona. |

### school-intro
**Badge:** O szkole
**H2:** Uczymy praktycznie, od pierwszych zajęć
**Treść:** Od 1998 roku przygotowujemy do pracy w zawodach graficznych. Nie prowadzimy wykładów: na każdych zajęciach pracujesz w programie nad konkretnym projektem. Uczą graficy, projektanci, programiści i poligrafowie, którzy na co dzień robią to, czego uczą.
**Link:** Poznaj szkołę

### final-cta
**H2:** Twoja nowa umiejętność zaczyna się tutaj
**Lead:** Wybierz kurs albo zapytaj sekretariat, który będzie dla Ciebie najlepszy.
**Linia z telefonem:** Masz pytania? Zadzwoń: +48 504 068 626
**CTA 1:** Zobacz kursy · **CTA 2:** Zadaj pytanie

### Teksty wpisane w makietę Home (29.11.2026, desktop)
Ramka `6511:50398`. Przepisane według website-copywriting i UX writing; układ i komponenty bez zmian. Źródło faktów: publishingschool.pl, odczyt 29.11.2026 (strona główna, 4 strony kierunków, Najbliższe kursy, Dofinansowania, Rekrutacja, O szkole). Zastępuje wersję z 28.11 (niżej) tam, gdzie się różnią. Mobile (`6999:87331`) ma jeszcze wersję z 28.11. Decyzje: [decisions.md](../decisions.md), wiersze z 29.11.

| Sekcja | Tekst | Źródło |
|---|---|---|
| Hero, lead | Kurs roczny przygotowuje do pracy w grafice 3D, DTP, web designie albo reklamie. Kurs krótki to kilka dni nauki jednego programu, np. Photoshopa albo Blendera. Zajęcia są w weekendy, na żywo, z praktykami z branży. | 4 kierunki; „przygotowujemy do wykonywania zawodów”; kursy krótkie 3–5 dni; „weekendowo”; „uczą wyłącznie doświadczeni praktycy” |
| Hero, pod przyciskami | Nie wiesz, który kurs wybrać? Zadzwoń: +48 504 068 626, od 9:00 do 20:00. | kontakt codziennie 9:00–20:00 |
| Pasek faktów, Orły Edukacji | 7 lat z rzędu, od 2019 roku | O szkole: lata 2019–2025 |
| Kursy roczne, lead | Nauka trwa od końca września do końca czerwca. Na ostatnich zajęciach przygotowujesz portfolio. | O szkole; ostatni moduł programów |
| Karta Grafika 3D (też O nas, Rekrutacja i mobile „Jak się zapisać”; zmiana z 30.11) | Wizualizacje i animacje do gier, filmu i architektury. Pracujesz w programach Blender, Maya, ZBrush, Unity i After Effects. | strona główna; moduły kierunku |
| Karta Grafika DTP | Przygotowujesz publikacje do druku w InDesignie, Photoshopie i Illustratorze. Poznajesz techniki drukowania i składasz własny katalog. | moduły kierunku, „autorski katalog” |
| Karta Graphic Designer | Reklama do internetu i druku w Photoshopie, Illustratorze i InDesignie. Do tego copywriting z AI, film w After Effects i pakiet do social mediów. | moduły kierunku |
| Karta Web Designer UI/UX | bez zmian | |
| Dofinansowanie, H2 | Nie zawsze płacisz z własnej kieszeni | o dofinansowaniu decyduje urząd albo pracodawca |
| Dofinansowanie, lead | Szkoła jest w Rejestrze Instytucji Szkoleniowych WUP w Krakowie, co ułatwia uzyskanie dofinansowania. Kurs roczny możesz też opłacić w 11 ratach 0%. | strona główna (wpis RIS nr 2.12/00188/2021); strony kierunków |
| Karta Urząd pracy | Osoby bezrobotne i szukające pracy mogą dostać dofinansowanie albo bon szkoleniowy. O skierowanie zapytaj w swoim urzędzie pracy. | Dofinansowania (wersja węższa, decyzja 29.11) |
| Karta KFS | Dofinansowanie dla pracowników. Wniosek o środki z KFS składa pracodawca w urzędzie pracy. | Dofinansowania |
| Karta Pożyczka | Nieoprocentowana pożyczka na naukę, której część może zostać umorzona. Udzielają jej ARR Starachowice i Fundacja Fundusz Współpracy. | Dofinansowania |
| Karta Pracodawca | Firma może pokryć cały koszt kursu albo jego część. Jeśli prowadzisz działalność, opłatę za kurs wliczysz w koszty firmy. | Dofinansowania |
| Kursy krótkie, H2 | Jeden program albo temat, kilka dni nauki | był tekst zastępczy „title kursy krotkie” |
| Karta Wszystkie kursy krótkie | 30 kursów w czterech działach: web design, grafika i marketing, DTP i druk, grafika 3D. Przy każdym sprawdzisz program, terminy i cenę. | menu „Kursy krótkie” (30 kursów, decyzja 24.11); działy z site-map.md |
| O szkole, 3 punkty | Uczą doświadczeni praktycy: graficy, programiści, poligrafowie i projektanci. · Programy uwzględniają wymagania pracodawców. · Dyplom kursu rocznego jest polsko-angielski, z hologramem, i nie wymaga tłumaczenia przysięgłego. | O szkole |
| Opinie, ocena | 5,0 ★★★★★ (109 opinii) | decyzja 29.11, ta sama ocena co w kontakcie |
| Kontakt, lead | Masz pytanie o termin, program, raty lub dofinansowanie? Napisz albo zadzwoń. Telefon odbieramy codziennie od 9:00 do 20:00. | kontakt codziennie 9:00–20:00 |
| Kontakt, pole Kurs / Pytanie | Graphic Designer (kurs roczny) / Np. który kurs wybrać na początek | |
| Kontakt, zgoda | Wyrażam zgodę na przetwarzanie danych osobowych przez Publishing School w celu odpowiedzi na moje pytanie oraz kontaktu telefonicznego/mailowego zgodnie z polityką prywatności. | zastąpione 29.11: Home ma teraz `Contact form` (general) i jego zgodę |

Bez zmian: H1, plakietki i przyciski hero, „Kurs w Twoim terminie” (decyzja 29.11), nagłówek i opis O szkole, opinie słuchaczy. Ze źródła celowo nie przeniesiono haseł z kart („Wybieraj, konkurencja nie śpi!”), „27 lat” ani listy wpisów z bloga.

**Rozbieżność ze źródłem:** publishingschool.pl podaje 29.11, że w roku 2026/27 kursów rocznych nie ma. Makieta pokazuje trwający nabór, zgodnie z decyzją właściciela (wariant A).

### Teksty wpisane w makietę Home (28.11.2026, desktop i mobile)
Źródło faktów: publishingschool.pl (strona główna i 4 strony kursów rocznych, odczyt 28.11.2026) oraz ten copy-deck. Zastępuje wcześniejsze wersje sekcji poniżej tam, gdzie się różnią.

| Sekcja | Tekst |
|---|---|
| Pasek faktów (4 pozycje) | 28 lat — Uczymy grafiki od 1998 roku · Orły Edukacji — Wyróżnienie 2019–2025 · Status słuchacza — Honorują go ZUS, KRUS i urzędy pracy · 11 rat 0% — Płatność za kurs roczny |
| Kursy roczne, H2 | Zmień zawód i zdobądź portfolio |
| Kursy roczne, lead | Każdy kierunek to 200 godzin praktyki w programach: zajęcia w soboty i niedziele, dwa razy w miesiącu, online na żywo albo w Krakowie. Uczysz się od podstaw do własnego portfolio. |
| Karta Grafika 3D | Modelujesz i animujesz w Blenderze, Mayi i ZBrushu, tworzysz modele do gier w Unity, a postprodukcję robisz w After Effects. Kończysz z portfolio. |
| Nazwy kierunków | Grafika 3D · Web Designer UI/UX · Grafika DTP · Graphic Designer (nie „UI/UX Web Designer”, nie „Grafik reklamy”) |
| Kursy krótkie, karta 1 | Grafika 3D · Blender 3D od podstaw · Od pierwszego uruchomienia programu do gotowego renderu własnej sceny 3D. · 18, 19 i 25.07.2026 · 14 godz. · Online na żywo |
| Kursy krótkie, karta katalogu | Ponad 30 tematów, od Canvy po Blendera `[Figma: jeszcze „Unreal Engine 5”]`. W każdej ofercie sprawdzisz program, czas trwania, formę nauki i cenę. |
| CTA „Kurs w Twoim terminie” (desktop) | Przyciski: Ustal termin kursu · Szkolenie dla zespołu |
| O szkole, 3. punkt | Po kursie rocznym dostajesz polsko-angielski dyplom z suplementem. |
| Dofinansowanie, H2 / lead | Nie musisz płacić z własnej kieszeni / Kurs może sfinansować urząd pracy, pracodawca, KFS albo nieoprocentowana pożyczka. Kurs roczny możesz też rozłożyć na 11 rat 0%. Pomożemy wybrać źródło. |
| Dofinansowanie, karty | Urząd pracy: Jeśli nie pracujesz albo szukasz pracy, możesz dostać dofinansowanie lub bon szkoleniowy. Do wniosku przygotujemy ofertę kursu. · KFS: Pracodawca składa wniosek o środki z KFS w urzędzie pracy. Ty wybierasz kurs, my przygotowujemy ofertę. · Pożyczka: Nieoprocentowana pożyczka dla każdego, kto podnosi kwalifikacje. Część kwoty może zostać umorzona. · Pracodawca: Firma może pokryć cały koszt kursu albo jego część. Wystawimy ofertę potrzebną do decyzji. |
| Opinie, lead | Tak o zajęciach piszą słuchacze kursów rocznych i krótkich. |
| Formularz „Zapytaj o kurs” (desktop) | Pole „Firma (opcjonalnie)”, podpowiedź „np. Przykładowa sp. z o.o.”; Temat: „Termin, raty lub dofinansowanie”; przycisk „Wyślij pytanie” |
| Stopka (wariant new-desktop) | Publishing School, Szkoła Grafiki Komputerowej w Krakowie. Od 1998 roku uczymy grafiki praktycznie, na kursach rocznych i krótkich, online i stacjonarnie. Dane szkoły: Rejestr Szkół i Placówek Oświatowych nr 277460 · RIS WUP Kraków nr 2.12/00188/2021 · Orły Edukacji 2019–2025 |

**Ocena:** 29.11 właściciel ustalił jedną wartość, 5,0 ★ · 109 opinii (na Home desktop już wpisana). Hero mobile ma jeszcze „4,9 ★ (ponad 280 opinii)”. Strona szkoły pisze „Już od 27 lat”; w makiecie zostaje „28 lat, od 1998 roku” zgodnie z ustaleniem z 15.09. NIP i REGON podał właściciel 28.11.2026 (sekcja „Stałe elementy”).

---

## Menu (mega menu)

| Grupa | Pozycja | Opis | Link |
|---|---|---|---|
| Kursy roczne | Grafika 3D | Modelowanie, animacja, wizualizacje | `/grafika-3d/` |
| | Web Designer UI/UX | Badania UX, Figma, strony www | `/web-design/` |
| | Grafika DTP | Skład i przygotowanie do druku | `/poligrafia-dtp/` |
| | Graphic Designer | Identyfikacja i reklama | `/grafika-reklamowa/` |
| Kursy krótkie | Web design | Webflow, WordPress, UI, UX | `/kursy-krotkie/#web-design` |
| | Grafika i marketing | Photoshop, Illustrator, Canva, animacja, marketing | `/kursy-krotkie/#grafika-i-marketing` |
| | DTP i druk | InDesign, typografia, barwa, druk | `/kursy-krotkie/#dtp-i-druk` |
| | Grafika 3D | Blender, Mudbox | `/kursy-krotkie/#grafika-3d` |
| | Wszystkie kursy krótkie | 30 kursów | `/kursy-krotkie/` |
| Zapisy | Jak się zapisać | Kurs roczny i kurs krótki krok po kroku | `/rekrutacja/` |
| | Dofinansowanie | Urząd pracy, KFS, pożyczka | `/dofinansowania/` |
| O nas | O szkole | 28 lat doświadczenia | `/o-szkole/` |
| | Kadra | Kto prowadzi zajęcia | `/kadra/` |
| | Prace absolwentów | Galeria portfolio | `/prace-absolwentow/` |

Układ i linki jak w [mapie strony](../architecture/site-map.md) §3. Usunięte 28.11.2026: „Najbliższe terminy”, „Kurs w Twoim terminie” i dawne 6 kategorii z „Wideo i gry” (kursu Unreal Engine 5 nie ma w ofercie szkoły).

**Pasek promocyjny w menu:** Nabór na kursy roczne 2026/2027 trwa · nie wiesz, który kierunek wybrać? · **Zapytaj sekretariat**

---

## Katalog kursów krótkich

**Okruszki:** Strona główna › Kursy krótkie

### hero: wszystkie
**H1:** Kursy krótkie
**Lead:** Jeden temat, kilka dni nauki, certyfikat na koniec. Wybierz kategorię i znajdź najbliższy termin.

### sekcje kategorii
Cztery kategorie z [mapy strony](../architecture/site-map.md), każda to sekcja katalogu z kotwicą. W Figmie te same teksty są w hero po wyborze filtra.

| Kategoria | Kotwica | H2 | Lead |
|---|---|---|---|
| Web design | `#web-design` | Kursy web design | Strona w Webflow albo WordPressie, projekt interfejsu i badania z użytkownikami. |
| Grafika i marketing | `#grafika-i-marketing` | Kursy grafiki i marketingu | Photoshop, Illustrator i Canva, identyfikacja wizualna, animacja i montaż, teksty i podstawy marketingu. |
| DTP i druk | `#dtp-i-druk` | Kursy DTP i przygotowania do druku | InDesign, typografia, barwa, materiały i techniki druku: pliki, które drukarnia przyjmie bez poprawek. |
| Grafika 3D | `#grafika-3d` | Kursy grafiki 3D | Modelowanie i animacja w Blenderze, rzeźbienie postaci w Mudboxie. |

**Licznik wyników:** {n} kursów · 1 kurs · 2–4 kursy · 5+ kursów (polska odmiana)
**Sortowanie:** Najbliższy termin · Nazwa A–Z

### karta kursu
**Kategoria:** Grafika 3D
**Nazwa:** Blender 3D od podstaw
**Najbliższy termin:** 18.07.2026
**Cena:** 880 zł
**CTA:** Zobacz szczegóły
**Brak terminu:** Termin wkrótce · przycisk **Zapytaj o termin**

### pusty stan
**Tekst:** W tej kategorii nie ma teraz otwartych terminów. Możemy zorganizować kurs dla Ciebie albo Twojego zespołu.
**CTA:** Zapytaj o termin · **Link:** Pokaż wszystkie kursy

### funding-strip
Kurs krótki możesz sfinansować z KFS albo przez urząd pracy. **Sprawdź możliwe dofinansowania ›**

### about
**H2:** Uczysz się u praktyków
**Treść:** Każdy kurs prowadzi specjalista, który pracuje w zawodzie. Zajęcia są w weekendy, online albo w Krakowie, a na koniec dostajesz certyfikat z hologramem szkoły.
**Fakty:** 28 lat doświadczenia · Orły Edukacji 2019–2025 · Certyfikat z hologramem

### cta-final
**H2:** Nie wiesz, który kurs wybrać?
**Lead:** Opowiedz, co chcesz robić, a sekretariat podpowie kurs i poziom.
**CTA 1:** Zadaj pytanie · **CTA 2:** Zamów kurs w swoim terminie

---

## Kurs krótki (Szablon B), przykład: Blender 3D od podstaw

**Adres:** `/kursy-krotkie/blender-3d-od-podstaw/` (dawniej `/kurs-blender-3d-od-podstaw/`, 301)
**Okruszki:** Strona główna › Kursy krótkie › Blender 3D od podstaw

### hero-course
**Badge:** Grafika 3D
**H1:** Blender 3D od podstaw
**Lead:** Poznasz Blendera od pierwszego uruchomienia do gotowego renderu. Wymodelujesz, oteksturujesz i oświetlisz własną scenę, a na koniec przygotujesz ją do portfolio.
**Chipsy terminu:** 17–24.10.2026 · Online
**CTA:** Zapisz się na kurs

### course-facts
| Tryb | Czas trwania | Cena | Poziom | Termin |
|---|---|---|---|---|
| Online | 14 h | 880 zł | Od podstaw | 18, 19 i 25.07 |

### dla-kogo
| Tytuł | Opis |
|---|---|
| Zaczynasz od zera | Nie potrzebujesz doświadczenia w grafice 3D. |
| Chcesz pokazać produkt w 3D | Wizualizacje do sklepu, social mediów albo prezentacji. |
| Myślisz o pracy grafika 3D | Kurs to pierwszy krok i pierwsza praca w portfolio. |

### program
| Moduł | Treść |
|---|---|
| Moduł 1 · Interfejs i modelowanie | Poruszanie się po programie i modelowanie low poly. |
| Moduł 2 · Materiały i światło | Teksturowanie, shadery i oświetlenie sceny. |
| Moduł 3 · Kamera i render | Ustawienie kamery, parametry renderu i finalizacja pracy. |

### harmonogram
Sobota 18.07 i 25.07, godz. 9:00–13:15; niedziela 19.07, godz. 9:00–12:00. Zgłoszenia i wpłaty do 7.07.2026.

### pricing
**Cena wiodąca:** 880 zł **za cały kurs**
**Pod ceną:** 14 godzin dydaktycznych (po 45 min) · hologramowany certyfikat w języku polskim w cenie
**Link:** Kurs możesz sfinansować z KFS. Sprawdź

### kadra
**Imię:** mgr Karolina Gorączko
**Rola:** Graficzka 3D, specjalizuje się w Blenderze oraz After Effects
**Biogram:** `[do uzupełnienia przez szkołę — na publishingschool.pl jest tylko rola]`

### faq
| Pytanie | Odpowiedź |
|---|---|
| Czego potrzebuję na zajęcia? | Komputera z zainstalowanym Blenderem. Program jest darmowy. |
| Jak wyglądają zajęcia online? | Łączysz się przez Jitsi i pracujesz w programie razem z prowadzącą. Nie trzeba zakładać konta. |
| Czy dostanę zaświadczenie? | Tak. Certyfikat z hologramem szkoły wysyłamy pocztą po kursie. |
| Co jeśli termin mi nie pasuje? | Napisz do sekretariatu. Zapiszemy Cię na kolejny termin albo ustalimy indywidualny. |

### enrollment-form
**H2:** Zapisz się: Blender 3D od podstaw (zmiana z 29.11: data jest w polu Termin)
**Lead:** Po wysłaniu dostaniesz e-mail z potwierdzeniem i informacją o wpłacie.
**Pola:** Kurs · Termin · Imię i nazwisko · E-mail · Telefon (opcjonalnie) · Dodatkowe informacje (opcjonalnie)
**Zgoda:** Wyrażam zgodę na przetwarzanie moich danych osobowych przez Publishing School w celu obsługi zgłoszenia na kurs. Szczegóły w polityce prywatności.
**Przycisk:** Wyślij zgłoszenie
**Kroki przy formularzu (29.11.2026, `Section / Contact` → `Show steps`, tylko kurs krótki):** Zapis na kurs krótki w 3 krokach · 1 Wyślij zgłoszenie · 2 Opłać kurs przed startem · 3 Odbierz harmonogram e-mailem. Krok 1 ma tę samą nazwę co przycisk formularza.
**Pasek przyklejony do dołu:** Blender 3D od podstaw · 18.07 · 880 zł · **Zapisz się**

---

## Kurs roczny (Szablon A), przykład: Web Designer UI/UX

**Okruszki:** Strona główna › Kursy roczne › Web Designer UI/UX

### hero-course
**Badge:** Nabór 2026/2027 trwa · Online / Kraków
**H1:** Web Designer UI/UX
**Lead:** Nauczysz się projektować strony i aplikacje, które są wygodne dla użytkowników. Poznasz badania UX, Figmę i podstawy HTML oraz CSS. Kończysz z portfolio i dwujęzycznym dyplomem.
**CTA 1:** Zapisz się na kurs · **CTA 2:** Zobacz program

### Kolejność sekcji (pod konwersję)
1. hero z CTA → 2. **proof-bar** (parametry, cena i dowody w jednym pasku) → 3. anchor-nav → 4. dla kogo → 5. czego nauczysz się na kursie (umiejętności i programy w jednej sekcji) → 6. program → 7. ścieżki zawodowe → 8. cena i organizacja z dofinansowaniem → 9. FAQ → 10. kroki zapisu → 11. formularz zapisu.

Ustalone 29.11.2026, desktop w Figmie już w tej kolejności. Bez sekcji prowadzących: kadrę kandydat znajdzie na stronach O nas i Kadra. Prace absolwentów: decyzja otwarta (24.11). Kroki zapisu stoją tuż nad formularzem, bo krok 01 to „Wypełnij formularz poniżej”.

Zasada: najpierw to, co decyduje o kliknięciu (cena, forma, termin), zaraz potem powód, żeby uwierzyć (dowody), a dopiero dalej szczegóły i obsługa obiekcji.

### proof-bar (jeden pasek tuż pod hero)
Parametry, cena i dowody zaufania w jednym pasku, bez dzielenia na dwie sekcje.

**Górny wiersz:**
| Cena | Forma | Zjazdy | Czas trwania | Grupa |
|---|---|---|---|---|
| [kwota] zł | Online lub Kraków | Co 2 weekend | Wrzesień–czerwiec | 10–12 osób |

**Linia ceny:** Ta sama cena online i stacjonarnie. · Możliwe raty · w cenie materiały, nagrania i dyplom · **Sprawdź dofinansowanie ›**

**Dowody (jedna linia, bez opisów):** ✓ Uczymy od 1998 roku · ✓ Orły Edukacji 2019–2025 · ✓ Dyplom i zaświadczenie MEN · rejestr nr 277460 · ✓ Status słuchacza: ZUS, KRUS, urzędy pracy

Cen kursów rocznych nie ma na stronie szkoły. Zostaw pole do uzupełnienia.

### dla-kogo
| Tytuł | Opis |
|---|---|
| Chcesz zmienić zawód | Przejdziesz od zera do pierwszych projektów w portfolio. |
| Zaczynasz od podstaw | Nie potrzebujesz doświadczenia ani znajomości programów. |
| Pracujesz w pokrewnej branży | Marketing, IT, druk: poszerzysz kompetencje o UX. |

### kadra
Nie ma tej sekcji na stronie kursu rocznego (decyzja z 29.11.2026). Lista zostaje jako materiał dla strony Kadra:
dr Justyna Kraszewska-Kozik (UX designer, doktor sztuk graficznych) · lic. Mateusz Najuch (projektant aplikacji www, Figma) · inż. Mateusz Janowski (programista, HTML5 i CSS3) · mgr Joanna Gracjasz (web designer, WordPress)

### Teksty wpisane w makietę (29.11.2026, desktop `6655:56172`, przykład Web Designer UI/UX)
Źródło: publishingschool.pl/web-design/ (odczyt 29.11.2026; program oznaczony 2025/26, strona podaje, że w 2026/27 kursów rocznych nie ma; makieta pokazuje nabór, decyzja 29.11). Zastępuje wcześniejsze teksty powyżej tam, gdzie się różnią.

| Sekcja | Tekst |
|---|---|
| Hero, plakietki | Nabór 2026/2027 · do 30 września · Start: koniec września 2026 (było „Grupy do 12 osób”, bez źródła) |
| Hero, lead | Nauczysz się projektować interfejsy w Figmie i budować strony w WordPressie, Webflow oraz HTML i CSS. Z projektów z zajęć składasz portfolio web designera. |
| Hero, pod przyciskami | Opłatę wnosisz dopiero po przyjęciu, na pierwszych zajęciach. |
| Pasek faktów | 200 godz. dyd. · Od podstaw · Na żywo · Dyplom PL/EN „Suplement i zaświadczenie MEN” |
| Menu kotwic | Dla kogo · Czego się nauczysz · Program · Ścieżki zawodowe · Cena · FAQ · Jak się zapisać · Formularz (każda pozycja przewija do swojej sekcji) |
| Czego nauczysz się, opis | Program łączy projektowanie interfejsów z tworzeniem stron. Przy UX, w Figmie i w Webflow korzystasz też z narzędzi AI. Z projektów z zajęć budujesz portfolio. Karta WordPress: „strony CMS i SEO”. |
| Program, nadtytuł / H2 / pod przyciskiem | Web Designer UI/UX / Program kursu / Dokładny harmonogram zjazdów potwierdzisz w sekretariacie. |
| Moduł 1 | Proces tworzenia produktów interaktywnych z wykorzystaniem AI: wireframe, prototyp, responsive web design i mobile first. Po stronie UX: persona, mapa doświadczeń użytkownika oraz badania jakościowe i ilościowe. |
| Cena, lead | Zajęcia w soboty i niedziele, dwa razy w miesiącu, od końca września 2026 do końca czerwca 2027. Online na żywo z grupą albo w Krakowie, w tej samej cenie. |
| Cena, lista (oba stany płatności; nagłówek zmieniony 30.11) | Cena obejmuje: Naukę projektowania i tworzenia stron od podstaw. · 200 godzin praktycznych zajęć. · Pracę nad portfolio web designera. · Konsultacje i prezentację projektu w module Portfolio. · Dyplom PL/EN z suplementem i zaświadczenie MEN. · „Wystawiamy faktury dla osób prywatnych i firm.” (potwierdzone przez właściciela 29.11) |
| Cena, dofinansowanie | Osoby bezrobotne i pracujące mogą ubiegać się w WUP o zwrot kosztów nauki. Szkoła jest w Rejestrze Instytucji Szkoleniowych (nr 2.12/00188/2021). · Przycisk: Sprawdź możliwości dofinansowania · Zapytaj sekretariat: +48 504 068 626 |
| FAQ, lead | Sprawdź formę nauki, zapisy, poziom zajęć i koszt. |
| FAQ 1 | Czy kurs roczny można ukończyć online? Tak. Wybierasz formę nauki: online na żywo z grupą albo stacjonarnie w Krakowie. Cena jest ta sama. |
| FAQ 2 | Jak wyglądają zapisy na kurs roczny? Wypełniasz formularz na dole strony i wysyłasz mailem 2 zdjęcia legitymacyjne. Potem umawiasz krótką rozmowę wstępną online. Po przyjęciu, na pierwszych zajęciach, podpisujesz umowę o naukę i wnosisz opłatę startową. |
| FAQ 4, ostatnie zdanie | Dokładny harmonogram zjazdów potwierdzisz w sekretariacie. |
| Kroki zapisu | Formularz: Wypełniasz formularz zgłoszeniowy poniżej. · Zdjęcia: Wysyłasz mailem 2 zdjęcia legitymacyjne na sekretariat@publishingschool.pl. · Rozmowa wstępna (bez zmian) · Pierwsze zajęcia: Podpisujesz umowę o naukę i wnosisz opłatę startową. |
| Kontakt, lead | To pierwszy krok zapisu. Potem sekretariat umówi z Tobą rozmowę wstępną online. |

### enrollment-steps
Kroki jak w sekcji „Jak się zapisać”, ścieżka roczna. Na stronie kursu krok 01 brzmi „Wypełnij formularz poniżej” i prowadzi do `#zapis`.

---

## Jak się zapisać

Figma: desktop „Rekrutacja” `3873:19195`, mobile `7233:23208`. Tekst z 27.11.2026, zastępuje poprzednią wersję tej strony. Węzły w nawiasach to sekcje desktopu.

**Diagnoza (27.11):** strona nie pokazuje kroków zapisu. W sekcji „Jak zgłosić się na kurs?” jest FAQ skopiowane ze strony kursu: pod pytaniem „Czy dam radę?” stoi odpowiedź o KFS, a jedna pozycja to puste pole `<title> • <hours>`. Hero i lead odsyłają do „warunków przy wybranym kursie”, więc kandydat wychodzi bez odpowiedzi. Nowy tekst zaczyna od kroków i mówi wprost, kiedy się płaci.

### Hero (`Section / Hero`, `6517:69658`)
**Okruszki:** Strona główna › Jak się zapisać
**Badge:** Nabór 2026/2027 · do 30 września
**H1:** Zapis na kurs krok po kroku
**Lead:** Na kurs roczny zapisujesz się w 4 krokach, a płacisz dopiero po przyjęciu, na pierwszych zajęciach. Na kurs krótki wystarczy formularz i opłata przed startem.
**Chipsy:** Bez limitu wieku · Opłata po przyjęciu · Telefon codziennie 9:00–20:00

Warianty H1:
- **A (zalecany):** Zapis na kurs krok po kroku. Obiecuje dokładnie to, co strona daje.
- **B:** Jak się zapisać na kurs. Zgodny z menu i z tym, co ludzie wpisują w wyszukiwarkę, ale mniej konkretny.
- **C:** Zapisz się, zapłać dopiero po przyjęciu. Najmocniej rozbraja obawę „za drogo”, ale dotyczy tylko kursów rocznych.

### Kroki zapisu (zamiast pytań w `Section / Text + accordion`, `6673:47514`)
Układ: karty `Card / Step`, tak jak w sekcji kroków na stronie Dofinansowanie, z przełącznikiem „Kurs roczny · 4 kroki / Kurs krótki · 3 kroki”. Jeśli zostaje akordeon: kroki jako pozycje z numerem (`show-number`), pierwsza otwarta.

**Overline:** Zapisy
**H2:** Zapis na kurs roczny w 4 krokach
**Lead:** Formularz wypełniasz na stronie kierunku, zdjęcia wysyłasz mailem, a rozmowa odbywa się online. Opłatę wnosisz dopiero na pierwszych zajęciach, po przyjęciu.

| Krok | Tytuł | Opis |
|---|---|---|
| 01 | Wypełnij formularz | Na stronie wybranego kierunku wypełnij formularz zapisu. |
| 02 | Wyślij 2 zdjęcia | Wyślij dwie fotografie legitymacyjne na sekretariat@publishingschool.pl. |
| 03 | Porozmawiaj z nami online | Ustal mailowo albo telefonicznie termin krótkiej rozmowy przez Jitsi. Nie musisz zakładać konta. |
| 04 | Przyjdź na pierwsze zajęcia | Podpisujesz umowę o naukę i wnosisz opłatę startową. Płacisz dopiero wtedy, gdy wiesz, że jesteś na liście przyjętych. |

**Przyciski:** Wybierz kierunek (→ sekcja „Programy kierunków rocznych”) · Zadaj pytanie
**Pod przyciskami:** Nabór 2026/2027 trwa do 30 września.

Zmiana z 28.11.2026: formularz online na stronie kierunku zastępuje formularz do pobrania, którego dziś używa publishingschool.pl. `[NEED: potwierdzenie szkoły]`. Figma: ekran „Rekrutacja” (`3873:19195`, mobile `7233:23208`) ma jeszcze dawne kroki 01–02.

`[NEED: czego dotyczy rozmowa wstępna i czy może skończyć się odmową]`. Kandydaci boją się, że to egzamin; jedno zdanie o celu rozmowy w kroku 03 zdejmie tę obawę.

**H2:** Zapis na kurs krótki w 3 krokach
**Lead:** Bez zdjęć i bez rozmowy. Miejsce jest Twoje, gdy opłacisz kurs.

| Krok | Tytuł | Opis |
|---|---|---|
| 01 | Wybierz termin | Na stronie kursu wybierz termin i wypełnij formularz. Zajmie Ci to ok. 2 minut. |
| 02 | Opłać kurs | Wpłać całą kwotę przed startem, w terminie podanym przy kursie. Dopiero wtedy miejsce jest Twoje. |
| 03 | Sprawdź skrzynkę | Dostajesz e-mail z potwierdzeniem, harmonogramem i linkiem do zajęć online. |

**Przycisk:** Zobacz kursy krótkie

### Programy kierunków rocznych (`Section / Cards`, `6621:48140`)
**Overline:** Kursy roczne
**H2:** Programy kierunków rocznych
**Lead:** Każdy kierunek trwa od września do czerwca, zajęcia są co drugi weekend, online na żywo albo w Krakowie. Sprawdź program i wybierz swój.

Karty bez zmian, poza literówką w karcie Grafika 3D: „w Blenderze, Mayi i ZBrushu” (jest „Mai”).

### FAQ (`Section / Text + accordion`, `6673:96326`)
**Overline:** FAQ
**H2:** Pytania przed zapisem
**Lead:** Nie ma tu Twojego pytania? Zadzwoń, odbieramy codziennie od 9:00 do 20:00.
**Przycisk:** Zadaj pytanie
**Pod przyciskiem:** Sekretariat na miejscu: pon–pt, 12:30–18:30. Zastępuje zdanie o urzędzie pracy, które nie dotyczy zapisu.

| Pytanie | Odpowiedź |
|---|---|
| Nigdy nie projektowałem(-am). Czy dam radę? | Tak. Kursy roczne zaczynają się od podstaw i nie wymagają doświadczenia. Od pierwszych zajęć pracujesz w programie, w grupie 10–12 osób. |
| Ile płacę i kiedy? Czy są raty? | Kurs krótki opłacasz w całości przed startem. Na kursie rocznym opłatę startową wnosisz na pierwszych zajęciach, po przyjęciu, a resztę możesz rozłożyć na raty. Cena jest ta sama online i w Krakowie. `[NEED: wysokość opłaty startowej, liczba rat]` |
| Czy ktoś może zapłacić za mój kurs? | Tak. Kurs może opłacić urząd pracy, pracodawca (także ze środków KFS) albo sponsor. Możesz też wziąć nieoprocentowaną pożyczkę na kształcenie. Wszystkie możliwości opisujemy na stronie Dofinansowanie. |
| Pracuję. Czy pogodzę kurs z pracą? | Tak. Kurs roczny ma zajęcia co drugi weekend, od września do czerwca. Kurs krótki to kilka dni zajęć; daty i godziny podajemy przy każdym terminie. |
| Online czy w Krakowie, co wybrać? | W obu formach uczysz się na żywo z prowadzącym. Online łączysz się przez Jitsi, bez zakładania konta. W Krakowie zajęcia są przy ul. Kosynierów 15B. Cena jest ta sama. Nie każdy kurs krótki ma obie formy, więc sprawdź to przy terminie. |
| Jakie dokumenty są potrzebne? | Na kurs roczny: formularz na stronie kierunku i dwie fotografie legitymacyjne. Na kurs krótki wystarczy formularz na stronie kursu. |
| Do kiedy mogę się zapisać? | Na kursy roczne 2026/2027 do 30 września. Na kurs krótki do daty podanej przy terminie, np. na Blender 3D od podstaw do 7.07.2026. |
| Czy obowiązuje górna granica wieku? | Nie. Uczymy dorosłych w każdym wieku. |
| Co zrobić, gdy nie ma aktualnego terminu? | Zapisz się na listę rezerwową przy kursie albo napisz do sekretariatu. Damy znać, gdy pojawi się nowy termin. |

Usunięte z makiety: „Czy muszę mieć doświadczenie w grafice?” (to samo co „Czy dam radę?”), „Czy każdy kurs odbywa się online i w Krakowie?” (odpowiedź jest w „Online czy w Krakowie”) i pole `<title> • <hours>`.

### CTA (`Section / CTA final`, `5130:49563`)
**H2:** Nie wiesz, który kurs wybrać?
**Lead:** Zadzwoń. Sekretariat pomoże dobrać kierunek, wypełnić formularz i sprawdzi, czy możesz dostać dofinansowanie.
**Kontakt:** +48 504 068 626 · +48 12 411 65 66 · codziennie 9:00–20:00
**Przyciski:** Zadaj pytanie · Zobacz kursy roczne

### Pasek kursów krótkich (`Section / CTA final`, `6517:70107`)
**Tekst:** Nie chcesz zapisywać się na cały rok? Kurs krótki to kilka dni nauki jednego programu.
**Przycisk:** Zobacz kursy krótkie

Uwaga do układu: dwa wezwania jedno pod drugim konkurują ze sobą. Jeśli kroki kursu krótkiego trafią do sekcji kroków, ten pasek można usunąć.

### Meta
**Title:** Jak się zapisać na kurs grafiki | Publishing School
**Description:** Zapis na kurs roczny w 4 krokach, opłata dopiero po przyjęciu. Na kurs krótki wystarczy formularz. Pomoc telefoniczna codziennie 9:00–20:00.

---

## Dofinansowanie

Figma: desktop „Dofinansowanie” `3873:19478`, mobile `7328:23864`. Tekst z 27.11.2026, zastępuje poprzednią wersję tej strony. Fakty o ścieżkach: publishingschool.pl/dofinansowania/, sprawdzone 27.11.2026.

**Diagnoza (27.11):** strona nie mówi, skąd wziąć pieniądze. W sekcji „Jak można sfinansować kurs?” akordeon zawiera pytania o zapis i pracę zamiast sześciu ścieżek finansowania. Hero mówi o „instytucji finansującej” i „szkoleniu”, a nie o sytuacji czytelnika. W FAQ pod każdym pytaniem stoi ten sam tekst o KFS. Nowy tekst zaczyna od sytuacji czytelnika („szukam pracy”, „pracuję”) i przy każdej ścieżce podaje pierwszy krok.

### Hero (`Section / Hero`, `5784:20236`)
**Okruszki:** Strona główna › Dofinansowanie
**Badge:** Finansowanie nauki
**H1:** Sfinansuj kurs z urzędu pracy, KFS albo pożyczki
**Lead:** Kurs może opłacić urząd pracy, pracodawca, sponsor albo nieoprocentowana pożyczka. Sprawdź, co pasuje do Twojej sytuacji. Dokumenty od strony szkoły przygotujemy.
**Chipsy:** Wpis do RIS WUP Kraków · Szkoła w rejestrze MEN · Pomoc w dokumentach

Warianty H1:
- **A (zalecany):** Sfinansuj kurs z urzędu pracy, KFS albo pożyczki (48 znaków). Nazywa źródła, których szuka czytelnik i wyszukiwarka.
- **B:** Dofinansowanie kursów grafiki. Obecny tytuł, dobry pod SEO, ale nie mówi, skąd są pieniądze.
- **C:** Za kurs może zapłacić ktoś inny niż Ty. Mocny, ale wymaga leadu, który od razu wymieni źródła.

### Ścieżki finansowania (zamiast pytań o zapis w `Section / Text + accordion`, `6673:47837`)
Układ: w pliku jest gotowy komponent `Section / Funding / Panel` (`6322:85619`) z sześcioma zakładkami: Labour office, KFS, Loan, Employer, Sponsor, Company. Pasuje do tej treści lepiej niż akordeon. Jeśli zostaje akordeon: tytuł pozycji to sytuacja, `subtitle` to źródło.

**Overline:** Ścieżki finansowania
**H2:** Skąd wziąć pieniądze na kurs?
**Lead:** Wybierz sytuację, która Cię opisuje. Przy każdej ścieżce piszemy, od czego zacząć i co przygotuje szkoła.
**Przycisk:** Zadaj pytanie
**Pod przyciskiem:** Informacje ogólne, nie stanowią porady prawnej ani finansowej. Warunki sprawdź w instytucji, która przyznaje środki.

| Zakładka / subtitle | Sytuacja (tytuł) | Treść |
|---|---|---|
| Urząd pracy | Szukam pracy albo jestem bez pracy | Zarejestruj się w urzędzie pracy i zapytaj doradcę o dofinansowanie kursu albo bon szkoleniowy. W Krakowie to Grodzki Urząd Pracy. Do wniosku przygotujemy ofertę z programem, terminem i ceną kursu. |
| KFS | Pracuję na etacie | Pracodawca składa wniosek o środki z Krajowego Funduszu Szkoleniowego w urzędzie pracy właściwym dla siedziby firmy. Ty wybierasz kurs, a my przygotowujemy ofertę do wniosku. |
| Pożyczka | Chcę zapłacić sam(-a), ale nie od razu | Możesz wziąć nieoprocentowaną pożyczkę na kształcenie. Może z niej skorzystać każda osoba, która podnosi kwalifikacje, a część kwoty może zostać umorzona. Pożyczki udziela konsorcjum Agencji Rozwoju Regionalnego w Starachowicach i Fundacji Fundusz Współpracy na podstawie umowy z Bankiem Gospodarstwa Krajowego. Szczegóły: pozyczkinaksztalcenie.pl. |
| Pracodawca | Mój pracodawca chce za mnie zapłacić | Pracodawca może pokryć koszt kursu w całości albo w części. Jeśli tworzy dla Ciebie nowe stanowisko albo przechodzi restrukturyzację, może dostać na to pieniądze z urzędu pracy. Szkolisz cały zespół? Zobacz ofertę dla firm. |
| Sponsor | Ktoś zapłaci za kurs w zamian za moją pracę | Sponsor, np. firma albo organizacja, opłaca Twój kurs, a Ty w zamian wykonujesz dla niego projekty graficzne. Fakturę za kurs wystawiamy na sponsora. |
| Koszty firmy | Prowadzę działalność gospodarczą | Opłatę za kurs możesz wliczyć w koszty firmy. Obniżasz w ten sposób zysk, a więc i podatek. Poproś o fakturę na firmę, a szczegóły potwierdź z księgowym. |

Nazwa zakładki „Ulga podatkowa” (poprzednia wersja) zmieniona na „Koszty firmy”: to nie jest ulga, tylko koszt uzyskania przychodu.

### Kroki (`audience`, `6621:52197`)
**Overline:** Dofinansowanie
**H2:** Jak uzyskać dofinansowanie w 4 krokach? (bez zmian)
**Lead:** Tak to wygląda, gdy kurs finansuje urząd pracy albo pracodawca z KFS.

| Krok | Tytuł | Opis |
|---|---|---|
| 01 | Wybierz kurs i ścieżkę | Wybierz kurs i sprawdź wyżej, które źródło pasuje do Twojej sytuacji. Nie wiesz? Zadzwoń do sekretariatu. |
| 02 | Poproś o ofertę | Sekretariat przygotuje ofertę z programem, terminem i ceną kursu oraz zaświadczenia potrzebne do wniosku. |
| 03 | Złóż wniosek | Ty albo pracodawca składacie wniosek w urzędzie pracy, razem z ofertą szkoły. |
| 04 | Zapisz się po decyzji | Gdy urząd przyzna środki, wysyłasz zgłoszenie i potwierdzasz miejsce w grupie. |

### O szkole (`school-intro`, `6517:72345`)
Na tej stronie czytelnik pyta, czy urząd zaakceptuje szkołę, a nie jak wyglądają zajęcia. Te same miejsca na tekst, inna treść.

**Overline:** O szkole
**H2:** Urząd pracy znajdzie nas w rejestrze
**Tekst:** Publishing School jest placówką kształcenia ustawicznego wpisaną do Rejestru Szkół i Placówek Oświatowych oraz do Rejestru Instytucji Szkoleniowych WUP w Krakowie. Wpis do RIS ułatwia uzyskanie dofinansowania.
**Lista:**
- Rejestr Instytucji Szkoleniowych WUP Kraków, nr 2.12/00188/2021
- Rejestr Szkół i Placówek Oświatowych, nr 277460
- Status słuchacza honorowany przez ZUS, KRUS i urzędy pracy

**Przycisk:** Poznaj szkołę

### FAQ (`Section / Text + accordion`, `6673:96174`)
**Overline:** FAQ
**H2:** Pytania o finansowanie kursu
**Lead:** Sprawdź te cztery sprawy, zanim złożysz wniosek.
**Przycisk:** Zadaj pytanie
**Pod przyciskiem:** Informacje ogólne, nie stanowią porady prawnej ani finansowej. Zastępuje „O przyznaniu dofinansowania decyduje urząd pracy”, bo o pożyczce i sponsorze urząd nie decyduje.

| Pytanie | Odpowiedź |
|---|---|
| Czy szkoła gwarantuje dofinansowanie? | Nie. O pieniądzach decyduje urząd pracy, pracodawca albo instytucja, która udziela pożyczki. My przygotowujemy dokumenty od strony szkoły: ofertę i zaświadczenia. |
| Czy dofinansowanie dotyczy także kursów krótkich? | Tak, o środki możesz się starać na kurs roczny i na kurs krótki. Złóż wniosek z wyprzedzeniem, bo decyzja musi zapaść przed startem kursu. |
| Jakie informacje o kursie są potrzebne do wniosku? | Zwykle nazwa i program kursu, liczba godzin, termin, cena i dane szkoły z numerem wpisu do RIS. Wszystko to jest w ofercie, którą przygotuje sekretariat. Listę wymagań sprawdź w swoim urzędzie. |
| Czy mam opłacić kurs przed decyzją o wsparciu? | Nie. Kosztów poniesionych przed przyznaniem środków urząd zwykle nie zwraca. Daj znać sekretariatowi, że czekasz na decyzję. `[NEED: czy szkoła trzyma miejsce do decyzji urzędu]` |

### CTA (`Section / CTA final`, `5242:121830`)
**H2:** Nie wiesz, które dofinansowanie wybrać? (bez zmian)
**Lead:** Zadzwoń i opisz swoją sytuację. Sekretariat podpowie, z którego źródła możesz skorzystać, i przygotuje dokumenty od strony szkoły.
**Kontakt:** +48 504 068 626 · +48 12 411 65 66 · codziennie 9:00–20:00
**Przyciski:** Zadaj pytanie · Zobacz kursy

### Pasek kursów krótkich (`Section / CTA final`, `6673:52267`)
Propozycja: usunąć z tej strony. CTA wyżej prowadzi już do kursów, a dwa wezwania jedno pod drugim konkurują. Jeśli zostaje, tekst jak na stronie Jak się zapisać.

### Meta
**Title:** Dofinansowanie kursu grafiki: urząd pracy, KFS | Publishing School
**Description:** Kurs grafiki może opłacić urząd pracy, pracodawca z KFS, sponsor albo nieoprocentowana pożyczka. Sprawdź swoją ścieżkę i to, co przygotuje szkoła.

### Do potwierdzenia przez właściciela (obie strony)
1. {e-mail zapisów}: sekretariat@publishingschool.pl (decyzja D5, 29.11.2026).
2. ~~„Nabór 2026/2027 · do 30 września”: w listopadzie 2026 ten termin już minął.~~ Rozstrzygnięte 28.11.2026: makieta zakłada datę 1 lipca 2026, nabór 2026/2027 trwa do 30 września.
3. Czego dotyczy rozmowa wstępna i czy może skończyć się odmową.
4. Wysokość opłaty startowej i liczba rat.
5. Czy szkoła trzyma miejsce do decyzji urzędu pracy.
6. Czy wszystkie ścieżki finansowania dotyczą też kursów krótkich (strona szkoły tego nie rozróżnia).

---

## Dla firm

**H1:** Szkolenia graficzne dla Twojego zespołu
**Lead:** Uczymy zespoły marketingu, e-commerce i wydawnictw pracy w Photoshopie, InDesignie, Canvie i Figmie. Program dopasujemy do poziomu i zadań zespołu.
**CTA 1:** Zamów wycenę · **CTA 2:** Zadzwoń

**trust-bar:** 28 lat doświadczenia · Rejestr MEN nr 277460 · Faktura VAT · Rozliczenie z KFS

| Model współpracy | Opis |
|---|---|
| Szkolenie zamknięte | Tylko Twój zespół. Termin i tryb, online albo w Krakowie, ustalamy razem. |
| Miejsca w grupach otwartych | Pracownicy dołączają do najbliższych terminów z katalogu. |
| Program na miarę | Łączymy tematy z kilku kursów pod konkretny cel zespołu. |

**funding-kfs:** Firma może pokryć koszt szkolenia ze środków Krajowego Funduszu Szkoleniowego. Wniosek składa się w urzędzie pracy, a my przygotujemy ofertę i dokumenty. **Więcej o KFS**

**b2b-proof:** Szkoła nie publikuje logotypów klientów. Zostaw zaślepkę [DO WALIDACJI] i zapytaj o zgody.

---

## O szkole

**Propozycja architektury do omówienia — 26.11.2026.** Bez zmian w Figmie. Źródło audytu: [O szkole, 3873:19308](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=3873-19308).

Cel strony: wyjaśnić, czym jest szkoła, jak prowadzi zajęcia, kto uczy i na czym można oprzeć zaufanie; następnie wskazać ofertę lub kontakt. Kursy roczne pozostają w makiecie zgodnie z decyzją właściciela z 25.11.2026, mimo odmiennego komunikatu na stronie publicznej.

**Ustalenia z aktualnej makiety:** po hero występują obszary nauki, pasek faktów, opinie, galeria, zapisy, dofinansowanie, dokumenty i dwa bloki CTA. Galeria zawiera karty z opisami kursu Blendera zamiast prac. Sekcja dofinansowania ma nagłówek „Jak się zapisać”. Końcowy blok zawiera dwa przyciski „Zadaj pytanie”. Brakuje prezentacji kadry i rzeczywistych warunków nauki. Nagłówek opinii ogranicza je do uczestniczek Web Design, choć karty opisują różne kursy.

### 1. Hero i krótkie fakty — kim jesteśmy

**Nadtytuł:** brak (miejsce wskazują okruszki „Strona główna › O szkole”)
**H1:** Publishing School — uczymy grafiki od 1998 roku
**Lead:** Jesteśmy szkołą grafiki komputerowej w Krakowie. Uczymy przez praktyczne zadania i projekty — w obszarach grafiki 3D, web designu, DTP i grafiki reklamowej.
**Punkty pod leadem:** Naukę prowadzą doświadczeni graficy, programiści i poligrafowie · Uczysz się w grupie 10–12 osób · Wpis do RSPO (nr 277460) i Rejestru Instytucji Szkoleniowych WUP
**CTA:** brak — przyciski w hero niepotrzebne (właściciel, 26.11.2026); kolejny krok jest w ostatniej sekcji strony.
**Stan:** wprowadzone w Figmie 26.11.2026 (hero 5764:34827).
**Materiał:** prawdziwe zdjęcie z zajęć lub zespołu. Logo pozostaje w nagłówku; duże powtórzenie logo w hero nie jest konieczne.
**Pod hero, w zwartym pasku (wprowadzone w Figmie 26.11.2026, 5256:30566):**

| Ikona | Wartość | Podpis |
|---|---|---|
| history | 28 lat | doświadczenia w nauczaniu grafiki |
| workspace_premium | Orły Edukacji | wyróżnienie w latach 2019–2025 |
| location_on | Kraków i online | forma zależy od kursu |
| verified | RSPO 277460 | wpis do Rejestru Szkół i Placówek |

„Od 1998 roku” jest już w H1, a „Praktyczne zajęcia” rozwija sekcja „Jak uczymy”, więc w pasku są tylko fakty, które da się sprawdzić. Wpis RSPO i wyróżnienie potwierdzić w źródłach przed publikacją; w kodzie RSPO z linkiem do rejestru.

### 2. Jak uczymy — konkret zamiast ogólnej deklaracji

Wprowadzone w Figmie 26.11.2026 (7384:67617).

**Nadtytuł:** Jak uczymy
**H2:** Uczysz się, pracując nad projektami
**Lead:** Na zajęciach pracujesz w programach graficznych i wykonujesz zadania związane z tematem kursu. Poznajesz narzędzia w trakcie ich używania.

| Ikona | Tytuł | Opis |
|---|---|---|
| computer | Praca w programie | Od pierwszych zajęć ćwiczysz w programie, którego dotyczy kurs, np. w Figmie, Blenderze albo InDesignie. |
| design_services | Zadania projektowe | Każde narzędzie od razu wykorzystujesz w zadaniu: plakacie, stronie www, modelu 3D albo składzie publikacji. |
| work | Przykłady z zawodu | Prowadzący pokazują na przykładach z pracy, do czego służy to, czego się uczysz. |

Opisy dotyczą wszystkich obszarów, nie tylko web designu. Nie obiecywać pełnego portfolio po każdym kursie ani jednakowego sposobu prowadzenia wszystkich zajęć; organizację pracy potwierdzić z prowadzącymi przed publikacją.

### 2a. Wyróżnienia — nagrody i rekomendacje

Wprowadzone w Figmie 27.11.2026 (7410:78521, zdjęcie z logo Orłów Edukacji), między „Jak uczymy” a „Kadrą”.

**Nadtytuł:** Wyróżnienia
**H2:** Orły Edukacji siedem lat z rzędu
**Lead:** Tytuł Orły Edukacji otrzymujemy nieprzerwanie od 2019 roku. Pracę szkoły doceniła też Kancelaria Senatu, która wydała nam rekomendację.
**Punkty:** Orły Edukacji: 2019, 2020, 2021, 2022, 2023, 2024 i 2025 · Rekomendacja Kancelarii Senatu

Źródło: [publishingschool.pl/o-szkole](https://publishingschool.pl/o-szkole/) (Orły Edukacji, lata 2019–2025) i strona główna szkoły (rekomendacja Kancelarii Senatu — skan listu, bez opisu), sprawdzone 27.11.2026. Organizatora Orłów Edukacji strona nie podaje; treść rekomendacji i ewentualny tytuł 2026 potwierdzić ze szkołą.

### 3. Kadra — kto prowadzi zajęcia

Wprowadzone w Figmie 26.11.2026 (7017:95635, zaraz po „Jak uczymy”).

**Nadtytuł:** Kadra
**H2:** Poznaj osoby, od których będziesz się uczyć
**Lead:** Zajęcia prowadzą graficy, projektanci, programiści i poligrafowie, którzy na co dzień pracują w zawodzie. Zobacz, czego uczą i w jakich programach.

| Osoba | Rola | Programy | Obszar |
|---|---|---|---|
| Julia Nowicka | UX Designer | UI, UX | Web design |
| Piotr Zawadzki | Grafik 3D | Blender | Grafika 3D |
| Michał Wysocki | Grafik DTP i web | Illustrator, Photoshop, Canva | Grafika i marketing |

**Przycisk:** Poznaj całą kadrę → podstrona Kadra (w prototypie kliknięcie prowadzi do ekranu „Kadra”).

Karty to `Card / Teacher` z tymi samymi danymi i zdjęciami co na ekranie „Kadra” w makiecie: osoby są przykładowe, zdjęcia stockowe. W produkcji: 3 prawdziwe osoby z różnych obszarów, z portretem, specjalizacją i nazwą prowadzonego kursu; pełne biogramy zostają na podstronie Kadra.

### 4. Miejsce i forma nauki — jak wyglądają zajęcia

Wprowadzone w Figmie 27.11.2026 (5385:17607, sekcja ze zdjęciem z zajęć).

**Nadtytuł:** Miejsce nauki
**H2:** Zobacz, gdzie i jak się uczymy
**Lead:** Zajęcia stacjonarne odbywają się w Krakowie. Wybrane kursy prowadzimy też online. Formę zajęć i wymagania techniczne sprawdzisz przy wybranym kursie.
**Punkty:** ul. Kosynierów 15B, II piętro, 31-572 Kraków · Sekretariat: pon–pt, 12:30–18:30 · Telefon: +48 504 068 626
**Materiał:** 2–3 aktualne zdjęcia sali i stanowisk. Link „Sprawdź dojazd i kontakt” → Kontakt.

### 5. Efekty nauki — prace uczestników

Wprowadzone w Figmie 27.11.2026 (7384:67944).

**Nadtytuł:** Prace uczestników
**H2:** Zobacz prace uczestników
**Lead:** Zobacz projekty graficzne, wizualizacje i strony przygotowane podczas nauki. Galeria pomaga porównać obszary, zanim wybierzesz kurs.
**Karty (makieta, autorzy przykładowi):** Natalia S. · Grafika 3D — Kamil D. · Graphic Designer — Zuzanna L. · Web Designer UI/UX
**Przycisk:** Zobacz więcej prac → Prace absolwentów.
W produkcji: 3 rzeczywiste prace z różnych obszarów, z potwierdzonym autorstwem i zgodą na publikację; rozróżnić ćwiczenie od projektu dyplomowego.

### 6. Opinie — doświadczenie uczestników

Wprowadzone w Figmie 27.11.2026 (7410:79177).

**Nadtytuł:** Opinie
**H2:** Opinie uczestników w Google
**Lead:** Co mówią uczestnicy kursów rocznych i krótkich. Wszystkie opinie znajdziesz w profilu szkoły w Google.
**Zawartość:** karuzela opinii z imieniem, inicjałem nazwiska i kursem; ocena zbiorcza „4,9 (ponad 280 opinii)”. W makiecie opinie i ocena są przykładowe; w produkcji tylko prawdziwe opinie z podanym źródłem i potwierdzoną liczbą.

### 7. Formalne informacje — dokumenty i uprawnienia

Wprowadzone w Figmie 27.11.2026 (7017:95785).

**Nadtytuł:** Dokumenty
**H2:** Dokumenty i uprawnienia
**Lead:** Szkoła działa na podstawie wpisów do rejestrów oświatowych. Sprawdź, jaki dokument dostajesz po kursie.

| Karta | Treść |
|---|---|
| Wpis do RSPO | Szkoła jest w Rejestrze Szkół i Placówek Oświatowych pod numerem 277460. |
| Instytucja szkoleniowa | Wpis do Rejestru Instytucji Szkoleniowych WUP w Krakowie, nr 2.12/00188/2021. |
| Po kursie rocznym | Dostajesz dwujęzyczny dyplom z hologramem i zaświadczenie MEN. |
| Po kursie krótkim | Dostajesz certyfikat z hologramem szkoły. Wysyłamy go pocztą po kursie. |

Numery RSPO i RIS oraz rodzaj dokumentów potwierdzić w rejestrach i u szkoły przed publikacją; w kodzie numery z linkami do rejestrów.

### 7a. Programy kierunków rocznych

W Figmie od 27.11.2026 (7442:85980, sekcję dodał właściciel), przed „Pomożemy wybrać kurs”.

**Nadtytuł:** Kursy roczne
**H2:** Programy kierunków rocznych
**Lead:** Trwa nabór na kursy roczne: Grafikę 3D, Web Designer UI/UX, Grafikę DTP i projektowanie reklamy. Sprawdź program, wybierz formę nauki i wyślij zgłoszenie.

| Karta | Opis |
|---|---|
| Grafika 3D | Modelujesz, animujesz i tworzysz wizualizacje w Blenderze, Mai i ZBrushu. Kończysz z modelami do gier, animacją i portfolio. |
| Grafika DTP | Składasz publikacje w InDesignie, Photoshopie i Illustratorze. Poznajesz typografię, materiały i przygotowanie plików do druku. |
| Web Designer UI/UX | Projektujesz interfejsy w Figmie, badasz potrzeby użytkowników i budujesz strony w WordPressie, Webflow oraz HTML i CSS. |
| Graphic Designer | Projektujesz reklamę do internetu i druku w programach Adobe. Do tego copywriting, narzędzia AI i krótkie filmy reklamowe. |

**Link w każdej karcie:** Zobacz program → strona kursu (w prototypie wszystkie cztery prowadzą do „Kurs roczny - wzór”, bo makieta ma jeden wzór). W kodzie etykieta z nazwą kierunku albo link w tytule karty, żeby czytnik ekranu nie czytał 4 × „Zobacz program”.

### 8. Kolejny krok — pomoc w wyborze

Wprowadzone w Figmie 27.11.2026 (5855:63101).

**H2:** Pomożemy wybrać kurs
**Lead:** Sekretariat pomoże wybrać kurs, sprawdzić najbliższy termin i możliwości finansowania.
**Kontakt:** Zadzwoń: +48 504 068 626 lub +48 12 411 65 66
**Przyciski:** Zadaj pytanie (główny) → Kontakt · Zadzwoń (drugorzędny) → `tel:+48504068626` (ustawione w prototypie)
**Baner „Wybierz kurs krótki i zapytaj o najbliższą edycję”:** ukryty 27.11.2026 (dublował CTA).

### Przełożenie na istniejące komponenty

| Rola | Komponent lub wzór z projektu |
|---|---|
| Hero i fakty | Section / Hero + zwarty Section / Social proof |
| Jak uczymy | Section / School intro lub Section / Media split |
| Kadra | istniejące karty prowadzących z podstrony Kadra |
| Miejsce nauki | Section / Media split + istniejące elementy galerii |
| Prace | istniejące karty galerii, wypełnione pracami |
| Opinie | obecny reviews-carousel, z poprawionym zakresem nagłówka |
| Dokumenty | lista lub Section / Text + accordion |
| Kolejny krok | jeden Section / CTA final |

**Do skrócenia/przeniesienia:** obszary grafiki do leadu hero; pełny proces zapisu na „Jak się zapisać”; pełne ścieżki finansowania na „Dofinansowanie”; dwa końcowe bloki CTA połączyć w jeden. Nie dodawać osobnej osi czasu bez dodatkowych, potwierdzonych etapów historii szkoły. Na mobile zachować tę samą kolejność, jedną kolumnę i podglądy zamiast pełnej kadry lub galerii.

**Uzasadnienie:** proponowana kolejność przechodzi od krótkiej odpowiedzi „kim jesteśmy” przez sposób nauki, ludzi i miejsce do efektów, opinii oraz informacji możliwych do sprawdzenia. To rekomendacja projektowa, nie wynik testu tej makiety. Wykorzystano skill ui-ux-pro-max (wzór Trust & Authority) oraz [badania NN/g o stronach About Us](https://www.nngroup.com/articles/about-us-information-on-websites/). Podstawowe fakty o działaniu od 1998 r., praktycznych zajęciach, kadrze i formach nauki sprawdzono na [obecnej stronie szkoły](https://publishingschool.pl/o-szkole/) 26.11.2026.

---

## Kadra

**H1:** Uczą praktycy
**Lead:** Graficy, projektanci, programiści i poligrafowie, którzy pracują w zawodzie.

**Chipsy:** Wszyscy · DTP i druk · Web design · 3D i animacja · Grafika i wideo

| Imię i nazwisko | Specjalizacja | Chips |
|---|---|---|
| mgr Krystyna Nowak-Wawszczak | Dyrektor · redakcja techniczna, materiałoznawstwo, marketing | DTP i druk |
| dr Justyna Kraszewska-Kozik | UX designer · UI/UX | Web design |
| lic. Mateusz Najuch | Projektant aplikacji www · Figma | Web design |
| mgr inż. Jan Ślebodziński | Web designer · Webflow, WordPress | Web design |
| mgr Anastasiia Dudina | Grafik 3D · Blender | 3D i animacja |
| mgr Ludmiła Mikołajczyk | Grafik DTP · InDesign | DTP i druk |
| mgr Agnieszka Sieprawska | Grafik DTP · opakowania | DTP i druk |
| mgr Ireneusz Szandała | Realizator filmów · Premiere Pro, Final Cut Pro X | Grafika i wideo |

Pełna lista (17 osób) jest na stronie szkoły, a tabela wystarczy do makiety. Na stronie kadry Anastasiia Dudina ma tytuł lic., a na stronie kursu Blender mgr. Potwierdź, który jest aktualny.

---

## Kontakt

**H1:** Kontakt
**Lead:** Zadzwoń albo napisz. Odpowiadamy codziennie w godzinach 9:00–20:00.

| Karta | Treść |
|---|---|
| Telefon | +48 504 068 626 · +48 12 411 65 66 |
| E-mail | sekretariat@publishingschool.pl |
| Adres | ul. Kosynierów 15B, II piętro, 31-572 Kraków |
| Sekretariat | pon–pt, 12:30–18:30 |

**Formularz:** Imię · E-mail · Telefon (opcjonalne) · Wiadomość
**Przycisk:** Wyślij wiadomość
**Pod przyciskiem:** Odpowiemy najpóźniej następnego dnia roboczego.

---

## Mikroteksty

### Formularze
| Sytuacja | Tekst |
|---|---|
| Wymagane pole puste | Wpisz imię i nazwisko. |
| Zły e-mail | Sprawdź adres e-mail. Powinien wyglądać tak: nazwa@domena.pl |
| Zły telefon | Wpisz 9 cyfr numeru telefonu. |
| Brak zgody | Zaznacz zgodę, żebyśmy mogli odpowiedzieć na zgłoszenie. |
| Wysyłanie | Wysyłamy zgłoszenie… |
| Sukces | Dziękujemy! Zgłoszenie dotarło. Potwierdzenie wysłaliśmy na {e-mail}. |
| Błąd wysyłki | Nie udało się wysłać zgłoszenia. Spróbuj ponownie albo zadzwoń: +48 504 068 626. |

### Formularze według typu (komponent `Contact form`, 27.11.2026)
Poniższa tabela opisuje wcześniejszą wersję treści. Aktualne pola, zgody i komunikaty są w sekcji „Formularz kontaktowy i zgłoszeniowy” na początku tego dokumentu.
Jeden komponent w Figmie (`7518:20900`), w kodzie `contact-form.tsx`. Pola bez dopisku są wymagane.

| Typ | Tytuł / lead | Pola | Przycisk | Pod przyciskiem | Zgoda |
|---|---|---|---|---|---|
| general (Kontakt) | Napisz do nas / Odpowiemy na pytania o kursy, terminy i dofinansowanie. | Imię i nazwisko · E-mail · Telefon (opcjonalnie) · Wiadomość | Wyślij wiadomość | Odpowiemy najpóźniej następnego dnia roboczego. | …w celu odpowiedzi na wiadomość. Polityka prywatności |
| course-annual | Zapisz się na kurs roczny / Wyślij zgłoszenie, a sekretariat umówi z Tobą rozmowę wstępną online. Opłatę wnosisz dopiero po przyjęciu. | Kurs (tylko do odczytu) · Imię i nazwisko · E-mail · Telefon („Zadzwonimy, żeby umówić rozmowę wstępną.”) · Pytanie (opcjonalnie) | Wyślij zgłoszenie | Następny krok: formularz zgłoszeniowy i 2 zdjęcia legitymacyjne wyślesz mailem. | rekrutacyjna |
| course-short | Zapisz się na kurs / Po wysłaniu dostaniesz e-mail z potwierdzeniem, a sekretariat odezwie się z dalszymi krokami. | Kurs (tylko do odczytu) · Termin (lista) · Imię i nazwisko · E-mail · Telefon · Dodatkowe informacje (opcjonalnie) | Wyślij zgłoszenie | Miejsce jest Twoje po opłaceniu kursu. | …w celu obsługi zgłoszenia. |
| business | Zamów wycenę szkolenia dla zespołu / Opisz krótko, czego ma się nauczyć zespół. Na tej podstawie przygotujemy program i wycenę. | Temat szkolenia (lista) · Potrzeby zespołu · Orientacyjna liczba osób (opcjonalnie) · E-mail · Telefon (opcjonalnie) | Wyślij zapytanie o wycenę | Zapytanie nie zobowiązuje do zamówienia szkolenia. | …w celu przygotowania oferty szkoleniowej. |

**Błąd (podsumowanie nad polami):** Popraw zaznaczone pola: {lista pól}. Pod polem: komunikat z tabeli „Formularze” wyżej; nowe: „Wybierz termin kursu.”, „Wybierz temat szkolenia.”, „Opisz krótko, czego ma się nauczyć zespół.”
**Potwierdzenie:** general — Dziękujemy za wiadomość / Potwierdzenie wysłaliśmy na Twój e-mail. Odpowiemy najpóźniej następnego dnia roboczego. W pilnej sprawie zadzwoń: +48 504 068 626 (codziennie 9:00–20:00). · course-annual — Dziękujemy za zgłoszenie / Sekretariat odezwie się, żeby umówić rozmowę wstępną online. Potwierdzenie wysłaliśmy na Twój e-mail. · course-short — Dziękujemy za zgłoszenie / Potwierdzenie i dalsze kroki wysłaliśmy na Twój e-mail. Miejsce jest Twoje po opłaceniu kursu. · business — Dziękujemy za zapytanie / Skontaktujemy się w sprawie potrzeb zespołu i szczegółów szkolenia.

### Stany kursu
| Stan | Etykieta | Przycisk |
|---|---|---|
| Wolne miejsca | Wolne miejsca | Zapisz się |
| Mało miejsc | Zostały 3 miejsca | Zapisz się |
| Brak miejsc | Brak miejsc | Zapisz na listę rezerwową |
| Brak terminu | Termin wkrótce | Zapytaj o termin |
| Zapisy zamknięte | Zapisy zakończone {data} | Zobacz kolejne terminy |

### Zasady słownictwa
| Pisz | Nie pisz |
|---|---|
| kurs | szkolenie (poza stroną dla firm) |
| certyfikat z hologramem | dyplom (dotyczy kursów rocznych) |
| urząd pracy | UP, PUP |
| online przez Jitsi | e-learning, webinar |
| godziny dydaktyczne (45 min) | godziny, bez wyjaśnienia |
| Zapisz się | Wyślij, Zatwierdź, Kup |

---

## Uwagi do lokalizacji i wdrożenia
- **Polska odmiana liczebników:** 1 kurs, 2–4 kursy, 5+ kursów, 12–14 kursów. Potrzebna funkcja pluralizacji w CMS.
- **Daty:** format 17.10.2026; w chipsach krótko: 17–24.10.
- **Ceny:** „870 zł”, ze spacją i bez „,00”. Na stronie szkoły są ceny brutto. Na stronie dla firm dopisz „brutto”, bo firmy liczą netto.
- **Długość tekstów:** H1 do ~50 znaków, lead do ~160, tytuł karty do ~40. Nazwy kursów szkoły bywają długie, np. „Photoshop: profesjonalna edycja zdjęć do reklamy i social mediów”. Na kartach dopuść 2 linie.
