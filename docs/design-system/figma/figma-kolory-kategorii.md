# Kolory kategorii kursów rocznych (03.11.2026)

Type: living
Status: in review

## Walidacja propozycji

| Propozycja | Kolor | Ocena |
|---|---|---|
| UX / UI Design | #0366D6 | ✅ Biały tekst na nim ma 5,4:1. |
| Grafika / Branding / DTP | #7928CA (+ #000000) | ✅ Biały 7,1:1. Odcień 300° jest odległy od magenty marki (341°) o 41°, więc wyraźnie inny. |
| Grafika 3D | #F69D50 | ⚠️ Jasny: biały tekst ma tylko 2,1:1, czarny 9,9:1. Jako tło wariantu „solid” wymaga ciemnego tekstu. |
| Web Design | #33D2FF | ❌ Odcień 222° pokrywa się z tealem marki (`teal/500`, 215°), co daje dwa prawie identyczne kolory. Biały tekst ma 1,8:1. |

**Pokrycie.** Kursów rocznych jest 4: `web` (Web Designer UI/UX), `3d` (Grafika 3D), `dtp` (Grafika DTP), `marketing` (Graphic Designer). Propozycja dawała:
- dwa kolory jednemu kursowi: UX/UI i Web to ten sam „Web Designer UI/UX”;
- jeden kolor dwóm kursom: Branding i DTP to „Graphic Designer” i „Grafika DTP”.

**Przyjęty podział:**

| Kurs | Kategoria | Paleta | Kolor bazowy |
|---|---|---|---|
| Web Designer UI/UX | `web-i-ux` | `azure` | `azure/700` = #0366D6 |
| Graphic Designer | `grafika-i-marketing` | `violet` | `violet/700` = #7928CA |
| Grafika 3D | `grafika-3d` | `apricot` | `apricot/300` = #F69D50 |
| Grafika DTP | `dtp-i-druk` | `emerald` | `emerald/700` = #017453 |

## Nowe palety (Primitive)

Palety `azure`, `violet` i `apricot` mają kroki 50–950. Spójność:
- jasność każdego kroku jest średnią jasności (OKLCH) palet marki `magenta` i `teal`, więc np. `azure/100` i `magenta/100` mają podobną „wagę”;
- kolor z propozycji siedzi dokładnie na kroku o najbliższej jasności;
- nasycenie maleje ku skrajom.

