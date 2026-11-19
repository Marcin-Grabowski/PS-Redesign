# Dostępność — audyt biblioteki PS-Lo-Fi (05.11.2026)

Type: snapshot

Zakres: wszystkie zestawy komponentów na 21 stronach komponentów („•  …”). Audyt skryptem (Plugin API) + ręczna weryfikacja wyników.

## Metoda

- **Kontrast tekstu:** 646 warstw tekstu we wszystkich wariantach (bez `disabled` — zwolnione z WCAG 1.4.3). Tło = najbliższy przodek z pełnym wypełnieniem; gdy brak — biel, a dla wariantów `surface=dark` / `inverse` — #0A0A0A. Próg 4,5:1, dla tekstu ≥ 24 px lub ≥ 18,66 px bold 3:1.
- **Focus:** każdy interaktywny zestaw (Button, Link, Tabs, Switch, Checkbox, Radio, Select, Input, Textarea, Pagination, Accordion, Nav) z osią `state` musi mieć `state=focus`.
- **Cel dotyku:** interaktywne komponenty ≥ 24×24 px (WCAG 2.5.8).

## Wyniki

| Kryterium | Wynik |
|---|---|
| Kontrast tekstu | 25 zgłoszeń → 1 realny błąd (naprawiony), 1 fałszywy alarm |
| Focus | 2 zestawy bez focus → 1 naprawiony, 1 świadomie bez |
| Cel dotyku ≥ 24 px | 0 zgłoszeń |

### Naprawione

1. **Carousel / Reviews — inicjały na awatarze.** Biały tekst na gradiencie magenta/200 → magenta/500 miał w jasnej części ~1,9:1. Gradient zmieniony na magenta/500 → magenta/700 (biel ≥ 5,3:1 w każdym punkcie).
2. **Anchor Nav / Link — brak focus.** Dodany `state=focus`: obwódka 2 px `color/ring`.

### Bez zmian (uzasadnienie)

- **Numbers „01”** — tekst wycięty z kształtu (operacja Exclude), cyfra jest „dziurą” w magentowym polu; skrypt widzi kolor tekstu = tło. Fałszywy alarm.
- **Select / Item** — bez `state=focus`: w liście opcji fokus klawiatury to stan `highlighted` (jak w shadcn/Radix).
- **Checkbox / Radio 20×20** — pole kliknięcia obejmuje etykietę (cały wiersz ≥ 24 px); w kodzie shadcn powiększa obszar przez `after:-inset`.

## Wcześniejsze poprawki kontrastu (05.11)

- Link secondary: teal/800 (5,8:1 na #F5F5F5); ciemne tło — biel (≥ 5,1:1 także na #B04090).
- `color/icon/secondary` teal/600 → teal/700 (2,99 → 4,08:1 na #F5F5F5).
- Statusy: tekst na tle statusu 5,9–6,4:1; `color/border/<status>` (600) ≥ 3:1 dla pól formularzy.
- Pola formularzy: ramka shadcn `input` ≥ 3:1, focus `color/ring` + poświata, błąd `color/border/error`.

## Do sprawdzenia poza Figmą

- Kolejność fokusu i nazwy dostępne (aria-label przycisków z ikoną, `aria-current="page"` w Pagination, `role="alert"` w Alert) — w kodzie (zadanie 8).
- Kontrast na zdjęciach (Hero – obraz, Media split) zależy od konkretnej fotografii — sprawdzać przy podmianie zdjęć.
