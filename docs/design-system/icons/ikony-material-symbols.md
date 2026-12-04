# Ikony Material Symbols dla PS lo-fi

Type: living
Status: in review

Zestaw: **Material Symbols Outlined**, 24 px, weight 400, grade 0, fill 0 (w Art-icon z `Fill=Yes` wersja fill 1).
Źródło: https://fonts.google.com/icons (Google, licencja Apache 2.0).
Bezpośredni SVG: `https://raw.githubusercontent.com/google/material-design-icons/master/symbols/web/<nazwa>/materialsymbolsoutlined/<nazwa>_24px.svg`
Pobranie wszystkich naraz: `bash scripts/download-icons.sh` (zapis do `design/icons/material-symbols/`)

Inwentarz zrobiony 29.10.2026 na 11 stronach z sekcji „PS lo-fi” (3873:18430).

## A. Już używane — zostają (21)

| Ikona | Użycia | Gdzie |
|---|---|---|
| `chevron_right` | 172 | linki, przyciski, breadcrumb, stopka |
| `arrow_right_alt` | w komponencie Link | strzałka linku w stanie hover i active (Link `4310:11110`); dodana do kodu 3.12 (etap 2) |
| `check` | 89 | listy punktów, akordeony |
| `keyboard_arrow_up` / `keyboard_arrow_down` | 38 / 34 | akordeony, menu „Kurs”, „Zapisy”, „O nas” |
| `calendar_month` | 28 | terminy kursów, hero |
| `schedule` | 19 | czas trwania (karty kursów, prowadząca) |
| `location_on` | 14 | „Online i w Krakowie” |
| `chevron_left` | 11 | karuzele, paginacja |
| `school` | 7 | „Dyplom PL/EN” |
| `paid` | 7 | „Dofinansowanie” |
| `check_circle` | 6 | (do zamiany, patrz B) |
| `business_center` | 5 | „Prowadzisz firmę” |
| `monetization_on` | 4 | „Możliwe dofinansowanie KFS” w hero |
| `account_circle` | 15 | karty kursów na Home, Liście, Jak się zapisać |
| `alt_route`, `design_services`, `computer` | 2 | audience Kursu rocznego |
| `deployed_code`, `diamond_shine`, `radio_button_checked` | 1 | Kurs krótki, Home hero |

## B. Do zamiany — ikona nie pasuje do treści (9)

| Strona / sekcja | Tekst | Jest | Proponowana |
|---|---|---|---|
| Wszystkie / social-proof | Od 1998 roku | `calendar_month` | `history` |
| Wszystkie / social-proof | Szkoła w rejestrze MEN | `check_circle` | `verified` |
| Dla firm / social-proof | Faktura VAT | `school` | `receipt_long` |
| Dla firm / social-proof | Wniosek KFS | `paid` | `assignment` |
| Dla firm / audience | Tworzyć grafiki | `alt_route` | `palette` |
| Dla firm / audience | Składać publikacje | `design_services` | `menu_book` |
| Dla firm / audience | Rozwijać strony | `business_center` | `web` |
| Dla firm / audience | Pokazywać produkty | `computer` | `view_in_ar` |
| Kurs roczny / audience | Chcesz pracować na swoim | `computer` | `storefront` |

`account_circle` na kartach kursów nie ma podpisu. Jeśli oznacza prowadzącego, zamień na `person`; jeśli nic, usuń.

## C. Brakujące — treść ich potrzebuje (24)

