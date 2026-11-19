# Plan: profesjonalny design system PS (stan na 05.11.2026)

Type: archive
Superseded by: ../design-system/design-system.md

## Do czego jest najbliżej

Najbliższy wzorzec to **shadcn/ui na Tailwindzie**, z warstwą semantyczną nazwaną jak w **Atlassian i Polaris** oraz z komponentami formularzy pożyczonymi z kitu **Preline UI**.

| Cecha | PS-Lo-Fi | Najbliżej |
|---|---|---|
| Skale prymitywów: kolory 50–950, `size/0…96`, `radius/xs…3xl`, cienie `xs…2xl`, breakpointy 640/768/1024/1280/1536 | tak | **Tailwind** (1:1) |
| Style tekstu `text-xs … 6xl`, `light … bold` | tak | **Tailwind** |
| Kod: shadcn (styl `base-nova`), Base UI, `--foreground`, `--muted-foreground`, `--primary-foreground`, oklch | tak | **shadcn/ui** |
| Trzy warstwy: Primitive → Semantic → `component/*` | tak | standard branży (Material, Atlassian, Polaris) |
| Role `color/text/{primary, muted, inverse, error…}`, sufiks `-inverse` | tak | **Atlassian** (`color.text.inverse`), **Polaris** (`text-inverse`) |
| Właściwość `Surface = light / dark` w komponentach | tak | **Adobe Spectrum** (`staticColor`), Carbon (motyw obszaru) |
| Input, Radio, Checkbox, Alert, Static Icon, style tekstu na zdalnych zmiennych | tak | **Preline UI** (kit Figma na Tailwindzie) |
| Tryby jasny/ciemny w zmiennych | nie (1 tryb) | Material, shadcn mają oba |

Wniosek: fundament jest „Tailwind + shadcn”, a nazewnictwo semantyczne idzie w stronę Atlassian i Polaris. Najwięcej pracy wymaga odcięcie się od Preline. Formularze i typografia wciąż żyją na jego zmiennych, przez co plik ma dwa źródła prawdy.

## Decyzje (03.11.2026)

- **Porzucamy kit Preline.** Formularze i typografia przechodzą na własne tokeny.
- **Nazewnictwo według shadcn/Tailwind:**
  - komponenty jak w shadcn (`Accordion`, `Anchor Nav / Link`);
  - właściwości i wartości małymi literami jak propsy (`variant`, `size`, `state`, `surface`);
  - przełączniki `show-…`;
  - tokeny docelowo z nazwami shadcn (`foreground`, `muted-foreground`, `ring`…).

## Plan w 10 krokach

Legenda: ✅ zrobione · 🟡 w toku · ⬜ do zrobienia.

### 1. Zasady i źródło prawdy 🟡
- ✅ Spisane nazewnictwo: [figma-nazewnictwo.md](../design-system/figma/figma-nazewnictwo.md).
- ⬜ Decyzja, gdzie mieszka prawda o tokenach. Proponuję: zmienne Figma → eksport do `app/app/globals.css`, żeby kod był odbiciem Figmy, a nie odwrotnie.
- ⬜ Rozdzielenie plików: **biblioteka** (tokeny, komponenty, dokumentacja) i **makiety** (ekrany). Ekrany korzystają z opublikowanej biblioteki.
- ⬜ Konwencja API komponentów, jedna dla wszystkich: `State`, `Variant`, `Size`, `Surface`, `Show …` (wielka litera, angielski).

### 2. Tokeny — kolor ✅
- ✅ Prymitywy, role `color/text/*`, tokeny `-inverse`, brak osieroconych zmiennych.
- ⬜ Statusy dla tła i ramek: `color/bg/{error,success,warning,info}` i `color/border/*`.
- ⬜ Jeden `color/focus-ring` (kontrast ≥ 3:1).
- ⬜ Tokeny `component/*` przepięte na warstwę semantyczną. Dziś 57 wskazuje prosto na prymitywy.
- ⬜ Nazwy trybów: `Value` (Primitive), `Light` (Semantic). Tryb `Dark` dopiero, gdy produkt go potrzebuje.
- ⬜ Opisy i code syntax dla każdej zmiennej. Dziś ma je odpowiednio 55 i 4 ze 151.
- ⬜ Sprzątanie Semantic: `prototype/*`, `String`, `_deprecated/*`.

### 3. Typografia ✅
- Przepiąć 45 stylów tekstu z zmiennych Preline na lokalne `typography/*`.
- Dodać style ról: `heading/h1…h4`, `body/lg|md|sm`, `label`, `caption`. Skala `text-*` zostaje jako zaplecze.
- Ujednolicić nazwy (`text-2xl/…` zamiast `2xl/…`).

### 4. Pozostałe fundamenty 🟡
- ✅ Odstępy, promienie, cienie, siatki 360/1024/1440, czasy i krzywe animacji.
- ⬜ Semantyczne odstępy (`space/section`, `space/stack`) zamiast trzech identycznych skal `size`, `padding` i `gap`.
- ⬜ Ikony: jeden zestaw rozmiarów (24/48), jeden kolor przez token, nazwy bez duplikatów.

