# Mapa strony

Type: living
Status: in review

Docelowa mapa strony Publishing School, stan na 28.11.2026. Ustalona w rozmowie z właścicielem na podstawie propozycji z ChatGPT, menu na publishingschool.pl (sprawdzone 25.11.2026) i [decisions.md](../decisions.md). Analiza starej mapy i ekranu „Dla firm”: [site-architecture.md](site-architecture.md).

Zasada adresów: **zostają obecne adresy z publishingschool.pl**, płaskie i z `/` na końcu. Wyjątek: kursy krótkie są pod `/kursy-krotkie/{kurs}/` (decyzja z 28.11.2026). Slug to nazwa kursu z drzewa poniżej, bez „kurs-” i bez polskich znaków; stary adres → 301 (§4). Hierarchię pozostałych stron pokazują menu i okruszki, nie ścieżka adresu.

## 1. Drzewo stron

★ = kurs krótki w makiecie (16 z 30).

```
Strona główna                               /
├── Kursy ▾                                 (samo menu, bez strony)
│   ├── Kursy roczne                        (grupa w menu, bez strony)
│   │   ├── Grafika 3D                      /grafika-3d/
│   │   ├── Web Designer UI/UX              /web-design/
│   │   ├── Grafika DTP                     /poligrafia-dtp/
│   │   └── Graphic Designer                /grafika-reklamowa/
│   └── Kursy krótkie (katalog, filtry)     /kursy-krotkie/                    NOWA
│       ├── Web design (4)
│       │   ├── ★ Webflow od podstaw        /kursy-krotkie/webflow-od-podstaw/
│       │   ├── ★ WordPress od podstaw      /kursy-krotkie/wordpress-od-podstaw/
│       │   ├── ★ UI – User Interface       /kursy-krotkie/ui-user-interface/
│       │   └── ★ UX – User Experience      /kursy-krotkie/ux-user-experience/
│       ├── Grafika i marketing (14)
│       │   ├── ★ Canva – grafiki i rolki   /kursy-krotkie/canva-grafiki-i-rolki/
│       │   ├── ★ Photoshop od podstaw      /kursy-krotkie/photoshop-od-podstaw/
│       │   ├── Photoshop – edycja zdjęć    /kursy-krotkie/photoshop-edycja-zdjec/
│       │   ├── Photoshop – grafiki do sieci /kursy-krotkie/photoshop-grafiki-do-sieci/
│       │   ├── Animacje w Photoshopie      /kursy-krotkie/animacje-w-photoshopie/
│       │   ├── Photoshop zaawansowany      /kursy-krotkie/photoshop-zaawansowany/
│       │   ├── ★ Illustrator od podstaw    /kursy-krotkie/illustrator-od-podstaw/
│       │   ├── Illustrator zaawansowany    /kursy-krotkie/illustrator-zaawansowany/
│       │   ├── ★ Identyfikacja wizualna    /kursy-krotkie/identyfikacja-wizualna/
│       │   ├── Pierwsze kroki w animacji   /kursy-krotkie/pierwsze-kroki-w-animacji/
│       │   ├── ★ Animacje w After Effects  /kursy-krotkie/animacje-w-after-effects/
│       │   ├── Montaż w Final Cut Pro X    /kursy-krotkie/montaz-w-final-cut-pro-x/
│       │   ├── Copywriting z AI            /kursy-krotkie/copywriting-z-ai/
│       │   └── Marketing – realnie!        /kursy-krotkie/marketing-realnie/
│       ├── DTP i druk (9)
│       │   ├── ★ InDesign od podstaw       /kursy-krotkie/indesign-od-podstaw/
│       │   ├── InDesign – poziom średni    /kursy-krotkie/indesign-poziom-sredni/
│       │   ├── InDesign zaawansowany       /kursy-krotkie/indesign-zaawansowany/
│       │   ├── ★ Typografia w projektowaniu /kursy-krotkie/typografia-w-projektowaniu/
│       │   ├── ★ Zarządzanie barwą         /kursy-krotkie/zarzadzanie-barwa/
│       │   ├── ★ Techniki drukowania       /kursy-krotkie/techniki-drukowania/
│       │   ├── Materiały poligraficzne     /kursy-krotkie/materialy-poligraficzne/
│       │   ├── Redakcja i korekta          /kursy-krotkie/redakcja-i-korekta/
│       │   └── Opakowania                  /kursy-krotkie/opakowania/
│       └── Grafika 3D (3)
│           ├── ★ Blender 3D od podstaw     /kursy-krotkie/blender-3d-od-podstaw/
│           ├── ★ Animacje na Blender 3D    /kursy-krotkie/animacje-na-blender-3d/
│           └── ★ Mudbox                    /kursy-krotkie/mudbox/
├── Zapisy ▾
│   ├── Jak się zapisać                     /rekrutacja/
│   └── Dofinansowanie                      /dofinansowania/
├── Dla firm                                /dla-firm/                         NOWA
├── O nas ▾
│   ├── O szkole                            /o-szkole/
│   ├── Kadra                               /kadra/
│   └── Prace absolwentów (filtry)          /prace-absolwentow/                NOWA
├── Blog                                    /blog/
│   └── {wpis} ×414                         /{slug}/            (bez zmian)
├── Kontakt                                 /kontakt/
└── [Zapytaj o kurs] (przycisk w nagłówku) → sekcja kontaktu na dole bieżącej strony; bez takiej sekcji → /kontakt/

Stopka:      Polityka prywatności /polityka-prywatnosci/ · Procedura reklamacyjna /procedura-reklamacyjna/
Techniczne:  404 · Dziękujemy po zapisie /dziekujemy/ · Dziękujemy po zapytaniu /dla-firm/dziekujemy/
```

