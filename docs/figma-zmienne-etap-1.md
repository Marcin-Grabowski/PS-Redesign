# Zmienne Figma — etap 1 (26.10.2026)

Plik: [PS-Lo-Fi](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi). Zmiany w istniejących kolekcjach `Primitive` i `Semantic`. Identyfikatory zmiennych się nie zmieniły, więc podpięcia na ekranach i w komponentach zostały.

## Zmienione wartości

| Zmienna (nowa nazwa) | Było | Jest | Powód |
|---|---|---|---|
| `color/text/link` | teal/500 | teal/800 | kontrast 2,43 → 6,32 |
| `color/text/link-hover` | teal/500 | teal/900 | hover był identyczny z default |
| `color/text/muted` | neutral/500 | neutral/600 | na `bg/alt` 4,35 → 7,17 |
| `component/link/primary/default` | teal/600 | teal/800 | kontrast 3,26 → 6,32 |
| `component/link/primary/hover`, `active` | teal/600 | teal/900 | hover był identyczny z default |
| `component/link/secondary/hover` | neutral/950 | magenta/600 | hover był identyczny z default |
| `component/badge/secondary/fill` | teal/600 | teal/800 | biały tekst 3,26 → 6,32 |
| `component/badge/secondary/text-duo` | teal/600 | teal/800 | na teal/100 2,59 → 5,02 |
| `component/badge/tertiary/text` | base/white | olive/950 | na olive/500 2,19 → 5,87 |
| `typography/h1…h4/size` | wszystkie 5xl | 5xl / 4xl / 3xl / 2xl | wszystkie wskazywały na 48 px |
| `typography/body-lg`, `body`, `body-sm`, `label` `/size` | wszystkie 5xl | lg / base / sm / xs | jw. |
| `padding/8`, `gap/8` | 36 | 32 | zgodność z `size/8` |

## Zakresy (scopes)

- Kolory prymitywne: puste — nie pojawiają się w panelu wyboru, istniejące podpięcia działają.
- Typografia prymitywna: `FONT_SIZE`, `LINE_HEIGHT`, `FONT_WEIGHT`, `FONT_FAMILY`.
- Tekst i linki: `TEXT_FILL` + `SHAPE_FILL` (strzałki przy linkach). Tła: `FRAME_FILL` + `SHAPE_FILL`. Obramowania i focus ring: `STROKE_COLOR`. Ikony: `SHAPE_FILL` + `STROKE_COLOR`. Elementy używane i jako wypełnienie, i jako obrys (marka, przyciski secondary/ghost, outline, card hover): `ALL_FILLS` + `STROKE_COLOR`.
- Rozmiary fontu: `FONT_SIZE`; rozmiary ikon i `hero/max-width`: `WIDTH_HEIGHT`; padding ikon: `GAP`.

## Primitive — reguły zmiany nazw

| Było | Jest |
|---|---|
| `color/Brand/{magenta,teal,olive}/N` | `color/{magenta,teal,olive}/N` |
| `color/Functional/{neutral,red,green,orange,yellow,blue,navy}/N` | `color/{…}/N` |
| `color/Base/{white,black}` | `color/base/{white,black}` |
| `color/Brand/{primary,secondary,tertiary}` | `_deprecated/color/brand-{…}` (duplikat `color/brand/*` z Semantic) |
| `Number` | `_deprecated/number` |
| `Size/*` | `size/*` |
| `border/*` | `border-width/*` |
| `Typography/font-family/Primary` | `typography/family/primary` |
| `Typography/font-{weight,size}/*` | `typography/{weight,size}/*` |
| `Typography/line-height/*` | `typography/line-height/*` |

## Semantic — nowe nazwy

| Było | Jest |
|---|---|
| `Body/Typography/color/primary` | `color/text/primary` |
| `Body/Typography/color/secondary` | `color/text/brand` |
| `Body/Typography/color/tertiary` | `color/text/muted` |
| `Body/Typography/color/inverse` | `color/text/inverse` |
| `Body/Typography/color/link-defolt` | `color/text/link` |
| `Body/Typography/color/link-hover` | `color/text/link-hover` |
| `Body/Typography/color/nav-link-{defolt,hover}` | `component/nav-link/text/{default,hover}` |
| `Body/bg/{page,alt,surface}` | `color/bg/{page,alt,surface}` |
| `Body/border/{primary,secondary,tertiary}` | `color/border/{strong,default,subtle}` |
| `Brand/*` | `color/brand/*` |
| `Body/Typography/Heading/h1…h4` | `typography/h1…h4/size` |
| `Body/Typography/Body/{large,base,small}` | `typography/{body-lg,body,body-sm}/size` |
| `Body/Typography/Label/small` | `typography/label/size` |
| `Icon/color/{prmiary,secondary,disabled,inverse}` | `color/icon/{brand,primary,disabled,inverse}` |
| `Icon/color/{bg,bg-secondary}` | `color/icon/{bg-brand,bg-muted}` |
| `Icon/size/{sm,md,l,xl}` | `component/icon/size/{sm,md,lg,xl}` |
| `Icon/padding/{sm,md,l}` | `component/icon/padding/{sm,md,lg}` |
| `Button/Primary/{default,hover,active,disabled}` | `component/button/primary/bg/{…}` |
| `Button/Primary/{text,text-disabled}` | `component/button/primary/text/{default,disabled}` |
| `Button/Primary/focusRing` | `component/button/primary/focus-ring` |
| `Button/secondary/{default-outline,hover,active,disabled-outline}` | `component/button/secondary/{default,hover,active,disabled}` |
| `Button/secondary/text-fill` | `component/button/secondary/bg` |
| `Button/secondary/focusRing` | `component/button/secondary/focus-ring` |
| `Button/Ghost/*` (`focusRing`) | `component/button/ghost/*` (`focus-ring`) |
| `Button/Link/{Primary,Secondary,Nav}/*` | `component/link/{primary,secondary,nav}/*` |
| `Badge/{Primary,Secondary,Tertiray}/Default` | `component/badge/{primary,secondary,tertiary}/text` |
| `Badge/*/{Fill,Outline,bg duo,text duo}` | `component/badge/*/{fill,outline,bg-duo,text-duo}` |
| `Card/Primary/{hover,bg}` | `component/card/{hover,bg}` |
| `Acordion/Primary/{default,hover}` | `component/accordion/{default,hover}` |
| `Breadcrumb/*`, `Anchor Nav/*` | `component/breadcrumb/*`, `component/anchor-nav/*` (`Default` → `default`) |
| `hero/max-width` | `component/hero/max-width` |
| `Filter/*` | `prototype/filter/{dtp-i-druk,grafika-i-marketing,3d,web-design,show-more}` |
| `test/sh1…8` | `prototype/test/sh1…8` |
| `Body/s`, `Body/large 5` | `_deprecated/body-s`, `_deprecated/body-large-5` |

## Do zrobienia później

- Usunąć grupę `_deprecated/*`, gdy potwierdzimy, że nic jej nie używa.
- Nazwy wariantów komponentów (`State=Defolt`, `Filrer=`) — osobno, bo zmiana może rozjechać nadpisania.
- Tokeny stanów formularza (`color/status/*`), wspólny focus ring, tryb Mobile dla typografii.
- Przepiąć ręcznie wpisane `#00b7cc` i `#b04090` na zmienne.
- Etap 2: osobne kolekcje Component i Prototype.
