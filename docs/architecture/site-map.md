# Mapa strony

Type: living
Status: in review

Docelowa mapa strony Publishing School, stan na 25.11.2026. Ustalona w rozmowie z właścicielem na podstawie propozycji z ChatGPT, menu na publishingschool.pl (sprawdzone 25.11.2026) i [decisions.md](../decisions.md). Analiza starej mapy i ekranu „Dla firm”: [site-architecture.md](site-architecture.md).

Zasada adresów: **zostają obecne adresy z publishingschool.pl**, płaskie i z `/` na końcu. Hierarchię pokazują menu i okruszki, nie ścieżka adresu.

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
│       │   ├── ★ Webflow od podstaw        /kurs-webflow-od-podstaw/
│       │   ├── ★ WordPress od podstaw      /kurs-wordpress/
│       │   ├── ★ UI – User Interface       /kurs-ui-user-interface/
│       │   └── ★ UX – User Experience      /kurs-ux-2/
│       ├── Grafika i marketing (14)
│       │   ├── ★ Canva – grafiki i rolki   /kurs-canva/
│       │   ├── ★ Photoshop od podstaw      /kurs-photoshop-dla-poczatkujacych/
│       │   ├── Photoshop – edycja zdjęć    /kurs-photoshop-profesjonalna-edycja-zdjec-do-reklamy-i-social-mediow/
│       │   ├── Photoshop – grafiki do sieci /kurs-photoshop-grafiki-do-mediow-cyfrowych/
│       │   ├── Animacje w Photoshopie      /kurs-animacje-i-filmiki-do-mediow-cyfrowych/
│       │   ├── Photoshop zaawansowany      /kurs-photoshop-zaawansowany/
│       │   ├── ★ Illustrator od podstaw    /kurs-illustrator-dla-poczatkujacych/
│       │   ├── Illustrator zaawansowany    /kurs-illustrator-zaawansowany/
│       │   ├── ★ Identyfikacja wizualna    /kurs-projektowanie-identyfikacji-wizualnej/
│       │   ├── Pierwsze kroki w animacji   /kurs-pierwsze-kroki-w-animacji/
│       │   ├── ★ Animacje w After Effects  /kurs-tworzenie-animacji-w-after-effects/
│       │   ├── Montaż w Final Cut Pro X    /kurs-final-cut-pro-x/
│       │   ├── Copywriting z AI            /kurs-copywritingu/
│       │   └── Marketing – realnie!        /kurs-marketingu/
│       ├── DTP i druk (9)
│       │   ├── ★ InDesign od podstaw       /kurs-indesign-dla-poczatkujacych/
│       │   ├── InDesign – poziom średni    /kurs-indesign-sredniozaawansowany/
│       │   ├── InDesign zaawansowany       /kurs-indesign-w-zaawansowanych-zastosowaniach/
│       │   ├── ★ Typografia w projektowaniu /kurs-typografia-must-have-print-i-web-designerow/
│       │   ├── ★ Zarządzanie barwą         /kurs-zarzadzanie-barwa/
│       │   ├── ★ Techniki drukowania       /kurs-techniki-drukowania-bez-tajemnic/
│       │   ├── Materiały poligraficzne     /kurs-materialy-poligraficzne/
│       │   ├── Redakcja i korekta          /kurs-redakcji-i-korekty-publikacji/
│       │   └── Opakowania                  /kurs-opakowania/
│       └── Grafika 3D (3)
│           ├── ★ Blender 3D od podstaw     /kurs-blender-3d-od-podstaw/
│           ├── ★ Animacje na Blender 3D    /kurs-animacje-na-blender-3d/
│           └── ★ Mudbox                    /kurs-mudbox/
├── Zapisy ▾
│   ├── Jak się zapisać                     /rekrutacja/
│   └── Dofinansowanie                      /dofinansowania/
├── Dla firm                                /dla-firm/                         NOWA
├── O nas ▾
│   ├── O szkole                            /o-szkole/
│   ├── Kadra                               /kadra/
│   └── Prace absolwentów (filtry)          /prace-absolwentow/                NOWA
├── Blog                                    /blog/
│   └── {wpis} ×411                         /{slug}/            (bez zmian)
├── Kontakt                                 /kontakt/
└── [Zapisz się] (przycisk w nagłówku)   →  /rekrutacja/

Stopka:      Polityka prywatności /polityka-prywatnosci/ · Procedura reklamacyjna /procedura-reklamacyjna/
Techniczne:  404 · Dziękujemy po zapisie /dziekujemy/ · Dziękujemy po zapytaniu /dla-firm/dziekujemy/
```

Razem: 46 stron, 411 wpisów bloga i 3 strony techniczne.

**Nie ma w mapie** (decyzja z 25.11): Oferty pracy, Firmy absolwentów, zimowisko dla młodzieży, Formularz zapisu jako osobna strona, Opinie jako osobna strona.

## 2. Sekcje na stronach (kotwice, nie podstrony)

| Strona | Sekcje |
|---|---|
| Kurs roczny | hero z ceną · dla kogo · program `#program` · narzędzia · prowadzący · cena i dofinansowanie `#cena` · zapis `#zapis` · FAQ `#faq` |
| Kurs krótki | hero z terminem i ceną · program · prowadzący · cena · zapis albo „zapytaj o kolejną edycję”, gdy termin minął · FAQ |
| Dla firm | hero · logotypy i fakty · zakres szkoleń · 3 kroki współpracy · jak uczymy · KFS · FAQ · formularz `#zapytanie` |
| Wpis na blogu | treść · 1–2 powiązane kursy |

## 3. Nawigacja

**Nagłówek:** Kursy ▾ · Zapisy ▾ · Dla firm · O nas ▾ · Blog · Kontakt · **[Zapisz się]**

**Mega menu „Kursy”:** kolumna „Kursy roczne” (4 linki), kolumna „Kursy krótkie” (4 kategorie prowadzące do katalogu z filtrem, np. `/kursy-krotkie/?kategoria=web-design`) i link „Wszystkie kursy krótkie”. Pojedynczych kursów krótkich nie ma w menu.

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
| `/kurs-canva-tworzenie-rolek/` | `/kurs-canva/` |
| `/uczymy-wylacznie-praktycznie/` | `/o-szkole/` |
| `/filmy-o-szkole/` | `/o-szkole/` |
| `/fotogaleria-szkoly/` | `/o-szkole/` |
| `/projekty-dyplomowe-sluchaczy-grafiki-3d/` | `/prace-absolwentow/?kierunek=grafika-3d` |
| `/wizualizacje-3d-i-2d/` | `/prace-absolwentow/?kierunek=grafika-3d` |
| `/projekty-dyplomowe-sluchaczy-web-design/` | `/prace-absolwentow/?kierunek=web-design` |
| `/projekty-dyplomowe-poligrafii-i-reklamy/` | `/prace-absolwentow/?kierunek=grafika-dtp` |
| `/portfolia-absolwentow/` | `/prace-absolwentow/` |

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
