# Kolory: Figma a Tailwind CSS

Type: living
Status: in review

Projekt: PS-Lo-Fi
Podstawa: propozycja uproszczenia grupy `color/` z rozdz. 15 pliku [design-system.md](design-system.md). Tła (rozdz. 1) są już wprowadzone w Figmie według zasad shadcn. Tekst bez zmian. Pozostałe grupy to nadal propozycja.

Porównanie dotyczy Tailwind CSS v4. Kolory definiuje się tam w `@theme` jako zmienne `--color-*`, a z każdej zmiennej Tailwind sam tworzy klasy `bg-`, `text-`, `border-` i `ring-`. Kolumna shadcn pokazuje nazwy, których shadcn/ui używa w projektach na Tailwindzie. Kreska oznacza, że shadcn nie ma takiej nazwy w standardzie.

---

## 1. Tła — wprowadzone w Figmie według zasad shadcn (2026-11-17)

| Figma | Wartość | Tailwind `@theme` | Klasa | shadcn | Zastosowanie |
|---|---|---|---|---|---|
| `bg/background` | white | `--color-background` | `bg-background` | `background` | Strona, sekcja domyślna |
| `bg/card` | neutral/100 | `--color-card` | `bg-card` | `card` | Karta, pozycja akordeonu |
| `bg/popover` | white | `--color-popover` | `bg-popover` | `popover` | Mega menu, lista rozwijana |
| `bg/muted` | neutral/100 | `--color-muted` | `bg-muted` | `muted` | Sekcja naprzemienna, wyłączone pole |
| `bg/accent` | magenta/50 | `--color-accent` | `bg-accent` | `accent` | Podświetlenie: hover ghost, pozycji listy, checkboxa |
| `bg/inverse` | neutral/950 | `--color-inverse` | `bg-inverse` | — | Małe ciemne elementy |
| `bg/on-gradient` | white 15% | brak, modyfikator | `bg-white/15` | — | Karta na gradiencie |
| `bg/on-gradient-hover` | white 25% | brak, modyfikator | `hover:bg-white/25` | — | Hover na gradiencie |

Zmiany w Figmie:
- **Zmiany nazw (te same ID):** `bg/body` na `bg/background`, `bg/alternate` na `bg/muted`, `bg/brand-subtle` na `bg/accent`.
- **Nowe:** `bg/card` (neutral/100) i `bg/popover` (white).
- **Podział:** karty, pozycje akordeonu i luźne karty (ok. 190 warstw) korzystają z `bg/card`. Mega menu i lista rozwijana (17) z `bg/popover`. Sekcje naprzemienne, wyłączone pola i ramki dokumentacji zostają na `bg/muted`.
- **Wygląd bez zmian:** `card` i `muted` mają dziś ten sam kolor, a `popover` ten sam co `background`. Rozdzielenie pozwala później zmienić np. tylko karty, bez ruszania sekcji.

## 2. Tekst

| Figma | Wartość | Tailwind `@theme` | Klasa | shadcn |
|---|---|---|---|---|
| `text/primary` | neutral/950 | `--color-foreground` | `text-foreground` | `foreground` |
| `text/secondary` | neutral/700 | `--color-muted-foreground` | `text-muted-foreground` | `muted-foreground` |
| `text/inverse` | white | `--color-inverse-foreground` | `text-inverse-foreground` | `primary-foreground` |
| `text/disabled` | neutral/400 | brak, stan | `disabled:opacity-50` | — |

## 3. Marka — bez osobnej grupy (2026-11-17)

Grupa `color/brand` została usunięta. Kolor marki występuje tylko w zmiennych komponentów, które wskazują wprost paletę.

| Figma | Wartość | Tailwind / shadcn |
|---|---|---|
| `component/button/primary/bg/default` | magenta/500 | `--primary`, `bg-primary` |
| `component/button/primary/bg/hover`, `active` | magenta/600, 700 | `hover:bg-primary/90` albo osobne `--primary-hover` |
| `component/input/control-checked` | magenta/500 | `--primary` (checkbox, switch) |
| `component/badge/important/accent` | magenta/500 | klasa badge'a |
| `component/decoration/primary` | magenta/500 | klasa dekoracji, np. `bg-magenta-500` |
| `component/decoration/secondary` | teal/500 | `bg-teal-500` |