`cyan` (#33D2FF) nie został dodany, bo dublowałby teal marki.

`emerald` (dla DTP) ma odcień 165°, między oliwką (112°) a tealem marki (215°). Celowo nie użyłem istniejącej palety `green`, bo jest kolorem sukcesu (statusy).

## Tokeny

- `color/category/<kategoria>/{bg,fg,accent}`:
  - `bg` = krok 100;
  - `fg` = krok 800 (6,3–7,0:1 na `bg`, ≥ 8,5:1 na białym);
  - `accent` = kolor bazowy.
- Stare `_deprecated/category/*` nie są już używane na ekranach ani w Badge.
- Badge:
  - `component/badge/neutral/{solid,subtle,border}`;
  - `component/badge/destructive/{bg,fg}`: tekst `color/text/error`, 5,5:1; wcześniej było 3,97:1.

## Badge po zmianach

- **`Badge`:**
  - `variant` = default | secondary | outline | ghost | destructive;
  - `color` = neutral | web-i-ux | grafika-3d | dtp-i-druk | grafika-i-marketing;
  - przełączniki `show-left-icon`, `show-right-icon`, tekst `label`.
- **Duplikaty:** `destructive` występuje tylko z `color=neutral`. 4 identyczne kopie usunięte.
- **Martwe tokeny:** 15 dawnych `component/badge/{primary,secondary,tertiary}/*` usuniętych. 3 warstwy na ekranach, które jeszcze ich używały, przepiąłem na tokeny o tym samym kolorze.
- **Ekrany:** 185 instancji ma komponent główny.

## Badge dla kursów i informacji (03.11.2026)

**Kolory `color` w Badge:**

| `color` | Do czego | Paleta |
|---|---|---|
| `web-i-ux` | Web Designer UI/UX i kursy pokrewne | `azure` |
| `grafika-3d` | Grafika 3D i kursy pokrewne | `apricot` |
| `dtp-i-druk` | Grafika DTP i kursy pokrewne | `emerald` |
| `grafika-i-marketing` | Graphic Designer i kursy pokrewne | `violet` |
| `neutral` | pozostałe kursy krótkie, informacje bez kategorii | szarości |
| `important` | informacja ważna | `magenta` (marka) |
| `info` | informacja mniej ważna | `teal` (marka) |

**Wariant `default`:**
- tło to kolor bazowy (`accent`), a tekst i ikony to nowy token `on-accent`;
- dla Grafiki 3D `on-accent` jest ciemny (`apricot/950`, 7,3:1), dla pozostałych biały (≥ 5,3:1);
- dzięki temu pełna etykieta 3D jest pomarańczowa (#F69D50), a nie brązowa.

**Tokeny marki dla etykiet:**
- `component/badge/important/{bg, fg, accent, on-accent}`: `magenta/100`, `magenta/700`, `color/brand/primary`, biały;
- `component/badge/important/accent` wskazuje na `color/brand/primary` (magenta marki);
- `component/badge/info/{bg, fg, accent, on-accent}`: `teal/100`, `teal/800`, `color/brand/secondary` (teal marki #00AFCB), `teal/950`.

Na tealu marki biały tekst ma tylko 2,6:1, dlatego pełna etykieta `info` ma ciemny tekst `teal/950` (5,2:1).

**Kursy krótkie (z `prototype/build.py`) — proponowane przypisanie:**

| Kurs krótki | `color` |
|---|---|
| Blender 3D od podstaw | `grafika-3d` |
| Kurs UX — User Experience | `web-i-ux` |
| InDesign dla początkujących | `dtp-i-druk` |
| Typografia w pracy grafika | `dtp-i-druk` |
| Photoshop dla początkujących | `grafika-i-marketing` |
| Canva: grafiki i rolki | `grafika-i-marketing` |
| kursy bez wyraźnego kierunku | `neutral` |

## Porządek w zmiennych (03.11.2026)

- **Jeden schemat ról dla każdego koloru etykiety:** `bg`, `fg`, `accent`, `on-accent`.
  - kategorie: `color/category/<kurs>/*`;
  - etykiety bez kategorii: `component/badge/{neutral, important, info}/*`;
  - wyjątki: `neutral/border` (jaśniejsza ramka) i `destructive/{bg, fg}`.
- **Zmienione nazwy** (wiązania zostały, bo zmiana nazwy nie zmienia ID):
  - `neutral/solid` → `neutral/accent`;
  - `neutral/subtle` → `neutral/bg`.
- **Nowe:** `neutral/fg` (= `color/text/muted`) i `neutral/on-accent` (= biały). Tekst etykiet `neutral` jest do nich przepięty, wygląd się nie zmienił.
- **Opisy i code syntax:**
  - wszystkie tokeny kategorii i etykiet mają opis po polsku;
  - code syntax:
    - kategorie: `var(--cat-web)`, `var(--cat-web-foreground)`, `var(--cat-web-accent)`, `var(--cat-web-accent-foreground)`;
    - etykiety: `var(--badge-info)` i podobne;
    - palety `azure`, `violet`, `apricot`, `emerald`: `var(--color-azure-500)`…
- **Usunięte:** 12 zmiennych `_deprecated/category/*`. Nic na nie nie wskazywało.

## Otwarte

1. ~~Kolor dla Grafiki DTP~~ — `emerald`, bo teal marki służy teraz etykiecie `info`.
2. ~~Grafika 3D w wariancie `default`~~ — tło `apricot/300`, tekst `apricot/950`.
3. **Kod:** `--cat-*` w `app/app/globals.css` nadal ma stare kolory.
