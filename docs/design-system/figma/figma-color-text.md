# color/text — korekta (03.11.2026)

Type: living
Status: in review

Plik: [PS-Lo-Fi](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi), kolekcja `Semantic`.

## Co było nie tak

- Opisy nie pasowały do wartości. `color/text/brand` (magenta) miał opis „Secondary text — medium gray”, `muted` (neutral/600) „Tertiary text — light gray”, `inverse` „Secondary text — medium gray”, a `link-hover` „Link text — brand primary”.
- Brakowało ról, które mają uznane systemy (Material, Atlassian, Polaris): tekstu nieaktywnego, tekstu na wypełnieniu marki i tekstów statusów. Komponenty brały wtedy prymitywy bezpośrednio, np. `color/base/white` w przycisku primary i badge'ach.
- Żaden token nie miał code syntax, więc nie było wiadomo, która zmienna CSS mu odpowiada.

## Zestaw po korekcie

Kontrast liczony na białym tle (`color/bg/page`). Wymóg WCAG AA dla zwykłego tekstu to 4,5:1.

| Token | Prymityw | Do czego | Kontrast | CSS |
|---|---|---|---|---|
| `primary` | neutral/900 | nagłówki, treść | 17,9:1 | `var(--foreground)` |
| `muted` | neutral/600 | opisy, metadane, podpisy | 7,8:1 | `var(--muted-foreground)` |
| `disabled` | neutral/400 | elementy nieaktywne | 2,5:1 (wyjątek WCAG) | — |
| `inverse` | neutral/50 | tekst na ciemnym tle | 10,8:1 na magenta/800 | — |
| `brand` | magenta/500 | wyróżnienia w kolorze marki, nie linki | 5,3:1 | — |
| `on-brand` **nowy** | base/white | tekst na wypełnieniu marki | 5,3:1 na magenta/500 | `var(--primary-foreground)` |
| `link` | magenta/500 | link w treści | 5,3:1 | — |
| `link-hover` | magenta/600 | link hover/active | 6,8:1 | — |
| `error` **nowy** | red/600 | błędy, walidacja | 6,9:1 | `var(--destructive)` |
| `success` **nowy** | green/600 | potwierdzenia | 6,4:1 | — |
| `warning` **nowy** | amber/700 | ostrzeżenia | 6,3:1 | — |
| `info` **nowy** | blue/700 | informacje | 6,7:1 | — |

- Wszystkie tokeny są aliasami prymitywów i mają zakres `TEXT_FILL` + `SHAPE_FILL`. `SHAPE_FILL` zostaje, bo te same kolory mają ikony obok tekstu.
- Nazwy istniejących tokenów się nie zmieniły, więc podpięcia na ekranach zostały.
- Code syntax ustawiłem tylko tam, gdzie w `app/app/globals.css` jest odpowiednik. Pozostałe tokeny trzeba dodać do CSS.

## Świadome decyzje

- **Bez `secondary` i `tertiary`.** Kod używa nazwy `muted` (konwencja shadcn), więc zostaje jeden poziom tekstu pomocniczego. Gdyby był potrzebny drugi, `neutral/700` dałby 10,4:1.
- **`brand` i `link` mają ten sam kolor, ale różne role.** Link może w przyszłości dostać podkreślenie albo inny odcień bez zmiany wyróżnień.

## Przepięcie komponentów i warstw (03.11.2026)

### Tokeny komponentów wskazują na color/text

20 tokenów `component/*` przestało wskazywać wprost na prymitywy i jest teraz aliasem roli tekstu. Dzięki temu układ ma trzy warstwy: prymityw → `color/text/*` → `component/*`.

| Token komponentu | → |
|---|---|
| `button/primary/text/default`, `badge/primary/text`, `badge/secondary/text` | `color/text/on-brand` |
| `link/primary/default`, `link/nav/hover`, `nav-link/text/hover` | `color/text/link` |
| `link/primary/hover`, `link/secondary/hover`, `link/nav/active`, `breadcrumb/hover`, `breadcrumb/active`, `anchor-nav/active` | `color/text/link-hover` |
| `link/primary/disabled`, `link/secondary/disabled`, `link/nav/disabled`, `breadcrumb/disabled` | `color/text/disabled` |
| `breadcrumb/default`, `anchor-nav/hover` | `color/text/primary` |
| `anchor-nav/default` | `color/text/muted` |
| `accordion/hover` | `color/text/brand` |

Jedyna zmiana wyglądu: `link/primary/hover` dostał `magenta/600`. Wcześniej miał `magenta/500`, czyli ten sam kolor co stan domyślny. Pozostałe wartości się nie zmieniły.

### Warstwy tekstu podpięte wprost pod prymitywy