W kodzie `--primary` nadal istnieje, bo wymaga go shadcn. Odpowiada mu zmienna przycisku, nie osobna grupa marki.

## 4. Linie, statusy, focus

| Figma | Wartość | Tailwind `@theme` | Klasa | shadcn |
|---|---|---|---|---|
| `border/default` | neutral/200 | `--color-border` | `border-border` | `border` |
| `component/input/border` | neutral/500 | `--color-input` | `border-input` | `input` |
| `status/error` | red/700 | `--color-destructive` | `text-destructive`, `border-destructive` | `destructive` |
| `status/success` | green/600 | `--color-success` | `text-success` | — |
| `status/warning` | amber/700 | `--color-warning` | `text-warning` | — |
| `status/info` | teal/800 | `--color-info` | `text-info` | — |
| `focus/default` | teal/700 | `--color-ring` | `focus-visible:ring-ring` | `ring` |
| `focus/inverse` | teal/200 | `--color-ring-inverse` | `focus-visible:ring-ring-inverse` | — |

## 5. Paleta i gradient

| Figma | Wartość | Tailwind | Klasa | shadcn |
|---|---|---|---|---|
| `Primitive` np. `color/magenta/500` | skale 50–950 | `--color-magenta-500` | `bg-magenta-500` | — |
| `gradient/start`, `middle`, `end` | magenta 700 / 900 / 950 | brak, gradient w klasie | `bg-radial from-magenta-700 via-magenta-900 to-magenta-950` | — |

---

## 6. Ustawienia shadcn/ui

### 6.1 Domyślny plik `globals.css` shadcn (Tailwind v4, motyw „neutral”)

shadcn trzyma kolory w dwóch miejscach. W `:root` są wartości, a w `@theme inline` jest powiązanie z Tailwindem, dzięki któremu działają klasy `bg-primary`, `text-muted-foreground` itd.

```css
:root {
  --radius: 0.625rem;
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.145 0 0);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.145 0 0);
  --primary: oklch(0.205 0 0);
  --primary-foreground: oklch(0.985 0 0);
  --secondary: oklch(0.97 0 0);
  --secondary-foreground: oklch(0.205 0 0);
  --muted: oklch(0.97 0 0);
  --muted-foreground: oklch(0.556 0 0);
  --accent: oklch(0.97 0 0);
  --accent-foreground: oklch(0.205 0 0);
  --destructive: oklch(0.577 0.245 27.325);
  --border: oklch(0.922 0 0);
  --input: oklch(0.922 0 0);
  --ring: oklch(0.708 0 0);
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  /* …i tak dalej dla każdej zmiennej z :root */
}
```

Plik zawiera też zmienne wykresów (`--chart-1…5`) i paska bocznego (`--sidebar-*`) oraz drugi zestaw w `.dark`. W tym projekcie nie są potrzebne: nie ma wykresów, paska bocznego ani trybu ciemnego.

### 6.2 Domyślne shadcn a Twoje kolory

Wartości domyślne shadcn to odcienie palety `neutral` Tailwinda, czyli te same, które masz w `Primitive`.

| Zmienna shadcn | Do czego służy | Domyślnie w shadcn | Twój kolor | Twoja zmienna w Figmie |
|---|---|---|---|---|
| `background` | Tło strony | white | white | `bg/background` |
| `foreground` | Tekst główny | neutral-950 | neutral/950 | `text/primary` |
| `card` | Tło karty | white | neutral/100 | `bg/card` |
| `card-foreground` | Tekst na karcie | neutral-950 | neutral/950 | `text/primary` |
| `popover` | Tło listy rozwijanej, menu | white | white | `bg/popover` |
| `popover-foreground` | Tekst w menu | neutral-950 | neutral/950 | `text/primary` |
| `primary` | Główny przycisk, akcent | neutral-900 (czarny) | magenta/500 | `brand/default` |
| `primary-foreground` | Tekst na `primary` | neutral-50 | white | `text/inverse` |
| `secondary` | Drugi przycisk | neutral-100 (szary) | neutral/100 | `bg/muted` |
| `secondary-foreground` | Tekst na `secondary` | neutral-900 | neutral/950 | `text/primary` |
| `muted` | Wyciszone tło | neutral-100 | neutral/100 | `bg/muted` |
| `muted-foreground` | Tekst pomocniczy | neutral-500 | neutral/700 | `text/secondary` |
| `accent` | Hover pozycji menu, przycisku ghost | neutral-100 | magenta/50 | `bg/accent` |
| `accent-foreground` | Tekst na `accent` | neutral-900 | magenta/600 | `brand/hover` |
| `destructive` | Błąd, usuwanie | red-600 | red/700 | `status/error` |
| `border` | Linie, ramki kart | neutral-200 | neutral/200 | `border/default` |
| `input` | Krawędź pola | neutral-200 | neutral/500 | `component/input/border` |
| `ring` | Pierścień focus | neutral-400 | teal/700 | `focus/default` |

