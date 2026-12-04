# Figma links

Type: living
Status: in review

## File

| File | fileKey | Link | Local copy |
|---|---|---|---|
| PS-Hi-Fi | `KEeYXa2v9EHcMh95C4xxpc` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi) | `/Users/marcin/Work/PS-redesign/figma/PS Lo-Fi.fig` (outside git; kopia sprzed zmiany nazwy) |

Plik nazywał się PS-Lo-Fi; fileKey bez zmian. Wszystkie node-id poniżej sprawdzone w pliku 3.12.2026 (odczyt przez Figma MCP, bez zmian w pliku). Wiersze z ID, których w pliku już nie ma, usunięte; etykiety poprawione według nazw warstw w Figmie.

## Screens (Hi-Fi)

Strony Figmy: Desktop `367:11039`, Mobile `6999:76806`. Ramki desktop leżą w sekcji „Desktop / 1440 px” (`6530:77736`). Adresy według [mapy strony](architecture/site-map.md).

| Strona | Adres | Desktop 1440 | Mobile 390 |
|---|---|---|---|
| Strona główna | `/` | [`6511:50398`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6511-50398) | [`8084:11225`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8084-11225) ([prototyp](https://www.figma.com/proto/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?page-id=6999%3A76806&node-id=8084-11225&starting-point-node-id=8084%3A11225)) |
| Lista kursów | `/kursy-krotkie/` | [`6511:50433`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6511-50433) | [`7022:102286`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7022-102286) |
| Kurs roczny (wzór 4 kierunków) | `/grafika-3d/` itd. | [`6655:56172`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6655-56172) | [`7056:24378`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7056-24378) |
| Kurs krótki (wzór 16 kursów) | `/kursy-krotkie/{slug}/` | [`6511:50443`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6511-50443) | [`7056:22145`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7056-22145) |
| Rekrutacja | `/rekrutacja/` | [`3873:19195`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=3873-19195) | [`7233:23208`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7233-23208) |
| Dofinansowanie | `/dofinansowania/` | [`3873:19478`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=3873-19478) | [`7328:23864`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7328-23864) |
| Dla firm | `/dla-firm/` | [`6903:39539`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6903-39539) | [`8250:17296`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8250-17296) |
| O nas | `/o-szkole/` | [`3873:19308`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=3873-19308) | [`8250:20045`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8250-20045) |
| Kadra | `/kadra/` | [`6673:94144`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6673-94144) | [`8250:22355`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8250-22355) |
| Galeria | `/prace-absolwentow/` | [`6706:44967`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6706-44967) | [`8250:21462`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8250-21462) |
| Kontakt | `/kontakt/` | [`6023:35282`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6023-35282) | [`8250:20853`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8250-20853) |
| Menu mobilne (nakładka) | — | — | [`8088:12586`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8088-12586) |
| Blog — lista, artykuł (poza pierwszym wydaniem) | — | [`5963:25309`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=5963-25309), [`5385:23302`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=5385-23302) | — |

## Canonical components (implementation)

Wzorce do kodu według decyzji D1–D8 (3.12.2026). Kolumna „Kod” jak w [specu front-endu](specs/frontend-hi-fi.md), rozdz. 5; ścieżki względem `app/`.

| Komponent | node-id | Strona Figmy | Kod |
|---|---|---|---|
| button | [`6501:61124`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6501-61124) | Button | `components/ui/button.tsx` |
| Button Icon | [`6638:61558`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6638-61558) | Button icon | `components/ui/button.tsx` |
| Badge | [`6501:62129`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6501-62129) | Badge | `components/ui/badge.tsx` |
| Card | [`6501:59233`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6501-59233) | Card | `components/ui/card.tsx` |
| Input, Textarea (D1) | [`6726:45029`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6726-45029), [`6726:45074`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6726-45074) | Input | `components/ui/input.tsx`, `textarea.tsx`, `field.tsx` |
| Select, Select / Content, Select / Item | [`6274:42782`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6274-42782), [`6274:42804`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6274-42804), [`6274:42803`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6274-42803) | Select | `components/ui/select.tsx` |
| Checkbox, Radio | [`6511:62798`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6511-62798), [`6274:41354`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6274-41354) | Checkbox, Radio | `components/ui/checkbox.tsx`, `radio-group.tsx` |
| Accordion / Item, Accordion (kontener, odstęp 16) | [`6516:68391`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6516-68391), [`4383:7387`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=4383-7387) | Accordion | `components/ui/accordion.tsx` |
| Tabs | [`5299:117852`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=5299-117852) | Tabs | `components/ui/tabs.tsx` |
| Breadcrumb, Breadcrumb / Item | [`4113:7365`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=4113-7365), [`4174:12118`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=4174-12118) | Breadcrumb | `components/ui/breadcrumb.tsx` |
| Link | [`4310:11110`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=4310-11110) | Link | `components/ui/text-link.tsx` |
| List, Link List | [`6221:32560`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6221-32560), [`6250:38274`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6250-38274) | List | `components/ui/list.tsx` |
| Rating (D6) | [`6236:34984`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6236-34984) | Rating | `components/ui/rating.tsx` |
| Separator | [`6207:32535`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6207-32535) | Separator | `components/ui/separator.tsx` |
| Icon (Material Symbols) | [`6621:45179`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6621-45179) | Icons | `components/icons/` |
| Header (desktop), wariant Desktop | [`8628:43100`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8628-43100), [`6788:32338`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6788-32338) | Desktop | `components/layout/site-header/` |
| Mega menu | [`6994:40818`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6994-40818) | Desktop | `components/layout/site-header/` |
| Header / mobile | [`8359:70585`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8359-70585) | Mobile | `components/layout/site-header/` |
| Section / Footer | [`7058:12616`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7058-12616) | Desktop | `components/layout/site-footer.tsx` |
| Sticky CTA / Mobile | [`7055:36704`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7055-36704) | Mobile | `components/layout/sticky-cta.tsx` |
| Section / Hero | [`6440:44882`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6440-44882) | Hero | `components/sections/hero/` |
| Section / Social proof | [`3844:10339`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=3844-10339) | Social proof | `components/sections/social-proof.tsx` |
| Section / Anchor nav | [`5510:34598`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=5510-34598) | Anchor nav | `components/sections/anchor-nav.tsx` |
| Section / Cards | [`8467:4529`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8467-4529) | Cards | `components/sections/cards-section.tsx` |
| Card / Course, Card / Feature, Card/Default, Card / Highlight | [`6501:59129`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6501-59129), [`6501:59218`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6501-59218), [`7433:59419`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7433-59419), [`6509:44299`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6509-44299) | Card | `components/cards/` |
| Card/gallery (D7) | [`6706:60536`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6706-60536) | Card | `components/cards/` |
| Section / Media split (D2) | [`7706:19937`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7706-19937) | Media split | `components/sections/media-split.tsx` |
| Section / Media split / Instructor | [`8493:25504`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8493-25504) | Media split | `components/sections/instructor.tsx` |
| Section / Media split — Miejsce nauki | [`8526:1654`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8526-1654) | Media split | `components/sections/location.tsx` |
| Section / Text + accordion | [`4625:19343`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=4625-19343) | Text + accordion | `components/sections/text-accordion.tsx` |
| Section / Pricing, Pricing / Annual payment | [`7655:52480`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7655-52480), [`7688:20861`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7688-20861) | Pricing | `components/sections/pricing/` |
| Section / Funding overview | [`8493:25505`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8493-25505) | Funding | `components/sections/funding-overview.tsx` |
| Section / Funding paths, Section / Enrollment paths | [`8555:4603`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8555-4603), [`7648:35853`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7648-35853) | Enrollment | `components/sections/paths/` |
| Funding / Paths panel, Enrollment / Panel | [`7655:41354`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7655-41354), [`7655:40329`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7655-40329) | Enrollment | `components/sections/paths/` |
| Funding / Mobile path picker, Enrollment / Mobile path picker | [`8565:32478`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8565-32478), [`8568:3365`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8568-3365) | Enrollment | `components/sections/paths/` |
| Section / List / Courses, Teachers, Gallery | [`8493:29672`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8493-29672), [`8489:2172`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8489-2172), [`8567:29444`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8567-29444) | Lists | `components/sections/lists/` |
| Lightbox, Component 1 (stany Photo=1…16) (D7) | [`7698:83250`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7698-83250), [`7698:99043`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7698-99043) | Lists | `components/sections/lists/` |
| Carousel / Reviews (D7), Card / Review | [`5550:20526`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=5550-20526), [`6501:59181`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6501-59181) | Reviews, Card | `components/sections/reviews.tsx`, `components/cards/review-card.tsx` |
| Section / CTA final | [`4325:3347`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=4325-3347) | CTA | `components/sections/cta-final.tsx` |
| Section / Contact, Contact form | [`6440:44149`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6440-44149), [`7518:20900`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7518-20900) | Contact | `components/sections/contact-section.tsx`, `components/contact-form/` |
| Section / School details | [`8526:97`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8526-97) | Contact | `components/sections/school-details.tsx` |
| Foundations / Brand & media (logo) | [`8080:563`](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8080-563) | Brand & media | `public/` |

Nie są wzorcami (D1, D7; 0 użyć na ekranach): `Input` `5979:45920`, `Field` `5981:45989`, `Card / Gallery` `6501:59176`, `Carousel / Lightbox` `5356:180630` i `6287:98167`, `test` `7151:47876`, „Frame 1000004020/21” `8614:34575`, `8614:34580`, `oldHeader / mobile` `6999:45796`.

## Instances and frames referenced by older docs

Instancje na ekranach i ramki pomocnicze, do których odwołują się audyty i plany. Nazwy jak w Figmie 3.12.

| Warstwa | node-id | Link | Described in |
|---|---|---|---|
| `Section / Social proof` — Strona główna desktop | `6511:50400` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6511-50400) | [social proof](audits/2026-11-16-social-proof-analysis.md) |
| `Section / Social proof` — Kurs krótki desktop | `6511:50446` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6511-50446) | social proof |
| `Section / Social proof` — Kurs roczny desktop | `6655:56175` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6655-56175) | social proof |
| `Section / Social proof — Fakty o szkole` — O nas desktop | `5256:30566` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=5256-30566) | social proof |
| `Section / Hero` — Strona główna desktop | `6511:50399` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6511-50399) | [audit 2026-11-16](audits/2026-11-16-audit-publishing-school.md) |
| `Section / Footer` — Strona główna desktop | `6511:50431` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6511-50431) | audit 2026-11-16 |
| `Section / Hero` — Kurs krótki desktop | `6530:81078` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6530-81078) | audit 2026-11-16 |
| `Section / Anchor nav` — Kurs roczny desktop | `6655:56173` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6655-56173) | audit 2026-11-16 |
| `Section / Hero` — Kurs roczny desktop | `6655:56174` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6655-56174) | audit 2026-11-16 |
| `Section / Contact` — Kurs roczny desktop | `6655:56265` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6655-56265) | audit 2026-11-16 |
| `footer` — Kurs roczny desktop | `6655:56266` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6655-56266) | audit 2026-11-16 |
| `Section / Text + accordion` (FAQ) — Kurs roczny desktop | `6673:95718` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6673-95718) | audit 2026-11-16 |
| `Section / Footer` — strona Desktop (w audycie z 16.11 opisane jako „Dofinansowanie — sekcja”) | `5569:35492` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=5569-35492) | audit 2026-11-16 |
| `Section / List / Teachers` — Kadra desktop | `6747:47760` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6747-47760) | audit 2026-11-16 |
| `Section / Enrollment paths` — Rekrutacja desktop | `7655:38724` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7655-38724) | [sekcje z zakładkami](design-system/figma/figma-sekcje-z-zakladkami.md) |
| `Section / Awards` (instancja Media split) — O nas desktop | `8503:5` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8503-5) | [decisions.md](decisions.md) |
| `Section / Cards` wariant `cards=steps, columns=1, viewport=mobile` (dawne „Section / Steps / Mobile”) | `7328:23781` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7328-23781) | [decisions.md](decisions.md) |
| `Section / Hero` wariant Centered proof, desktop | `7506:20665` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7506-20665) | [decisions.md](decisions.md) |
| `Section / Hero` wariant Contact split, desktop | `7511:20346` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7511-20346) | [decisions.md](decisions.md) |
| `Section / Funding paths` wariant desktop | `7554:46175` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7554-46175) | [sekcje z zakładkami](design-system/figma/figma-sekcje-z-zakladkami.md) |
| `Section / Enrollment paths` wariant desktop | `7555:46221` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7555-46221) | sekcje z zakładkami |
| `Section / Media split — Miejsce nauki` wariant desktop | `8460:70798` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8460-70798) | [decisions.md](decisions.md) |
| `Section / Media split` warianty mobile left/list, left/cards | `8531:3`, `8531:94` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8531-3) | [handoff 2026-12-02](audits/2026-12-02-developer-handoff.md) |
| `oldHeader / mobile` (nieaktualny; obecny `Header / mobile` `8359:70585`) | `6999:45796` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6999-45796) | [audit mobile 2026-11-23](audits/2026-11-23-audit-mobile.md) |
| Contact form / Prototype — wybór scenariusza | `7871:61173` | [projekt](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7871-61173), [prototyp](https://www.figma.com/proto/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?page-id=7993%3A21889&node-id=7871-61173&starting-point-node-id=7871%3A61173&scaling=contain) | [design-system.md](design-system/design-system.md), 14.16 |
| Contact form — Prototype review (sekcja) | `7871:61172` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7871-61172) | design-system, 14.16 |
| Contact form / Preview / mobile | `7871:61674` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7871-61674) | design-system, 14.16 |
| Komponent `Aspect Ratio` | `7190:16035` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7190-16035) | [decisions.md](decisions.md) |
| Spec „Mobile 360 — audyt i propozycje” (strona Mobile) | `7212:22418` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7212-22418) | [decisions.md](decisions.md) |
| Spec „Siatka 12 kolumn — plan” (strona Lists) | `7220:15275` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7220-15275) | [decisions.md](decisions.md) |
| `Carousel / Funding track mobile` (slide=1–4) | `7214:50616` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7214-50616) | [decisions.md](decisions.md) |
| Biblioteka zdjęć `media/…` (sekcja Media, strona Brand & media) | `5841:20462` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=5841-20462) | [decisions.md](decisions.md) |
| `media/map-krakow-kosynierow`, `media/awards-orly-edukacji` | `8460:70903`, `8503:4` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8460-70903) | [decisions.md](decisions.md) |

