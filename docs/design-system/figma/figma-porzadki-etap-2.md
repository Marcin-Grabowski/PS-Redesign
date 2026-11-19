# Porządki w Figmie — etap 2 (01.11.2026)

Type: snapshot

Plik: [PS-Lo-Fi](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi). Sprawdzone wszystkie 47 stron.

„Nieużywane” znaczy: nie jest podpięte do żadnej warstwy ani stylu i żaden używany token nie wskazuje na nie aliasem. Zmienne `prototype/*` pominięte celowo.

## Co zmieniłem

### Usunięte duplikaty (każdy miał 0 użyć)

| Co | Gdzie | Zostaje zamiast |
|---|---|---|
| `button-test` | Buttons | `button` |
| `Breadcrumbs` | Components | `breadcrumb` (strona Breadcrumb) |
| `Button With Text & Icon` | Link | `Link` (strona Buttons) |
| ikona `menu_book` 24 px i 48 px (druga kopia) | icon | pierwsza kopia o tej samej nazwie |
| ikona `check_circle` 24 px i 48 px (druga kopia) | icon | pierwsza kopia o tej samej nazwie |
| `_deprecated/color/brand-{primary,secondary,tertiary}` | Primitive | `color/brand/*` w Semantic |
| `color/base/black` (#0a0a0a) | Primitive | `color/neutral/950` (ta sama wartość) |

### Poprawione błędy językowe

| Było | Jest | Gdzie |
|---|---|---|
| `sicky Anchor Nav` | `Sticky Anchor Nav` | strona |
| `Carusel` | `Carousel` | strona |
| `Navugation` | `Navigation` | strona |
| `do poopraiwenia`, `do pooprawienia` | `do poprawienia` | strony Pagination, Breadcrumb |
| `rigth icon` | `right icon` | `button`, właściwość |
| `variant=tertiray` | `variant=tertiary` | `button`, 4 warianty |
| `show rigt icon` | `show right icon` | `Link`, właściwość |
| `State=Defolt` | `State=Default` | `Link`, 3 warianty |
| `State=Disable` | `State=Disabled` | `Button Icon`, 2 warianty |
| `Sldier gallery`, `Photo=Thre` | `Slider gallery`, `Photo=Three` | Slider/Carousel |
| `Filrer=…`, `Najblizsze` | `Filter=…`, `Najbliższe` | `List kursów` (oba zestawy) |
| `blog-lsit`, `Photo=rigth` | `blog-list`, `Photo=right` | Work |
| `iamge` | `image` | Work |
| `Anachor-section` | `Anchor-section` | Work |

### Przepięte powiązania do usuniętych zmiennych (02.11.2026)

Część warstw i stylów wskazywała na zmienne z usuniętych kolekcji. Przepiąłem je na obecne tokeny o tej samej wartości, więc nic się wizualnie nie zmieniło.

| Było (usunięta kolekcja) | Jest | Gdzie |
|---|---|---|
| `Typography/font-size/base` (16) | `typography/size/base` | styl `text-base/normal` |
| `Typography/Primary` (Inter) | `typography/family/primary` | style `text-base/normal`, `4xl/semibold`, `4xl/bold` |
| `gap/1-5` (6) | `size/1-5` (nie ma `gap/1-5`) | 79 odstępów, m.in. `header`, `nav-menu-courses`, Components |
| `gap/2`, `gap/3`, `gap/4`, `gap/6`, `gap/8`, `gap/12` | lokalne `gap/*` o tej samej nazwie | 38 odstępów, 2 paddingi, 1 wysokość (Assets) |
| `gap/9` (36) | `size/9` (nie ma `gap/9`) | 1 odstęp (Work) |
| `color/Tailwind/zinc/950` (#09090b) | `color/neutral/950` (#0a0a0a) | 1 wypełnienie (Components) |
| `Icon/color/3d` | `color/teal/200` | ikony w `nav-menu-courses` (nadpisania w instancjach) |
| `Icon/color/reklama` | `color/olive/200` | jw. |
| `Icon/color/dtp` | `color/green/200` | jw. |

Większość z ponad 100 trafień w instancjach poprawiła się sama po przepięciu komponentów głównych. Ręcznie poprawiłem tylko 5 nadpisań kolorów ikon. Ponowne sprawdzenie stron Work, Components, Accordion, Anchor Nav, Slider, Inne, Card i Assets, a także stylów i aliasów, nie znalazło już żadnego odwołania do nieistniejącej zmiennej.

Uwaga: kolory ikon kategorii (teal, olive i green w tonie 200) nie pasują do tokenów `color/category/*`. Na przykład DTP ma w kategoriach niebieski, a ikona dostała zielony. Zachowałem obecny wygląd, ale do ujednolicenia warto przepiąć je na `color/category/*/bg`.

Zmiany nazw nie odpinają instancji. Po zmianach wszystkie 4188 instancji na stronie Work ma komponent główny.

## Do decyzji (nie ruszałem)

- `Link` ma teraz dwie właściwości boolean: `Show right icon` i `show right icon`. Trzeba je scalić ręcznie, bo instancje mogą używać obu.
- Strona Work: pary o tej samej nazwie mają różne warianty, więc to nie kopie, tylko wersje robocze. Dotyczy to `List kursów` (stara z `Cards=6/12/18` i nowa z filtrem), `social-proof` (używany 1 wariant albo 2 nieużywane) i `Input` ×2.
- `Switch`: osobne komplety na stronach Inne, Switch [NEW] i Switch. Wszystkie są używane, więc scalenie wymaga podmiany instancji.

## Nieużywane — zmienne (238)

### Primitive (171)

- **Kolory:**
  - `neutral/700`;
  - `red/` 50, 200, 300, 400, 700, 800, 900, 950;
  - `teal/` 200–700, 900;
  - `magenta/` 400, 900, 950;
  - `orange/` 50, 200–700, 900, 950;
  - `blue/` 50, 200–600, 800, 900, 950;
  - całe palety: `green`, `olive`, `yellow`, `navy`, `amber` (po 11 odcieni).
- **size:** 0, px, 1-5, 2-5, 3-5, 5, 7, 9, 10, 11, 28, 32, 36, 64, 80.
- **padding:** 7, 12, 28. **gap:** 7, 24, 40.
- **radius:** none, xs, sm, md, lg, full. **border-width:** none, medium, thick.
- **opacity:** wszystkie 5. **breakpoint:** wszystkie 5. **duration:** wszystkie 6. **easing:** wszystkie 5.
- **typography:** 28 z 29 (family, 4 grubości, 11 rozmiarów, 12 interlinii; używany jest tylko `size/5xl`, przez `_deprecated/body-large-5`). Style tekstu są podpięte pod zdalne zmienne z kitu (`font/size/*`, `font/leading/*`, `font/weight/*`), a nie pod te.

### Semantic (67)

- `typography/{h1,h2,h3,h4,body-lg,body,body-sm,label}/size`, `_deprecated/body-s`
- `color/text/link-hover`, `color/border/{strong,default}`, `color/bg/{subtle,inverse,brand}`, `color/brand/{secondary,tertiary}`, `color/icon/disabled`
- `color/category/{grafika-3d,dtp-i-druk,web-i-ux,grafika-i-marketing}/accent`
- `component/button/primary/focus-ring`, `component/button/secondary/focus-ring`, `component/button/ghost/*` (5)
- `component/link/primary/focus`, `component/link/secondary/*` (5), `component/link/nav/*` (5)
- `component/breadcrumb/hover`, `component/anchor-nav/*` (3)
- `component/badge/primary/{text,fill,bg-duo,text-duo}`, `component/badge/secondary/*` (5), `component/badge/tertiary/*` (5)
- `component/card/{hover,bg}`, `component/accordion/{default,hover}`
- `component/icon/size/{lg,xl}`, `component/icon/padding/{md,lg}`, `component/hero/max-width`

Wniosek: żaden focus ring nie jest użyty. Badge, Card, Accordion i Anchor Nav są podpięte pod prymitywy albo tokeny kategorii, a nie pod swoje tokeny komponentowe.

## Nieużywane — style (26)

- Tekst:
  - `text-xs/{medium,semibold,bold}`, `text-sm/{light,bold}`, `text-base/bold`, `text-lg/{light,bold}`;
  - `2xl/{light,bold}`, `3xl/{light,normal,semibold,bold}`, `4xl/{light,bold}`, `5xl/{light,bold}`;
  - `6xl/*` (wszystkie 5).
- Efekty: `Shadow/xs`, `Shadow/xl`, `Shadow/2xl`.

## Nieużywane — komponenty

- **Work:** `List kursów` (wersja z filtrem), `social-proof` (z 2 wariantami), `Lista rekrutacja`, `Blog-list` (obok jest używany `blog-list`), `funding-tabs/content-akordeon`.
- **Components:** `Scrollspy`. **Card:** `Card/new/Default`.
- **Ikony, 24 px (57):**
  - strzałki i nawigacja: `keyboard_double_arrow_*` (4), `alt_route`, `unfold_less`, `unfold_more`, `dehaze`;
  - edycja: `edit`, `edit_line`, `edit_document`, `code_xml`, `add_ad`, `print_add`, `add_2`, `remove`, `close`, `check_box`, `search`;
  - kursy i treści: `rocket_launch`, `business_center`, `deployed_code`, `campaign`, `menu_book`, `local_library`, `dictionary`, `attach_money`, `attachment`, `contract`, `new_label`, `topic`;
  - urządzenia i układ: `jamboard_kiosk`, `design_services`, `computer`, `monitor`, `screenshot_monitor`, `tile_small`, `tile_large`, `diamond`, `globe`, `tenancy`, `linked_services`;
  - pozostałe: `radio_button_unchecked`, `cottage`, `alarm`, `savings`, `download`, `videocam`, `event`, `forum`, `work`, `percent`, `groups`, `photo_camera`, `mark_email_read`, `handshake`, `star_half`.
- **Ikony, 48 px (58 z 69):** używanych jest tylko 11: `check_circle`, `rocket_launch`, `business_center`, `deployed_code`, `campaign`, `menu_book`, `school`, `design_services`, `account_circle`, `globe`, `paid`. Reszta kompletu 48 px nie ma żadnego użycia.
- **Zdjęcia media/\* (25 z 33):** wszystkie poza `people-designer-swatches`, `people-classroom`, `workspace-laptop-code`, `workspace-laptop-code-closeup`, `3d-logo-cube`, `people-portrait-woman`, `people-designer-tablet`, `people-at-desk`.