Najważniejsze różnice:
- **`primary`:** shadcn jest domyślnie czarno-biały. U Ciebie to magenta, czyli kolor marki.
- **`card`:** shadcn ma białą kartę z ramką. U Ciebie karta jest szara, bez ramki (reguła kart).
- **`muted-foreground`:** shadcn używa jaśniejszego neutral-500 (4,7:1). Twój neutral/700 ma 10,4:1.
- **`input`:** domyślna krawędź pola w shadcn (neutral-200) ma 1,3:1, czyli nie spełnia WCAG dla krawędzi pól (3:1). Twój neutral/500 ma 4,7:1.
- **`ring`:** shadcn ma szary pierścień focus, u Ciebie turkus, zgodnie z zatwierdzonym wzorcem przycisków.

### 6.3 `globals.css` z Twoimi kolorami

Tak wyglądałby plik shadcn ustawiony na Twoją paletę. Wartości hex pochodzą z kolekcji `Primitive`. Ostatnie zmienne nie występują w standardowym shadcn i są dopisane.

```css
:root {
  --radius: 1rem;                    /* 16 px, karta */

  --background: #FFFFFF;             /* bg/background */
  --foreground: #0A0A0A;             /* text/primary */
  --card: #F5F5F5;                   /* bg/card */
  --card-foreground: #0A0A0A;
  --popover: #FFFFFF;
  --popover-foreground: #0A0A0A;
  --primary: #B04090;                /* brand/default */
  --primary-foreground: #FFFFFF;     /* text/inverse */
  --secondary: #F5F5F5;
  --secondary-foreground: #0A0A0A;
  --muted: #F5F5F5;
  --muted-foreground: #404040;       /* text/secondary */
  --accent: #F9F6F8;                 /* bg/accent */
  --accent-foreground: #96367B;      /* brand/hover */
  --destructive: #811B1D;            /* status/error */
  --border: #E5E5E5;                 /* border/default */
  --input: #737373;                  /* component/input/border */
  --ring: #008493;                   /* focus/default */

  /* Dopisane, spoza standardu shadcn */
  --primary-hover: #96367B;          /* brand/hover */
  --primary-active: #7C2D65;         /* brand/active */
  --primary-muted: #E8D4E2;          /* brand/muted */
  --accent-teal: #00AFCB;            /* brand/secondary */
  --inverse: #0A0A0A;                /* bg/inverse */
  --success: #176D3A;                /* status/success */
  --warning: #994A08;                /* status/warning */
  --info: #006A76;                   /* status/info */
  --ring-inverse: #A1DDEC;           /* focus/inverse */
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-primary-hover: var(--primary-hover);
  --color-primary-active: var(--primary-active);
  --color-primary-muted: var(--primary-muted);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-accent-teal: var(--accent-teal);
  --color-inverse: var(--inverse);
  --color-destructive: var(--destructive);
  --color-success: var(--success);
  --color-warning: var(--warning);
  --color-info: var(--info);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-ring-inverse: var(--ring-inverse);
}
```

Tła na gradiencie (`bg/on-gradient`, `bg/on-gradient-hover`) nie potrzebują zmiennych w kodzie, bo w Tailwindzie to `bg-white/15` i `hover:bg-white/25`. Gradient sekcji zapisuje się klasą z kolorami palety (rozdz. 5).

---

## 7. Wnioski

