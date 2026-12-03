# Mobilne źródła sekcji Rekrutacji i Dofinansowania

Type: snapshot

**Korekta do [audytu zdjęć](2026-12-02-responsive-imagery.md), 2 grudnia 2026.** Różne zdjęcia to widoczny objaw. Ważniejsze dla handoffu jest to, że dwa źródłowe komponenty Paths nie definiują własnej odmiany mobilnej. Nazwy sekcji na ekranach Mobile sugerują wspólną rodzinę z Desktop, ale odczyt main component prowadzi do innego zestawu.

| Sekcja | Źródło Desktop | Źródło na ekranie Mobile 390 | Ocena |
|---|---|---|---|
| Funding paths | W [podlinkowanej ramce](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8548-63359) leżą samodzielny komponent 7554:46175 o szerokości 1440 i Funding / Paths panel 7655:41354. Sześć wariantów panelu rozróżnia ścieżki finansowania. Każdy ma ok. 1280 px. | Instancja 8266:23888 wskazuje 7051:21859 z Section / Text + accordion. | Brak odmiany Mobile w podlinkowanym źródle sekcji i zestawie paneli. |
| Enrollment paths | Zestaw 7648:35853 zawiera tylko 7555:46221, layout=default, 1440 px. | Instancja 8266:23662 również wskazuje 7051:21859, Theme=Dark, viewport=mobile. | Brak wariantu Mobile w źródłowym zestawie Enrollment paths. |
| Funding steps | Instancja 8476:16173 wskazuje 8467:3947 z Section / Cards, cards=basic, columns=4, viewport=desktop. | Instancja 8269:25162 wskazuje 7328:23781 z tego samego zestawu, cards=steps, columns=1, viewport=mobile. | Mobilny wariant Cards istnieje i jest używany. Funding steps jest nazwą instancji ekranowej. |

**H14 · P1 · kontrakt Desktop/Mobile dla Paths.** Przed implementacją uzgodnić dla obu sekcji, które dane i zdjęcie należą do danej ścieżki oraz jak wybrana zakładka odpowiada otwartemu panelowi akordeonu. Jeśli zespół chce sterować obiema wersjami z jednego zestawu Figmy, wydzielić mobilną odmianę w każdym z dwóch komponentów Paths, wykorzystując istniejący akordeon. Jeśli osobny komponent mobilny jest zamierzony, udokumentować powiązanie w obu źródłach. Deweloper i agent będą mogli użyć jednego modelu treści na obu viewportach. Kryterium odbioru obejmuje obie ścieżki Rekrutacji i wszystkie sześć ścieżek Dofinansowania.