Razem: 46 stron, 414 wpisów bloga (mapa XML publishingschool.pl, 28.11.2026) i 3 strony techniczne.

**Nie ma w mapie** (decyzja z 25.11): Oferty pracy, Firmy absolwentów, zimowisko dla młodzieży, Formularz zapisu jako osobna strona, Opinie jako osobna strona. Oferty pracy (`/oferty-pracy/`), Firmy absolwentów (`/firmy-absolwentow/`) i zimowisko (`/komputerowe-zimowisko-dla-mlodziezy-ferie-2026/`) jeszcze działają na publishingschool.pl (28.11.2026: kod 200, 2 linki ze strony głównej). Po wdrożeniu odpowiadają kodem **410**, bez przekierowań (decyzja z 28.11).

## 2. Sekcje na stronach (kotwice, nie podstrony)

| Strona | Sekcje |
|---|---|
| Strona główna | hero · pasek faktów · kursy roczne · dofinansowanie · kursy krótkie · kurs w Twoim terminie · o szkole · opinie · formularz `#kontakt` (29.11) |
| Kurs roczny | hero z ceną · pasek faktów · kotwice · dla kogo · czego nauczysz się (umiejętności i programy) · program `#program` · ścieżki zawodowe · cena i dofinansowanie `#cena` · FAQ `#faq` · kroki zapisu · formularz zapisu `#zapis` (krok 01 zapisu); bez prowadzących (29.11) |
| Kurs krótki | hero z terminem i ceną · program · prowadzący · cena · zapis albo „zapytaj o kolejną edycję”, gdy termin minął · FAQ |
| Dla firm | hero · logotypy i fakty · zakres szkoleń · 3 kroki współpracy · jak uczymy · KFS · FAQ · formularz `#zapytanie` |
| Wpis na blogu | treść · 1–2 powiązane kursy |

## 3. Nawigacja

**Nagłówek:** Kursy ▾ · Zapisy ▾ · Dla firm · O nas ▾ · Blog · Kontakt · **[Zapytaj o kurs]**

**[Zapytaj o kurs]** przewija do sekcji kontaktu na dole bieżącej strony: `#kontakt` (strona główna, katalog kursów krótkich), `#zapis` (kurs roczny i krótki), `#zapytanie` (Dla firm). Strony bez takiej sekcji (O nas, Kadra, Prace absolwentów, Jak się zapisać, Dofinansowanie, Kontakt) prowadzą do `/kontakt/`. Decyzja z 28.11.2026. Na `/dla-firm/` przycisk ma napis **„Zamów wycenę”** i przewija do `#zapytanie` (decyzja z 28.11.2026).

