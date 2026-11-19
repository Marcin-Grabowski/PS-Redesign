# PS-Lo-Fi — nota wersji 1.0 (05.11.2026)

Type: snapshot

## Nowe
- Komponenty: Switch, Pagination (Item, Ellipsis), Alert, Textarea, Field, Checkbox (+ Checkbox / Icon, indeterminate), Radio, Select (+ Item, Content), Link List, Link `variant=tertiary`.
- Tokeny: statusy `color/bg|border|text/{error,success,warning,info}` (+ `-subtle`), `component/input/*`, `component/link/tertiary/*`; style tekstu ról `heading/h1–h4`, `body/lg|md|sm`, `label`, `caption`.
- Karta „Dokumentacja” na każdej stronie komponentu.

## Zmienione
- Focus ring: teal marki (`color/ring` teal/700, `ring-inverse` teal/200).
- Link: właściwość `label`; secondary teal/800; na ciemnym tle biel.
- Input/Select 32 px, Textarea 64 px (jak kod shadcn).
- Accordion / Item: `open` × `state=default|hover|focus`, właściwość `title`.
- 45 stylów tekstu na lokalnych zmiennych (`text-2xl…6xl`).
- `feature-item` → `List / Item` w sekcjach (221 tekstów zachowanych).

## Usunięte
- Preline: Pagination, Alert, Switch (2×), Radio, Checkbox, Input Group, File Input, Input Number, Dropdown, Advanced Select.
- Zmienne `String`, `_deprecated/*`.

## Migracja
- Tekst w Linku i Accordion / Item ustawiaj właściwością (`label`, `title`), nie edycją warstwy — inaczej kolor stanu się blokuje.
- Pola formularzy: stan `invalid` + `Field.show-error`.

## Publikacja (ręcznie)
1. Assets → Publish library → opis: „1.0 — zob. docs/design-system/figma/figma-wersja-1-0.md”.
2. Opcjonalnie: przenieść strony komponentów do osobnego pliku biblioteki, a ekrany zostawić w pliku makiet podłączonym do biblioteki.