## List library (2026-11-28)

| Component / preview | node-id | Link | Described in |
|---|---|---|---|
| Lists / Preview — trzy sekcje | `7645:40024` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7645-40024) | [design-system.md](design-system/design-system.md), 14.13 |
| Tabs — sekcja z komponentem (strona Tabs) | `6164:43163` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6164-43163) | design-system, 14.15 |
| Archive / Tabs frames / 2026-11-29 — ukryte oryginalne ramki | `7812:19750` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7812-19750) | 28 ramek zachowanych bez usuwania |
| Section / List / Courses, Teachers, Gallery — warianty desktop | `6501:125660`, `7620:19442`, `7620:19449` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=6501-125660) | design-system, 14.13 |
| List / Courses, List / Teachers, List / Gallery | `5299:118675`, `6706:47160`, `6706:54965` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=5299-118675) | design-system, 14.13 |

## Gallery and Lightbox (2026-11-29)

| Component / prototype | node-id | Link |
|---|---|---|
| Lightbox — sekcja z komponentami i przepływami | `7698:89511` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7698-89511) |
| Gallery / Prototype / Desktop, Mobile | `7721:19169`, `7721:19170` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7721-19169) |
| Gallery / Lightbox / Overlay / Desktop, Mobile | `7721:19075`, `7721:19122` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=7721-19075) |