| Ikona | Do czego |
|---|---|
| `download` | „Pobierz program (PDF)”, „Pobierz formularz” |
| `call` | „Zadzwoń: +48 504 068 626” |
| `mail` | „sekretariat@publishingschool.pl” |
| `videocam` | „Online na żywo przez Jitsi” |
| `payments` | „Raty 0%” w cenniku |
| `workspace_premium` | certyfikat z hologramem, Orły Edukacji |
| `star`, `star_half` | ocena 4,9/5 w Google (zamiast własnych `icon-my/star_rate`) |
| `menu`, `close` | nagłówek mobilny |
| `person`, `groups` | Dla firm: pojedynczy pracownik / szkolenie zamknięte |
| `work` | Dofinansowanie: Urząd pracy |
| `account_balance` | Dofinansowanie: KFS |
| `savings` | Dofinansowanie: Pożyczka |
| `handshake` | Dofinansowanie: Sponsoring |
| `percent` | Dofinansowanie: Ulga podatkowa |
| `edit_document` | Zapisy, krok: Wypełniasz formularz |
| `photo_camera` | Zapisy: 2 zdjęcia paszportowe |
| `forum` | Zapisy, krok: Krótka rozmowa |
| `contract` | Zapisy, krok: Kontrakt edukacyjny |
| `event` | Kursy krótkie, krok: Wybierasz termin |
| `credit_card` | Kursy krótkie, krok: Opłacasz miejsce |
| `mark_email_read` | Kursy krótkie, krok: Dostajesz potwierdzenie |

Ikon Facebook i LinkedIn w stopce Material Symbols nie zawiera — zostają z obecnej biblioteki.

## D. Stan po podmianie (29.10.2026) — czego brakuje w pliku

Podmienione ikonami, które już są na stronie „icon” w Figmie:

| Gdzie | Tekst | Było | Jest |
|---|---|---|---|
| Dla firm / social-proof | Faktura VAT | `school` | `description` (tymczasowo) |
| Dla firm / audience | Tworzyć grafiki | `alt_route` | `campaign` |
| Dla firm / audience | Składać publikacje | `design_services` | `menu_book` |
| Dla firm / audience | Rozwijać strony | `business_center` | `globe` |
| Dla firm / audience | Pokazywać produkty | `computer` | `deployed_code` |
| Kurs roczny / audience | Chcesz pracować na swoim | `computer` | `rocket_launch` |
| Kadra / hero | Dyrektor szkoły | `location_on` | `person` |
| Kadra / hero | Program kursów i kadra | `monetization_on` | `school` |
| Kadra / hero | Kontakt przez sekretariat | `calendar_month` | `call` |

**30.10.2026:** wszystkie 22 ikony poniżej są już zaimportowane na stronę „icon” w Figmie (24 px w sekcji „24px”, a `history`, `verified`, `receipt_long`, `assignment`, `workspace_premium` także 48 px). Pięć ikon z tabeli niżej jest podmienionych na stronach: `history` ×6, `verified` ×6, `receipt_long`, `assignment` i `workspace_premium` po ×1.

Wcześniej do pobrania — niepasujące, bo właściwej ikony nie było w pliku:

| Ikona | Gdzie zastąpi | Teraz |
|---|---|---|
| `history` | „Od 1998 roku” — social-proof na 7 stronach | `calendar_month` |
| `verified` | „Szkoła w rejestrze MEN” — social-proof na 6 stronach | `check_circle` |
| `receipt_long` | „Faktura VAT” — Dla firm | `description` |
| `assignment` | „Wniosek KFS” — Dla firm | `paid` |
| `workspace_premium` | „6 lat” doświadczenia prowadzącej — Kurs krótki | `schedule` |

Do pobrania — brakujące w pliku, potrzebne dla treści z listy C:
`download`, `videocam`, `payments`, `star_half`, `groups`, `work`, `account_balance`, `savings`, `handshake`, `percent`, `edit_document`, `photo_camera`, `forum`, `contract`, `event`, `credit_card`, `mark_email_read`.

Same te ikony pobierzesz poleceniem `bash scripts/download-icons.sh design/icons/material-symbols --missing`.

**02.11.2026:** dodane `content_copy` (6049:25710) i `info` (6049:25717), 24 px, w ramce „24px” na stronie „icon”. SVG w `design/icons/material-symbols/` i `design/icons/material-symbols/fill/`. Na stronie Kontakt `content_copy` stoi przy numerze konta, a `info` przy dopiskach w kartach z danymi (zamiast checkboxa i `workspace_premium`).