**Mega menu „Kursy”:** kolumna „Kursy roczne” (4 linki), kolumna „Kursy krótkie” (4 kategorie prowadzące do sekcji katalogu: `/kursy-krotkie/#web-design`, `#grafika-i-marketing`, `#dtp-i-druk`, `#grafika-3d`) i link „Wszystkie kursy krótkie”. Pojedynczych kursów krótkich nie ma w menu.

**Stopka:**

| Kursy | Zapisy | Szkoła | Kontakt |
|---|---|---|---|
| Grafika 3D | Jak się zapisać | O szkole | adres, telefony, e-mail |
| Web Designer UI/UX | Dofinansowanie | Kadra | godziny sekretariatu |
| Grafika DTP | | Prace absolwentów | |
| Graphic Designer | | Blog | |
| Kursy krótkie | | Dla firm | |

Na dole stopki: Polityka prywatności · Procedura reklamacyjna.

**Okruszki** zaczynają się od „Strona główna”. Człon bez własnej strony nie jest linkiem.

| Strona | Okruszki |
|---|---|
| Kurs krótki | Strona główna › Kursy krótkie › Blender 3D od podstaw |
| Kurs roczny | Strona główna › Grafika 3D |
| Wpis | Strona główna › Blog › {tytuł} |
| Kadra | Strona główna › O nas › Kadra |

## 4. Przekierowania 301 przy wdrożeniu

| Obecny adres | Nowy adres |
|---|---|
| `/najblizsze-kursy-2/` | `/kursy-krotkie/?sort=termin` |
| `/kurs-canva-tworzenie-rolek/` | `/kursy-krotkie/canva-grafiki-i-rolki/` |
| `/uczymy-wylacznie-praktycznie/` | `/o-szkole/` |
| `/filmy-o-szkole/` | `/o-szkole/` |
| `/fotogaleria-szkoly/` | `/o-szkole/` |
| `/projekty-dyplomowe-sluchaczy-grafiki-3d/` | `/prace-absolwentow/?kierunek=grafika-3d` |
| `/wizualizacje-3d-i-2d/` | `/prace-absolwentow/?kierunek=grafika-3d` |
| `/projekty-dyplomowe-sluchaczy-web-design/` | `/prace-absolwentow/?kierunek=web-design` |
| `/projekty-dyplomowe-poligrafii-i-reklamy/` | `/prace-absolwentow/?kierunek=grafika-dtp` |
| `/portfolia-absolwentow/` | `/prace-absolwentow/` |
| `/kurs-korekta-barwna-zdjec-do-druku/` | `/kursy-krotkie/photoshop-zaawansowany/` |
| `/kurs-storytelling-w-marketingu-i-reklamie/` | `/kursy-krotkie/?sort=termin` |

Dwa ostatnie wiersze to przekierowania, które już działają na WordPressie (28.11.2026: → `/kurs-photoshop-zaawansowany/` i → `/najblizsze-kursy-2/`). Nowy cel jest od razu końcowy, bez łańcucha.

**Kursy krótkie** — 30 kursów zmienia adres (decyzja z 28.11.2026):

