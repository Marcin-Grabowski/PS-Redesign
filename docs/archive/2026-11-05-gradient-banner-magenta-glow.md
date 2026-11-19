# Gradient banera „magenta glow” — wersja z palety

Type: archive
Superseded by: ../design-system/design-system.md (one gradient: bg/gradient)

Odtworzenie układu światła z banera referencyjnego: poświata u góry pośrodku, lekko rozjaśniona lewa krawędź, ciemniejsze dno i prawy dolny róg. Użyte są wyłącznie prymitywy `magenta/*`. Podgląd usunięty 2026-11-19; obowiązujący gradient: `bg/gradient`, zob. `docs/design-system/design-system.md`.

## W Figmie

Styl wypełnienia `component/banner/bg/magenta-glow` (03.11.2026), obok `component/cta/bg/magenta-glow`.

- Pełny punkt każdej warstwy jest podpięty pod prymityw `color/magenta/*`, więc zmiana palety zmieni też ten gradient.
- Figma przy podpiętej zmiennej wymusza 100% krycia punktu. Dlatego przezroczystość warstwy ustawiona jest kryciem całej warstwy, a punkty pośrednie (50% i 100% promienia) mają wpisany kolor bez zmiennej.
- Warstwa „dno” ma w Figmie przejście `magenta/800` → `magenta/900` przy pełnym kryciu. W PNG było 95%, a różnica jest niezauważalna.

## Warstwy (od dołu)

| # | Warstwa | Kolor | Kształt | Krycie |
|---|---|---|---|---|
| 1 | Tło | `magenta/800` #612350 | całe pole | 100% |
| 2 | Dno | `magenta/900` #451C39 | liniowy, od 20% wysokości w dół | 0 → 95% |
| 3 | Prawy dolny róg | `magenta/900` #451C39 | elipsa, środek 102% / 105% | 90% |
| 4 | Akcent rogu | `magenta/950` #2B1224 | mała elipsa w samym rogu | 45% |
| 5 | Lewa krawędź | `magenta/700` #7C2D65 | elipsa, środek 4% / 30% | 60% |
| 6 | Szeroka aureola | `magenta/700` #7C2D65 | elipsa, środek 50% / −10% | 75% |
| 7 | Poświata | `magenta/600` #96367B | elipsa, środek 50% / −12% | 95% |
| 8 | Rdzeń | `magenta/500` #B04090 | wąska elipsa, środek 50% / −14% | 95% |

Środki poświaty leżą nad górną krawędzią, więc widać tylko dolną połowę świecącej elipsy. Na PNG jest lekki szum (±1,4), żeby uniknąć pasów na ekranach.

## CSS (przybliżenie)

```css
background:
  radial-gradient(17% 60% at 50% -14%, rgb(176 64 144 / .95), rgb(176 64 144 / .36) 50%, transparent),
  radial-gradient(30% 95% at 50% -12%, rgb(150 54 123 / .95), rgb(150 54 123 / .36) 50%, transparent),
  radial-gradient(46% 125% at 50% -10%, rgb(124 45 101 / .75), rgb(124 45 101 / .3) 50%, transparent),
  radial-gradient(22% 110% at 4% 30%, rgb(124 45 101 / .6), rgb(124 45 101 / .24) 50%, transparent),
  radial-gradient(22% 80% at 104% 112%, rgb(43 18 36 / .45), rgb(43 18 36 / .17) 50%, transparent),
  radial-gradient(38% 120% at 102% 105%, rgb(69 28 57 / .9), rgb(69 28 57 / .4) 50%, transparent),
  linear-gradient(180deg, #612350 20%, #4b1d3d 100%);
```

## Różnica względem wzorca

Wzorzec jest bardziej malinowy (odcień około 5° w Lab) i bardziej nasycony (nasycenie 58–64). Magenta z palety ma odcień około 339° i nasycenie najwyżej 58, więc ta wersja wychodzi chłodniejsza i bardziej śliwkowa. Układ światła jest ten sam. Żeby uzyskać dokładnie tę barwę, trzeba dodać nową rodzinę kolorów do Primitive.