### Zgodne z Tailwindem

- **Dwa poziomy:** paleta (`Primitive`) i role (`Semantic`) odpowiadają skali kolorów i nazwom semantycznym w `@theme`.
- **Jedna nazwa na kolor:** `brand/default` to jedno `--color-primary`, z którego Tailwind robi `bg-`, `text-` i `border-primary`.
- **Zapis skal:** `magenta/500` w Figmie to `magenta-500` w Tailwindzie.

### Gdzie Tailwind jest prostszy

- **Brak grup `bg/` i `text/`:** właściwość wynika z klasy. Odpowiednikiem są pary `background` / `foreground`, `muted` / `muted-foreground`, `primary` / `primary-foreground`.
- **Przezroczystość i disabled:** robi się modyfikatorem (`bg-white/15`, `opacity-50`), bez osobnych zmiennych. W Figmie zmienne `on-gradient` warto zostawić, bo Figma nie ma takich modyfikatorów.
- **Hover:** shadcn zwykle nie ma osobnych kolorów hover i używa `primary/90`. Tutaj `brand/hover` i `brand/active` są potrzebne, bo zatwierdzony wzorzec przycisków ma konkretne odcienie 600 i 700.

### Różnice nazw, które mogą mylić programistę

- **`secondary`:** w shadcn to szary, w projekcie turkus. W kodzie lepiej nazwać go `accent-teal`.
- **`status/error`:** w shadcn nazywa się `destructive`.
- **Statusy success, warning, info:** shadcn ich domyślnie nie ma, trzeba je dopisać do `@theme`.

---

## 8. Do decyzji

| # | Pytanie | Opcja A | Opcja B |
|---|---|---|---|
| 1 | Nazwy tekstu i marki w Figmie (tła już według shadcn) | Zostają (`text/primary`, `brand/default`) | Jak w shadcn (`foreground`, `primary`) |
| 2 | Turkus | `brand/secondary` | `accent-teal`, żeby nie mylić z szarym `secondary` z shadcn |
| 3 | Mapowanie do kodu | Ta tabela jako dokumentacja | Pole „code syntax” w każdej zmiennej Figmy, widoczne w Dev Mode |

Opcja B w punkcie 1 oznacza, że programista nie tłumaczy nazw. Opcja A jest czytelniejsza dla projektanta, bo nazwa mówi, czy kolor jest dla tła, czy dla tekstu.

---

## 9. Po co marce hover i active

Element klikalny musi pokazać, że zareagował: najechanie przyciemnia go o stopień (magenta 600), wciśnięcie o kolejny (700). shadcn robi to w kodzie przezroczystością (`hover:bg-primary/90`), dlatego nie ma osobnych zmiennych. Figma nie ma modyfikatorów przezroczystości, więc odcienie stanów trzeba zapisać jako kolory.

Nie muszą jednak należeć do grupy marki. Przyciski mają już własne `component/button/*/bg/hover|active`, a link może korzystać z `text/link-hover`. Grupa `brand` może więc mieć tylko jeden kolor (`default`) plus jasne odcienie do teł. Na razie bez zmian w Figmie.

## 10. Body: odpowiednik reguły `body` z CSS (2026-12-03)

W kodzie (`app/app/globals.css`) `body` dostaje tło i kolor tekstu, a `html` krój: `body { @apply bg-background text-foreground; }`, `html { @apply font-sans; }`. W Figmie odpowiada temu grupa `body/*` w kolekcji Semantic. Każda zmienna jest aliasem istniejącej roli, więc wartość ma jedno źródło.

| Figma | Alias | CSS | Wartość |
|---|---|---|---|
| `body/bg` | `color/bg/background` | `bg-background` (`--background`) | white |
| `body/text` | `color/text/primary` | `text-foreground` (`--foreground`) | neutral/950 |
| `body/font-family` | `typography/family/primary` | `font-sans` (`--font-sans`) | Inter |
| `body/font-size` | `typography/body-md/size` | domyślny rozmiar przeglądarki | 16 |
| `body/line-height` | `typography/body-md/line-height` | brak w regule `body` | 24 |

Kolor marki (`--primary`) jest w `:root`, nie w `body`, i zostaje w grupie `color/`.
