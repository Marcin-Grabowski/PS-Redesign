# Rekrutacja i Dofinansowanie · zgodność zdjęć Desktop i Mobile

Type: snapshot

Uzupełnienie [audytu Developer Handoff](2026-12-02-developer-handoff.md), 2 grudnia 2026. Ocena dotyczy domyślnych, widocznych stanów sekcji w instancjach ekranowych. Porównano sześć renderów Figma MCP, widoczność warstw, imageHash, scaleMode i źródła instancji według kryterium spójności responsywnej impeccable. Stany po przełączeniu zakładek pozostają poza potwierdzoną próbką.

| ID i priorytet | Para ekranowa | Desktop 1440 | Mobile 390 | Ocena |
|---|---|---|---|---|
| H11 · P2 | Rekrutacja · Enrollment paths | [7655:38724](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7655-38724) · osoby omawiające dokumenty przy stole, asset 0ba5f0c0… | [8266:23662](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8266-23662) · wykład w sali, asset c367a644… | WARNING · różne zdjęcia |
| H12 · P2 | Dofinansowanie · Funding paths | [7655:43720](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7655-43720) · dokumenty przy laptopie, asset d95412f5… | [8266:23888](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8266-23888) · ten sam wykład co w Rekrutacji, asset c367a644… | WARNING · różne zdjęcia |
| H13 · P3 | Dofinansowanie · Funding steps | [8476:16173](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8476-16173) · cztery karty obok siebie, numery 1–4 | [8269:25162](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8269-25162) · cztery karty pionowo, numery 01–04 | WARNING · różny zapis numerów. Obie wersje bez fotografii. |

**Skąd bierze się różnica.** Obie mobilne sekcje Paths wskazują ten sam main component 7051:21859, czyli wariant Theme=Dark, viewport=mobile zestawu Section / Text + accordion. Obie pokazują warstwę media/people-classroom-lecture. Na Desktop każda sekcja ma własne źródło (Enrollment 7555:46221, Funding 7554:46175). Wszystkie cztery widoczne zdjęcia mają scaleMode FILL. O różnicy przesądza odmienny imageHash. Lista overrides na korzeniu żadnej z czterech instancji nie wykazała nadpisania fills. Mechanizm przypisania zdjęcia może przebiegać przez zagnieżdżony panel lub swap. Sam wynik nie wskazuje autora ani intencji zmiany.

**Zalecenie do handoffu.** Dla H11 i H12 wybrać asset osobno dla każdej sekcji. Kandydatami są zdjęcia z aktualnych instancji Desktop. Jeśli obraz powinien zmieniać się wraz z aktywną ścieżką, przypisać go do tej ścieżki i określić zachowanie odpowiadającego jej akordeonu Mobile. To istotne, bo Desktop pokazuje zdjęcie wewnątrz panelu, a Mobile pod całym zestawem akordeonów. Deweloper potrzebuje reguły wyboru obrazu, a agent identyfikatora assetu niezależnego od nazwy komponentu. Sprawdzić domyślną i drugą ścieżkę na obu viewportach. Dla H13 wystarczy potwierdzić format numeru do wspólnego renderowania kart.

W sąsiedniej Section / School introduction na Dofinansowaniu oba ekrany wskazują to samo zdjęcie 4008dad3…. Ustalenia H11 i H12 uzupełniają kryterium C6 poprzedniego audytu, którego status pozostaje WARNING. Wybór grafiki referencyjnej wymaga akceptacji właściciela.
