import type { CategoryKey } from "@/lib/courses"

/**
 * Strony kursów. Źródło treści: docs/strategy/copy-deck.md (stan 15.09.2026).
 * Pola `null` i teksty w nawiasach [ ] to miejsca do uzupełnienia — nie wpisujemy
 * liczb, cen ani opinii spoza copy-decku (PRODUCT.md, zasada z 2026-09-18).
 */
export type CourseMode = "roczny" | "krotki"

export type CoursePage = {
  slug: string
  mode: CourseMode
  category: CategoryKey
  name: string
  lead: string
  /** Tekst odznaki nad H1 (kategoria albo nabór). */
  badge: string
  forWhom: readonly { title: string; text: string }[]
  /** `null` = program do uzupełnienia (placeholder na stronie). */
  program: readonly { title: string; text: string }[] | null
  staff: readonly { name: string; role: string }[]
  /** Kursy roczne: cena nieznana (copy-deck). Kursy krótkie: cena z copy-decku. */
  price: string | null
  facts: readonly { label: string; value: string }[]
  /** Kursy krótkie: `null` = brak potwierdzonego terminu (stan „Termin wkrótce"). */
  term: string | null
  faq: readonly { q: string; a: string }[]
}

const PLACEHOLDER_PROGRAM = null

export const COURSE_PAGES: readonly CoursePage[] = [
  {
    slug: "web-designer-ui-ux",
    mode: "roczny",
    category: "web",
    name: "Web Designer UI/UX",
    badge: "Nabór 2026/27 · Online / Kraków",
    lead: "Nauczysz się projektować strony i aplikacje, które są wygodne dla użytkowników. Poznasz badania UX, Figmę i podstawy HTML oraz CSS. Kończysz z portfolio i dwujęzycznym dyplomem.",
    forWhom: [
      { title: "Chcesz zmienić zawód", text: "Przejdziesz od zera do pierwszych projektów w portfolio." },
      { title: "Zaczynasz od podstaw", text: "Nie potrzebujesz doświadczenia ani znajomości programów." },
      { title: "Pracujesz w pokrewnej branży", text: "Marketing, IT, druk: poszerzysz kompetencje o UX." },
    ],
    program: PLACEHOLDER_PROGRAM,
    staff: [
      { name: "dr Justyna Kraszewska-Kozik", role: "UX designer, doktor sztuk graficznych" },
      { name: "lic. Mateusz Najuch", role: "Projektant aplikacji www, Figma" },
      { name: "inż. Mateusz Janowski", role: "Programista, HTML5 i CSS3" },
      { name: "mgr Joanna Gracjasz", role: "Web designer, WordPress" },
    ],
    price: null,
    facts: [
      { label: "Forma", value: "Online lub Kraków" },
      { label: "Zjazdy", value: "Co 2 weekend" },
      { label: "Czas trwania", value: "Wrzesień–czerwiec" },
      { label: "Grupa", value: "10–12 osób" },
    ],
    term: null,
    faq: [],
  },
  {
    slug: "grafika-3d",
    mode: "roczny",
    category: "3d",
    name: "Grafika 3D",
    badge: "Nabór 2026/27 · Online / Kraków",
    lead: "Modelowanie, animacja i wizualizacje w Blenderze, Mayi i 3ds Max. Kończysz z portfolio 3D.",
    forWhom: [],
    program: PLACEHOLDER_PROGRAM,
    staff: [],
    price: null,
    facts: [
      { label: "Forma", value: "Online lub Kraków" },
      { label: "Zjazdy", value: "Co 2 weekend" },
      { label: "Czas trwania", value: "Wrzesień–czerwiec" },
      { label: "Grupa", value: "10–12 osób" },
    ],
    term: null,
    faq: [],
  },
  {
    slug: "grafika-dtp",
    mode: "roczny",
    category: "dtp",
    name: "Grafika DTP",
    badge: "Nabór 2026/27 · Online / Kraków",
    lead: "Skład publikacji, typografia i przygotowanie plików do druku. Kończysz z portfolio i dwujęzycznym dyplomem.",
    forWhom: [],
    program: PLACEHOLDER_PROGRAM,
    staff: [],
    price: null,
    facts: [
      { label: "Forma", value: "Online lub Kraków" },
      { label: "Zjazdy", value: "Co 2 weekend" },
      { label: "Czas trwania", value: "Wrzesień–czerwiec" },
      { label: "Grupa", value: "10–12 osób" },
    ],
    term: null,
    faq: [],
  },
  {
    slug: "graphic-designer",
    mode: "roczny",
    category: "marketing",
    name: "Graphic Designer",
    badge: "Nabór 2026/27 · Online / Kraków",
    lead: "Identyfikacja wizualna i reklama do internetu i druku. Kończysz z portfolio i dwujęzycznym dyplomem.",
    forWhom: [],
    program: PLACEHOLDER_PROGRAM,
    staff: [],
    price: null,
    facts: [
      { label: "Forma", value: "Online lub Kraków" },
      { label: "Zjazdy", value: "Co 2 weekend" },
      { label: "Czas trwania", value: "Wrzesień–czerwiec" },
      { label: "Grupa", value: "10–12 osób" },
    ],
    term: null,
    faq: [],
  },
  {
    slug: "blender-3d-od-podstaw",
    mode: "krotki",
    category: "3d",
    name: "Blender 3D od podstaw",
    badge: "Grafika 3D i animacja",
    lead: "Poznasz Blendera od pierwszego uruchomienia do gotowego renderu. Wymodelujesz, oteksturujesz i oświetlisz własną scenę, a na koniec przygotujesz ją do portfolio.",
    forWhom: [
      { title: "Zaczynasz od zera", text: "Nie potrzebujesz doświadczenia w grafice 3D." },
      { title: "Chcesz pokazać produkt w 3D", text: "Wizualizacje do sklepu, social mediów albo prezentacji." },
      { title: "Myślisz o pracy grafika 3D", text: "Kurs to pierwszy krok i pierwsza praca w portfolio." },
    ],
    program: [
      { title: "Moduł 1 · Interfejs i modelowanie", text: "Poruszanie się po programie i modelowanie low poly." },
      { title: "Moduł 2 · Materiały i światło", text: "Teksturowanie, shadery i oświetlenie sceny." },
      { title: "Moduł 3 · Kamera i render", text: "Ustawienie kamery, parametry renderu i finalizacja pracy." },
    ],
    staff: [{ name: "Anastasiia Dudina", role: "Graficzka 3D, specjalistka Blendera" }],
    price: "870 zł",
    facts: [
      { label: "Tryb", value: "Online" },
      { label: "Czas trwania", value: "16 h" },
      { label: "Poziom", value: "Od podstaw" },
      { label: "Cena", value: "870 zł za cały kurs" },
    ],
    term: null,
    faq: [
      { q: "Czego potrzebuję na zajęcia?", a: "Komputera z zainstalowanym Blenderem. Program jest darmowy." },
      { q: "Jak wyglądają zajęcia online?", a: "Łączysz się przez Jitsi i pracujesz w programie razem z prowadzącą. Nie trzeba zakładać konta." },
      { q: "Czy dostanę zaświadczenie?", a: "Tak. Certyfikat z hologramem szkoły wysyłamy pocztą po kursie." },
      { q: "Co jeśli termin mi nie pasuje?", a: "Napisz do sekretariatu. Zapiszemy Cię na kolejny termin albo ustalimy indywidualny." },
    ],
  },
]

export function getCoursePage(slug: string): CoursePage | undefined {
  return COURSE_PAGES.find((c) => c.slug === slug)
}
