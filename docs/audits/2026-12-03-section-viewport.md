# Korekta właściwości viewport w sekcjach PS Hi-Fi

Type: snapshot

3 grudnia 2026. Zakres obejmuje 167 widocznych instancji Section / będących bezpośrednimi dziećmi ekranów w sekcjach Desktop / 1440 px i Mobile / 390 px. Prowadzą do 18 zestawów źródłowych. Inwentaryzacja nie obejmuje sekcji nieużywanych na tych ekranach, zagnieżdżonych kontrolek ani archiwum.

## Funding overview

[Model przed i po korekcie](2026-12-03-funding-overview-viewport.json) zawiera definicje, identyfikatory źródeł i sześć odniesień ekranowych. Pole after jest wykonanym lokalnie modelem docelowym. Plik JSON służy do porównania kontraktu, nie do importu całego komponentu do Figmy.

Desktop ma pozostać viewport=desktop (1440 × 800). Mobile ma otrzymać nazwę viewport=mobile (390 × 1460). W aktualnym pliku nazwa Mobile dodatkowo definiuje sześć osi Property 2–Property 7. Każda ma jedną wartość i nie odróżnia funkcjonalnych wariantów. W modelu usunięto te osie. Pozostawiono domyślną wartość desktop, ID obu wariantów oraz powiązania ekranów Home, Dla firm i O nas, razem z instancjami „Dokumenty”.

Viewport jest właściwością typu VARIANT. Semantic Mobile jest trybem kolekcji sterującej wartościami tokenów. Mobilny wariant ma jawny tryb 6533:0, desktop ma puste explicitVariableModes. Model zachowuje tę różnicę. Zmiana dotyczy wyłącznie metadanych. Typografia, kolory, treść i geometria warstw pozostają w źródłowym projekcie.

## Pozostałe źródła i kolejność prac

| Źródło | Warianty | Obecne osie | Korekta |
|---|---:|---|---|
| [Section / Hero](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6440-44882) | 12 | Type, viewport | Zachować obecną oś viewport i pozostałe właściwości. |
| [Section / Social proof](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=3844-10339) | 4 | Type, Appearance | Zmienić nazwę Appearance na viewport. Zachować Type. Highlights on dark ma oba viewporty. Client logos i Stats (old) mają tylko desktop. Nie dodawać mobilnych kombinacji bez potrzeby. |
| [Section / Cards](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8467-4529) | 15 | cards, columns, viewport | Zachować obecną oś viewport i pozostałe właściwości. |
| [Section / Funding overview](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8493-25505) | 2 | viewport, Property 2, Property 3, Property 4, Property 5, Property 6, Property 7 | Wykonano korektę w lokalnym modelu. |
| [Section / CTA final](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=4325-3347) | 4 | Type, viewport | Zachować obecną oś viewport i pozostałe właściwości. |
| [Section / Media split](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7706-19937) | 9 | media, content, viewport | Zachować obecną oś viewport i pozostałe właściwości. |
| [Section / Contact](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6440-44149) | 5 | Type, viewport | Zachować obecną oś viewport i pozostałe właściwości. |
| [Section / Footer](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7058-12616) | 2 | breakpoint, state | Zmienić nazwę breakpoint na viewport, zachować state=expanded i obie wartości. |
| [Section / Text + accordion](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=4625-19343) | 4 | Theme, viewport | Zachować obecną oś viewport i pozostałe właściwości. |
| [Section / Pricing](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7655-52480) | 5 | course, payment, viewport | Zachować obecną oś viewport i pozostałe właściwości. |
| [Section / Anchor nav](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=5510-34598) | 2 | Type, viewport | Zachować obecną oś viewport i pozostałe właściwości. |
| [Section / Enrollment paths](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7648-35853) | 2 | layout, viewport | Zachować obecną oś viewport i pozostałe właściwości. |
| [Section / Funding paths](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8555-4603) | 2 | viewport | Zachować obecną oś viewport i pozostałe właściwości. |
| [Section / List / Teachers](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8489-2172) | 2 | viewport | Zachować obecną oś viewport i pozostałe właściwości. |
| [Section / List / Gallery](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8567-29444) | 2 | viewport | Zachować obecną oś viewport i pozostałe właściwości. |
| [Section / Media split — Miejsce nauki](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8526-1654) | 2 | viewport | Zachować obecną oś viewport i pozostałe właściwości. |
| [Section / School details](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8526-97) | 2 | viewport | Zachować obecną oś viewport i pozostałe właściwości. |
| [Section / List / Courses](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8493-29672) | 2 | page, viewport | Zachować obecną oś viewport i pozostałe właściwości. |

## Odbiór ewentualnego wdrożenia w kopii projektu

1. W Funding overview zmienić nazwę istniejącego wariantu Mobile i sprawdzić, czy panel właściwości zestawu pokazuje wyłącznie viewport. Zachować ID oraz overrides sześciu instancji.
2. Jeśli zespół przyjmuje wspólną nazwę viewport, zmienić nazwy osi Social proof i Footer. Wcześniej wyszukać odwołania do Appearance i breakpoint w mapowaniach do kodu. Istniejące nazwy są funkcjonalne.
3. Porównać render Desktop i Mobile przed i po przy tym samym rozmiarze i treści. Sprawdzić zawijanie nagłówków, kolejność treści, przypisania stylów i tryby Semantic. Lokalna walidacja metadanych nie zastępuje testu renderu wdrożonej kopii.