## Foundations (2026-11-30)

Strony pliku od 30.11 mają nowe nazwy: `Sections` → `Lists`, `Icony` → `Icons`, `Zasoby (logo, zdjęcia)` → `Brand & media`, `Siatki i layout 2` → `Layout & grid`, `Cienie (Shadow)` → `Elevation`.

| Page | node-id | Link | Contents |
|---|---|---|---|
| Color | `8073:2` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8073-2) | role kolorów, gradient, kategorie, palety |
| Typography | `8079:2` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8079-2) | skala Desktop / Mobile, 30 stylów, pary styl + kolor |
| Spacing & shape | `8079:284` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8079-284) | skala, role sekcji, rytm, zaokrąglenia, linie |
| Layout & grid | `8080:88` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8080-88) | style siatki, kolumny, breakpointy |
| Elevation | `8080:163` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8080-163) | role i użycie cieni |
| Icons | `8080:461` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8080-461) | rozmiary, zmienne, kolory |
| Brand & media | `8080:563` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8080-563) | logo, zdjęcia, nazwy |
| Design tokens / Przegląd | `8581:3` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8581-3) | kolekcje, zasady, lista „Do uporządkowania” (2.12) |
| Design tokens / Semantic | `8582:2` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8582-2) | 176 tokenów: Desktop, Mobile, alias, opis (2.12) |
| Design tokens / Primitive | `8584:912` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8584-912) | paleta 170 kolorów, skale liczbowe, cienie (2.12) |
| Design tokens / Prototype | `8584:1635` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8584-1635) | 139 zmiennych stanu prototypu (2.12) |