| Strona | Było | Jest | Ile |
|---|---|---|---|
| Buttons | `magenta/500` (tertiary, `variant=3` hover/active) | `color/text/brand` | 5 |
| Buttons | `base/white` (`variant=3`, przezroczyste tło na ciemnym) | `color/text/inverse` (#fafafa zamiast #ffffff) | 1 |
| Work | `magenta/500` (nadtytuł, przycisk w CTA final) | `color/text/brand` | 2 |
| Work, Card, Slider | `base/white` (inicjały w awatarach) | `color/text/on-brand` | 35 |
| Slider | `magenta/500` („Opinie”) | `color/text/brand` | 4 |
| Badge | `base/white` (tekst na wypełnieniu) | `color/text/on-brand` | 5 |
| Components | `magenta/600` (AnchorLink hover) | `color/text/link-hover` | 1 |

Teksty w instancjach przycisków na stronie Work same przejęły zmianę z komponentu głównego.

### Zostawione celowo (do decyzji)

- `teal/950` w „Split accordion” (Work, 7 warstw). Nie ma dla niego roli tekstu. Najbliżej jest `primary`, ale to zmiana koloru z teal na grafit.
- `red/500` w Badge `State=Destructive` (5 warstw). Bliski jest `color/text/error` (`red/600`), ale to inny odcień.
- `red/600` na „Home” w `AnchorLink` (`Type=Hover/active`, strona Components) wygląda na błąd: hover linku na czerwono. Zostawiłem prymityw.
- `neutral/950` na stronie Components (10 warstw, głównie nieużywany `Scrollspy`).
- `component/button/primary/text/disabled` (`neutral/500`) i `component/badge/tertiary/text` (`olive/950`). Nie mają odpowiednika o tej samej wartości.
- Duplikat `component/nav-link/text/*` i `component/link/nav/*`: teraz wskazują na te same role, ale scalenie wymaga podmiany powiązań.

## Link na ciemnym tle (03.11.2026)

Komponent `Link` ma właściwość `Surface` (light, dark). `Type=Secondary, Surface=dark` (dawniej `Type=new`, potem `Type=Inverse`) służy do użycia na ciemnym tle, np. na karcie z gradientem `magenta-glow`. Tekst, strzałki i podkreślenie są podpięte pod nowe tokeny:

| Token | → | Kontrast na magenta/700–950 |
|---|---|---|
| `component/link/secondary-inverse/default` | `color/text/inverse` | 8,3–16,6:1 |
| `component/link/secondary-inverse/hover` | `color/magenta/200` | 4,6–9,1:1 |
| `component/link/secondary-inverse/active` | `color/magenta/100` | 6,2–12,3:1 |
| `component/link/secondary-inverse/disabled` | `color/neutral/500` | wyjątek WCAG |

## Przycisk: Surface light/dark (03.11.2026)

Komponent `button` ma trzy właściwości: `state` (default, hover, active, disabled), `variant` (primary, secondary) i `Surface` (light, dark).

| Dawniej | Teraz |
|---|---|
| `variant=primary` | `variant=primary, Surface=light` |
| `variant=Secondary` | `variant=secondary, Surface=light` |
| `variant=tertiary` (biały przycisk) | `variant=primary, Surface=dark` |
| `variant=3` (biały kontur) | `variant=secondary, Surface=dark` |

Warianty dark są podpięte pod nowe tokeny zamiast gołych prymitywów:
- `component/button/primary-inverse/bg/{default,hover,active,disabled}`;
- `component/button/primary-inverse/text/{default,disabled}`;
- `component/button/secondary-inverse/border/default`, `bg/hover`, `text/{default,hover}`, `disabled`.

Wartości kolorów się nie zmieniły.

Na ekranach jest 348 instancji przycisku i wszystkie są nadal podpięte. Przyciski stojące na ciemnych kartach trzeba przełączyć na `Surface=dark`, np. „Pobierz formularz” i „Zobacz wszystkie opcje dofinansowania” (ten ma dziś kontrast 3:1).

## Nazewnictwo „inverse” — skąd i jak

„Inverse” to standardowa nazwa koloru na odwrotnym, czyli ciemnym, tle:
- **Material 3:** role `inverse-surface`, `inverse-on-surface`, `inverse-primary`;
- **Atlassian:** `color.text.inverse`, `color.icon.inverse`, `color.background.inverse.subtle`;
- **Shopify Polaris:** `text-inverse`, `bg-fill-inverse`;
- **IBM Carbon:** `text-inverse`, `icon-inverse`;
- **Salesforce Lightning:** wariant przycisku `inverse`.

W samych komponentach systemy częściej opisują tło, na którym element stoi, niż nazywają wariant „inverse”. Adobe Spectrum ma u przycisku `staticColor = white | black`, a Carbon i Material przełączają motyw całego obszaru.

**Przyjęta zasada w tym pliku:**
- **Tokeny:** sufiks `-inverse` w nazwie roli: `color/text/inverse`, `component/button/primary-inverse/*`, `component/button/secondary-inverse/*`, `component/link/secondary-inverse/*`.
- **Komponenty:** właściwość `Surface = light | dark` (przycisk, link, `Section / Text + accordion`). Wybierasz rodzaj elementu i tło, na którym stoi. Komponent sam bierze tokeny `-inverse` dla `dark`.

## Do zrobienia

- Dodać do `globals.css` zmienne dla `brand`, `link`, `success`, `warning`, `info` i uzupełnić code syntax.
