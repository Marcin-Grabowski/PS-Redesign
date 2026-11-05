/** Grupy kursów — kolory z tokenów Figmy color/category/* (zob. globals.css). */
export type CategoryKey = "3d" | "dtp" | "web" | "marketing"

export const CATEGORY: Record<
  CategoryKey,
  { label: string; tile: string; badge: string }
> = {
  "3d": {
    label: "Grafika 3D",
    tile: "bg-cat-3d text-cat-3d-foreground",
    badge: "bg-cat-3d text-cat-3d-foreground",
  },
  dtp: {
    label: "DTP i druk",
    tile: "bg-cat-dtp text-cat-dtp-foreground",
    badge: "bg-cat-dtp text-cat-dtp-foreground",
  },
  web: {
    label: "Web i UX",
    tile: "bg-cat-web text-cat-web-foreground",
    badge: "bg-cat-web text-cat-web-foreground",
  },
  marketing: {
    label: "Grafika i marketing",
    tile: "bg-cat-marketing text-cat-marketing-foreground",
    badge: "bg-cat-marketing text-cat-marketing-foreground",
  },
}

const SITE = "https://publishingschool.pl"

/** Kursy roczne — opisy i narzędzia z site/build.py. */
export const ANNUAL_COURSES = [
  {
    category: "3d",
    name: "Grafika 3D",
    description:
      "Modelujesz i renderujesz w Blenderze, Cinema 4D i ZBrushu. Kończysz z portfolio 3D pod gry, reklamę i wizualizacje.",
    tools: ["Blender", "Cinema 4D", "Maya", "ZBrush", "Unity"],
    href: `${SITE}/grafika-3d/`,
  },
  {
    category: "dtp",
    name: "Grafika DTP",
    description:
      "Składasz książki, katalogi i opakowania w InDesignie. Uczysz się przygotowywać pliki, które drukarnia przyjmie bez poprawek.",
    tools: ["InDesign", "Photoshop", "Illustrator"],
    href: `${SITE}/poligrafia-dtp/`,
  },
  {
    category: "web",
    name: "Web Designer UI/UX",
    description:
      "Projektujesz w Figmie, budujesz strony w WordPressie i Webflow, kodujesz w HTML i CSS. Nie potrzebujesz doświadczenia.",
    tools: ["Figma", "WordPress", "Webflow", "HTML", "CSS"],
    href: `${SITE}/web-design/`,
  },
  {
    category: "marketing",
    name: "Graphic Designer",
    description:
      "Projektujesz kampanie, logo i rolki do internetu i druku, a teksty reklamowe piszesz z pomocą AI.",
    tools: ["Photoshop", "Illustrator", "InDesign", "After Effects", "CapCut"],
    href: `${SITE}/grafika-reklamowa/`,
  },
] as const satisfies readonly {
  category: CategoryKey
  name: string
  description: string
  tools: readonly string[]
  href: string
}[]