| Obecny adres | Nowy adres |
|---|---|
| `/kurs-webflow-od-podstaw/` | `/kursy-krotkie/webflow-od-podstaw/` |
| `/kurs-wordpress/` | `/kursy-krotkie/wordpress-od-podstaw/` |
| `/kurs-ui-user-interface/` | `/kursy-krotkie/ui-user-interface/` |
| `/kurs-ux-2/` | `/kursy-krotkie/ux-user-experience/` |
| `/kurs-canva/` | `/kursy-krotkie/canva-grafiki-i-rolki/` |
| `/kurs-photoshop-dla-poczatkujacych/` | `/kursy-krotkie/photoshop-od-podstaw/` |
| `/kurs-photoshop-profesjonalna-edycja-zdjec-do-reklamy-i-social-mediow/` | `/kursy-krotkie/photoshop-edycja-zdjec/` |
| `/kurs-photoshop-grafiki-do-mediow-cyfrowych/` | `/kursy-krotkie/photoshop-grafiki-do-sieci/` |
| `/kurs-animacje-i-filmiki-do-mediow-cyfrowych/` | `/kursy-krotkie/animacje-w-photoshopie/` |
| `/kurs-photoshop-zaawansowany/` | `/kursy-krotkie/photoshop-zaawansowany/` |
| `/kurs-illustrator-dla-poczatkujacych/` | `/kursy-krotkie/illustrator-od-podstaw/` |
| `/kurs-illustrator-zaawansowany/` | `/kursy-krotkie/illustrator-zaawansowany/` |
| `/kurs-projektowanie-identyfikacji-wizualnej/` | `/kursy-krotkie/identyfikacja-wizualna/` |
| `/kurs-pierwsze-kroki-w-animacji/` | `/kursy-krotkie/pierwsze-kroki-w-animacji/` |
| `/kurs-tworzenie-animacji-w-after-effects/` | `/kursy-krotkie/animacje-w-after-effects/` |
| `/kurs-final-cut-pro-x/` | `/kursy-krotkie/montaz-w-final-cut-pro-x/` |
| `/kurs-copywritingu/` | `/kursy-krotkie/copywriting-z-ai/` |
| `/kurs-marketingu/` | `/kursy-krotkie/marketing-realnie/` |
| `/kurs-indesign-dla-poczatkujacych/` | `/kursy-krotkie/indesign-od-podstaw/` |
| `/kurs-indesign-sredniozaawansowany/` | `/kursy-krotkie/indesign-poziom-sredni/` |
| `/kurs-indesign-w-zaawansowanych-zastosowaniach/` | `/kursy-krotkie/indesign-zaawansowany/` |
| `/kurs-typografia-must-have-print-i-web-designerow/` | `/kursy-krotkie/typografia-w-projektowaniu/` |
| `/kurs-zarzadzanie-barwa/` | `/kursy-krotkie/zarzadzanie-barwa/` |
| `/kurs-techniki-drukowania-bez-tajemnic/` | `/kursy-krotkie/techniki-drukowania/` |
| `/kurs-materialy-poligraficzne/` | `/kursy-krotkie/materialy-poligraficzne/` |
| `/kurs-redakcji-i-korekty-publikacji/` | `/kursy-krotkie/redakcja-i-korekta/` |
| `/kurs-opakowania/` | `/kursy-krotkie/opakowania/` |
| `/kurs-blender-3d-od-podstaw/` | `/kursy-krotkie/blender-3d-od-podstaw/` |
| `/kurs-animacje-na-blender-3d/` | `/kursy-krotkie/animacje-na-blender-3d/` |
| `/kurs-mudbox/` | `/kursy-krotkie/mudbox/` |

**Kod 410, bez przekierowania:** `/oferty-pracy/`, `/firmy-absolwentow/`, `/komputerowe-zimowisko-dla-mlodziezy-ferie-2026/`.

**Do ustalenia przed wdrożeniem** (adresy z `sitemap_index.xml` publishingschool.pl, 28.11.2026, których nie ma w tej mapie):
- pełna lista przekierowań z WordPressa — znamy tylko dwie z tabeli wyżej;
- archiwa `/category/blog/`, `/category/oferty/` i 11 tagów `/tag/…` (kod 200);
- `/promocje-2/` i `/slide-anything-popup-preview/` (kod 200);
- paginacja bloga `/blog/page/2/` i dalej (kod 200).

## 5. Linkowanie wewnętrzne

| Strona | Linkuje do |
|---|---|
| Strona główna | 4 kursy roczne, Kursy krótkie, Dofinansowanie, Dla firm |
| Kurs roczny i krótki | Dofinansowanie (przy cenie), `#zapis`, Kadra, Dla firm |
| Kursy krótkie | każdy kurs (cała karta jest linkiem) |
| Dofinansowanie | Jak się zapisać, Dla firm (KFS) |
| Dla firm | kursy z sekcji „Zakres szkoleń”, Dofinansowanie, Kadra |
| Prace absolwentów | kurs roczny danego kierunku |
| Wpis na blogu | 1–2 powiązane kursy |