### 5. Komponenty podstawowe — przegląd strona po stronie 🟡
Kolejność według listy stron, Alerty na końcu. Na każdej stronie:
1. nazwy i API zgodne z konwencją;
2. stany: default, hover, active, **focus**, disabled;
3. kolory i odstępy tylko z tokenów;
4. opis komponentu;
5. sprawdzenie instancji na ekranach.

| Strona | Stan |
|---|---|
| Akordeon | ✅ open × hover/focus |
| Przyciski | ✅ kolory w stylu Apple, focus z `color/ring`, ikony domyślnie wyłączone |
| Linki | ✅ API jak Button, focus, własna strona |
| Menu kotwic | ✅ (konwencja shadcn) |
| Etykiety, Okruszki, Przyciski z ikoną, Tabs | ✅ |
| Karty | ✅ rozdzielone na 7 komponentów |
| Karuzela (Carousel) | ✅ |
| Separator, Ikony | ✅ |
| Listy | ✅ List / Item (default, check, soft, solid) |
| Rating | ✅ przy kartach opinii |
| Przełącznik | ✅ shadcn Switch, etykiety po obu stronach |
| Paginacja | ✅ Item / Ellipsis / Pagination |
| Alerty | ✅ 5 statusów |

### 6. Formularze — odcięcie od Preline ✅
- Pole tekstowe, grupa pól, pole pliku, opcja, pole wyboru, przełącznik, lista wyboru, pole liczbowe, menu rozwijane: przepiąć na lokalne tokeny.
- Stany walidacji korzystają ze statusów z kroku 2.
- Zestaw dopasowany do komponentów shadcn w kodzie (`input`, `checkbox`, `select`, `textarea`, `field`, `label`).

### 7. Wzorce i sekcje ✅
- ✅ Płaskie sekcje: `Section / Text + accordion`, `Section / Tabbed panel` (`Surface`, zakładki).
- ⬜ Pozostałe sekcje: Hero, Cennik, CTA final, Galeria, Listy kursów (scalić `List kursów` z `Section / Course list`), Stopka, Header.
- ⬜ Gołe kolory w sekcjach: Cennik 12, CTA 8, Hero 3.

### 8. Dostępność ✅
- Kontrast tekstu ≥ 4,5:1 i elementów interfejsu ≥ 3:1 we wszystkich wariantach `Surface`.
- Widoczny focus w każdym interaktywnym komponencie.
- Pole dotyku ≥ 44×44 na mobile.
- Kolejność czytania i nazwy dostępne w opisach komponentów.

### 9. Dokumentacja i przekazanie do kodu 🟡
- Szablon strony komponentu w bibliotece:
  1. przegląd;
  2. anatomia;
  3. warianty i stany;
  4. kiedy używać, a kiedy nie;
  5. tokeny;
  6. dostępność.
- **Code Connect** dla komponentów, które mają odpowiednik w `app/components/ui`.
- Automatyczny eksport tokenów do `globals.css` (code syntax `var(--…)` w każdej zmiennej).

### 10. Publikacja i utrzymanie ⬜
- Biblioteka publikowana z numerem wersji i notą zmian. Zalążek notatek już istnieje w `docs/design-system/figma/figma-*.md`.
- Zasada wycofywania: oznaczenie `_deprecated` → okres przejściowy → usunięcie po zerowym użyciu.
- Proces zgłaszania zmian: kto proponuje, kto zatwierdza.
- Mierniki: liczba odpiętych instancji, udział warstw z tokenami (dziś 85% wypełnień na ekranach), komponenty bez opisu.

## Proponowana kolejność najbliższych prac

1. Krok 5: kontynuować strony komponentów (Menu kotwic → …).
2. Krok 2: focus-ring i statusy, bo są potrzebne w kroku 5 i 6.
3. Krok 3: typografia, bo odcina największą zależność od Preline.
4. Krok 6: formularze.
5. Krok 1: rozdzielenie biblioteki i makiet, potem publikacja (krok 10).

## Stan 05.11.2026 — wersja 1.0 biblioteki

Wykonane wg [planu dokończenia](../plans/2026-11-05-dokonczenie-design-systemu.md): zadania 1–9 (szczegóły w [figma-strony-komponentow.md](../design-system/figma/figma-strony-komponentow.md), dostępność w [figma-dostepnosc.md](../design-system/figma/figma-dostepnosc.md)).

Otwarte (wymagają decyzji lub działań poza API):
- **Rozdzielenie plików** biblioteka / makiety i **publikacja biblioteki** — ręcznie w Figmie (API pluginów nie przenosi stron między plikami ani nie publikuje).
- **Code Connect** — wymaga planu Organization/Enterprise; tymczasowo ścieżki do kodu w opisach komponentów.
- **Komponenty bez kodu:** Switch, Radio, Alert, Pagination, Tabs, Link, Link List — do zbudowania w `app/components/ui`.
- **Skala promieni:** Figma `radius/lg` 8 px vs kod `--radius` 10 px.
- 8 odpiętych kopii `feature-item` (źródło 5242:81002…81011 nie istnieje).
