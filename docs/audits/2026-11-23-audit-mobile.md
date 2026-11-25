# Audyt mobile i błędów — PS-Lo-Fi

Type: snapshot

Plik: [PS-Lo-Fi](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Lo-Fi). Stan na 23.11.2026. Nic nie zostało zmienione ani usunięte.

## Co jest pod mobile

| Element | Stan |
|---|---|
| Zmienne `Semantic` | tryb `Mobile` gotowy: typografia h1–h4, subtitle oraz `spacing/section/*`, `spacing/hero/top`, `spacing/header-offset` (np. `section/x` 80 → 16) |
| `Header / mobile` (`6999:45796`) | 4 warianty: zamknięty, menu, mega menu, zapisy |
| Makieta `Home` 360 px (`6903:42341`) | tylko hero + nagłówek |
| `Html → Body` 390 px (`6903:41902`) | import całej strony głównej, bez auto-layoutu w hero, bez komponentów; materiał referencyjny |
| `Section / Cards` | ma `breakpoint=Desktop / Tablet / Mobile` (375 px) |
| `Section / Card grid` | ma `type=Desktop / tablet / mobile` (360 px) |
| Pozostałe 21 zestawów sekcji na stronie Sections | tylko desktop |

## Błędy

| # | Gdzie | Błąd |
|---|---|---|
| 1 | `Home` mobile | hero to odpięta ramka, nie instancja `Section / Hero`; ramka ma 5664 px, a treść kończy się na ok. 1400 px (pusta reszta) |
| 2 | `Header / mobile`, stany otwarte | ikona menu zostaje „hamburgerem”, brak ikony zamknięcia |
| 3 | `Header / mobile`, mega menu | „Zapisz sie teraz” → „Zapisz się teraz” |
| 4 | `Header / mobile` | właściwość `Property 1=mobile…` niezgodna z konwencją (`state=…`) |
| 5 | szerokości mobile | trzy różne: 360 (Home, Card grid), 375 (Section / Cards), 390 (Html → Body) |
| 6 | `breakpoint` / `type` | dwie nazwy tej samej właściwości, różna wielkość liter (`Mobile` / `mobile`) |
| 7 | ekrany desktop | odpięte sekcje: `Section / Pricing` (Kurs krótki, Kurs roczny), `Section / Cards` (Home ×2, Jak się zapisać), `Section / Funding` (O szkole), `Section / Hero` (Kadra) |
| 8 | ekrany desktop | luźne ramki zamiast komponentów: `audience` (6 ekranów), `career-paths`, `school-details` |
| 9 | `Section / Hero` | wariant bez nazwy `Type=Type7`, użyty na ekranie Kontakt |
| 10 | ekrany desktop | 165 widocznych tekstów bez stylu typografii (najwięcej: Kontakt 26, Kurs roczny 19, O szkole 18, Oferta dla firm 18) — w trybie Mobile nie zmniejszą się |
| 11 | sekcja „Dekstop hi-fi” | 3 ramki o tej samej nazwie „Oferta dla firm=” |
| 12 | nazwy | strona „Deskotop”, sekcja „Dekstop hi-fi” (literówki); `Submenu ` ze spacją na końcu |
| 13 | strona Deskotop | dwa zestawy o nazwie `Nav Link` (`6176:35337`, `6994:40654`) |
| 14 | `Header / Desktop` | szerokość 1920 przy ekranach 1440 |

Błąd 10 jest najważniejszy dla mobile: tryb `Mobile` zmienia tylko teksty ze stylem lub zmienną.

## Otwarte pytania

- Gdzie leżą `Section / Cards` i `Section / Card grid` — nie ma ich na stronie Sections.