Od 2.12 komponenty sekcji desktop leżą na stronach grupy SECTIONS (Hero, Social proof, Media split, Text + accordion, Pricing, Funding, Enrollment, Reviews, Blog, CTA, Contact); node-id bez zmian. Plan: [plans/2026-12-02-porzadek-desktop.md](plans/2026-12-02-porzadek-desktop.md).

## Inbox / To review

| Section | node-id | Link |
|---|---|---|
| Inbox / To review — stare warianty Mobile 360, strona Cards | `8509:1406` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8509-1406) |
| Inbox / To review — stare warianty Media split 360, strona Media split | `8531:2` | [open](https://www.figma.com/design/KEeYXa2v9EHcMh95C4xxpc/PS-Hi-Fi?node-id=8531-2) |

## Removed on 2026-12-03

Te ID są w starszych dokumentach, ale węzłów nie ma już w pliku: `6511:50437`, `6511:53973`, `6511:53976`, `6673:96478`, `6999:87331`, `6999:76851`, `7677:21142`, `7679:19777`, `7678:34948`, `7678:35140`, `6511:50401`, `6511:50436`, `6694:40639`, `6673:95870`, `6747:45996`, `6511:53975`, `6511:53981`, `6511:53983`, `6511:53985`, `6673:96022`, `6706:45764`, `6706:54108`, `6999:87536`, `7047:21659`, `7665:20983`, `7730:31213`, `7107:48181`. Aktualne odpowiedniki: tabele „Screens” i „Canonical components” wyżej.
