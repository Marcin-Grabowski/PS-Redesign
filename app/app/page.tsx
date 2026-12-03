import Image from "next/image"
import {
  BoxIcon,
  CalendarDaysIcon,
  CheckIcon,
  ChevronRightIcon,
  ClockIcon,
  GraduationCapIcon,
  LandmarkIcon,
  MapPinIcon,
  MegaphoneIcon,
  PanelsTopLeftIcon,
  PhoneIcon,
  PiggyBankIcon,
  PrinterIcon,
  StarIcon,
  WalletIcon,
} from "lucide-react"

import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Separator } from "@/components/ui/separator"
import { CONTACT, LINKS } from "@/lib/contact"
import { ANNUAL_COURSES, CATEGORY, type CategoryKey } from "@/lib/courses"
import { cn } from "@/lib/utils"

const SITE = "https://publishingschool.pl"

const CATEGORY_ICON: Record<CategoryKey, typeof BoxIcon> = {
  "3d": BoxIcon,
  dtp: PrinterIcon,
  web: PanelsTopLeftIcon,
  marketing: MegaphoneIcon,
}

const primaryCta = cn(buttonVariants(), "h-11 px-5 text-base")
const outlineCta = cn(
  buttonVariants({ variant: "outline" }),
  "h-11 border-primary px-5 text-base text-primary hover:text-primary"
)
const arrowLink =
  "inline-flex items-center gap-1 text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"

function Container({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6", className)} {...props} />
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-medium tracking-wide text-primary uppercase">{children}</p>
}

function SectionHead({
  eyebrow,
  title,
  lead,
  id,
}: {
  eyebrow: string
  title: string
  lead?: string
  id: string
}) {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="text-3xl font-medium tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {lead && <p className="text-lg text-pretty text-muted-foreground">{lead}</p>}
    </div>
  )
}

function CategoryTile({ category }: { category: CategoryKey }) {
  const Icon = CATEGORY_ICON[category]
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-12 shrink-0 items-center justify-center rounded-xl",
        CATEGORY[category].tile
      )}
    >
      <Icon className="size-6" />
    </span>
  )
}

function CategoryBadge({ category }: { category: CategoryKey }) {
  return (
    <Badge className={cn("h-6 px-2.5 text-xs", CATEGORY[category].badge)}>
      {CATEGORY[category].label}
    </Badge>
  )
}

/** Karta kursu: bez cienia, tło color/bg/muted, zaokrąglenie 24 px — jak w Figmie. */
const courseCard = "h-full rounded-3xl bg-muted py-6 ring-0 [--card-spacing:--spacing(6)]"

const PROOF = [
  { icon: ClockIcon, title: "28 lat", text: "doświadczenia w uczeniu grafiki" },
  { icon: LandmarkIcon, title: "Rejestr MEN", text: "RSPO nr 277460" },
  { icon: GraduationCapIcon, title: "Dyplom PL/EN", text: "legitymacja i zaświadczenia" },
  { icon: PiggyBankIcon, title: "Dofinansowanie", text: "urząd pracy lub KFS" },
]

const FUNDING = [
  {
    value: "pracuje",
    title: "Pracuję lub prowadzę działalność",
    intro: "Sekretariat pomoże przygotować dokumenty do wniosku.",
    points: [
      "KFS: wniosek składa pracodawca w urzędzie pracy",
      "Działalność gospodarcza: kurs wliczasz w koszty i dostajesz fakturę",
    ],
  },
  {
    value: "szukam",
    title: "Szukam pracy albo chcę zmienić zawód",
    intro: "Urząd pracy może opłacić kurs osobom bezrobotnym.",
    points: ["Sekretariat pomoże przygotować dokumenty do wniosku"],
  },
  {
    value: "szkole",
    title: "Szkolę pracowników",
    intro: "Szkolenie zespołu możesz sfinansować z KFS.",
    points: ["Przygotujemy ofertę i dokumenty do wniosku"],
  },
]

export default function HomePage() {
  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader />
      <main id="main" className="flex-1">
        {/* Hero */}
        <section aria-labelledby="hero-title" className="overflow-x-clip py-16 lg:py-24">
          <Container className="grid items-center gap-12 lg:grid-cols-2">
            <div className="flex flex-col items-start gap-5">
              <Badge className={cn("h-7 gap-1.5 px-3 text-sm", CATEGORY.web.badge)}>
                <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
                Nabór na kursy roczne do 30 września
              </Badge>
              <h1
                id="hero-title"
                className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl"
              >
                Zostań grafikiem.
                <br />
                Od podstaw do portfolio
              </h1>
              <p className="max-w-xl text-pretty text-muted-foreground">
                Kursy roczne z grafiki 3D, DTP, web designu i reklamy. Uczysz się od praktyków i
                kończysz z portfolio oraz dyplomem polsko-angielskim.
              </p>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <CalendarDaysIcon className="size-4 text-primary" aria-hidden="true" />
                  Zajęcia co drugi weekend
                </li>
                <li className="flex items-center gap-2">
                  <MapPinIcon className="size-4 text-primary" aria-hidden="true" />
                  Online lub w Krakowie
                </li>
                <li className="flex items-center gap-2">
                  <WalletIcon className="size-4 text-primary" aria-hidden="true" />
                  11 rat 0% lub dofinansowanie KFS
                </li>
              </ul>
              <div className="flex flex-wrap gap-3 pt-1">
                <a href="#kursy-roczne" className={primaryCta}>
                  Zobacz kursy roczne
                </a>
                <a href="#kursy-krotkie" className={outlineCta}>
                  Przeglądaj kursy krótkie
                </a>
              </div>
              <p className="text-sm text-muted-foreground">
                Wahasz się? Zadzwoń, pomożemy dobrać kurs. Telefon odbieramy{" "}
                {CONTACT.phoneHours}.
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-md">
              <span
                aria-hidden="true"
                className="absolute -top-4 -right-4 size-16 rounded-full bg-[#b0b613]"
              />
              <span
                aria-hidden="true"
                className="absolute -right-6 -bottom-6 size-24 rounded-full border-[10px] border-[#00afcb]"
              />
              <Image
                src="/img/hero-probnik-kolorow.webp"
                alt="Kursantka porównuje próbniki kolorów"
                width={766}
                height={1164}
                priority
                className="relative aspect-[4/5] w-full rounded-3xl object-cover"
              />
              <div className="absolute bottom-8 -left-6 flex items-center gap-3 rounded-2xl bg-background px-4 py-3 shadow-md">
                <span className="flex size-10 items-center justify-center rounded-xl bg-accent text-sm font-semibold text-accent-foreground">
                  28
                </span>
                <span className="text-sm leading-tight">
                  <span className="block text-xs text-muted-foreground">Tradycja i doświadczenie</span>
                  <span className="font-medium">Uczymy grafiki od 1998 roku</span>
                </span>
              </div>
            </div>
          </Container>
        </section>

        {/* Pasek zaufania */}
        <section aria-label="Dlaczego Publishing School" className="bg-muted py-10">
          <Container>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PROOF.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex items-center gap-3 rounded-2xl bg-background p-4">
                  <span
                    aria-hidden="true"
                    className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground"
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className="text-sm">
                    <span className="block font-medium">{title}</span>
                    <span className="text-xs text-muted-foreground">{text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {/* Kursy roczne */}
        <section id="kursy-roczne" aria-labelledby="roczne-title" className="scroll-mt-20 py-20">
          <Container className="flex flex-col gap-10">
            <SectionHead
              id="roczne-title"
              eyebrow="Kursy roczne"
              title="9 miesięcy przygotowania do pracy w grafice"
              lead="Wybierz kierunek i zacznij budować portfolio. Każdy kurs to 200 godzin zajęć i dyplom polsko-angielski."
            />
            <ul className="grid gap-6 md:grid-cols-2">
              {ANNUAL_COURSES.map((c) => (
                <li key={c.name}>
                  <Card className={courseCard}>
                    <CardHeader className="gap-4">
                      <div className="flex items-start justify-between gap-4">
                        <CategoryTile category={c.category} />
                        <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                          <ClockIcon className="size-4" aria-hidden="true" />
                          200 godzin zajęć
                        </span>
                      </div>
                      <CardTitle className="text-xl font-semibold">
                        <h3>{c.name}</h3>
                      </CardTitle>
                      <CardDescription className="text-base text-foreground">
                        {c.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-3">
                      <Separator />
                      <p className="text-sm">Program obejmuje:</p>
                      <ul className="flex flex-wrap gap-2" aria-label={`Narzędzia: ${c.name}`}>
                        {c.tools.map((t) => (
                          <li key={t}>
                            <Badge variant="outline" className="h-6 bg-background px-2.5 text-muted-foreground">
                              {t}
                            </Badge>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                    <CardFooter className="mt-auto justify-between gap-4 bg-transparent">
                      <CategoryBadge category={c.category} />
                      <a href={c.href} className={arrowLink}>
                        Zobacz program<span className="sr-only"> kursu {c.name}</span>
                        <ChevronRightIcon className="size-4" aria-hidden="true" />
                      </a>
                    </CardFooter>
                  </Card>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {/* Kursy krótkie */}
        <section id="kursy-krotkie" aria-labelledby="krotkie-title" className="scroll-mt-20 pb-20">
          <Container className="flex flex-col gap-10">
            <SectionHead
              id="krotkie-title"
              eyebrow="Kursy krótkie"
              title="Pogłęb jedną umiejętność"
              lead="Nie potrzebujesz całego roku? Wybierz jeden temat lub narzędzie i zacznij w najbliższym terminie."
            />
            <ul className="grid gap-6 lg:grid-cols-3">
              <li>
                <Card className={courseCard}>
                  <CardHeader className="gap-4">
                    <CategoryTile category="3d" />
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <CalendarDaysIcon className="size-4" aria-hidden="true" />
                        17, 18 i 24.10.2026
                      </span>
                      <span className="flex items-center gap-1.5">
                        <ClockIcon className="size-4" aria-hidden="true" />
                        16 godz. · 870 zł
                      </span>
                    </div>
                    <CardTitle className="text-xl font-semibold">
                      <h3>Blender 3D od podstaw</h3>
                    </CardTitle>
                    <CardDescription className="text-base text-foreground">
                      Modelujesz, teksturujesz i renderujesz własną scenę do portfolio. Zajęcia
                      online, 9:00–13:30.
                    </CardDescription>
                  </CardHeader>
                  <CardFooter className="mt-auto justify-between gap-4 bg-transparent">
                    <CategoryBadge category="3d" />
                    <a href={`${SITE}/najblizsze-kursy-2/`} className={arrowLink}>
                      Program i termin<span className="sr-only"> kursu Blender 3D od podstaw</span>
                      <ChevronRightIcon className="size-4" aria-hidden="true" />
                    </a>
                  </CardFooter>
                </Card>
              </li>
              {[
                {
                  title: "Wszystkie kursy krótkie",
                  text: "Wybierz jedno narzędzie lub temat i porównaj terminy oraz ceny.",
                  cta: "Zobacz katalog kursów",
                  href: `${SITE}/najblizsze-kursy-2/`,
                },
                {
                  title: "Szkolenie dla zespołu",
                  text: "Dopasujemy zakres, termin i miejsce do potrzeb Twojej firmy. Wycenę dostajesz w 2 dni robocze.",
                  cta: "Zamów wycenę",
                  href: "/kontakt#formularz",
                },
              ].map((c) => (
                <li key={c.title}>
                  <Card className={courseCard}>
                    <CardHeader className="gap-3">
                      <CardTitle className="text-xl font-semibold">
                        <h3>{c.title}</h3>
                      </CardTitle>
                      <CardDescription className="text-base text-foreground">{c.text}</CardDescription>
                    </CardHeader>
                    <CardFooter className="mt-auto justify-end bg-transparent">
                      <a href={c.href} className={arrowLink}>
                        {c.cta}
                        <ChevronRightIcon className="size-4" aria-hidden="true" />
                      </a>
                    </CardFooter>
                  </Card>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {/* O szkole */}
        <section aria-labelledby="szkola-title" className="pb-20">
          <Container className="grid items-center gap-12 lg:grid-cols-2">
            <Image
              src="/img/o-szkole-laptop.webp"
              alt="Kursant projektuje na laptopie przy biurku z notatkami"
              width={1016}
              height={884}
              className="w-full rounded-3xl object-cover"
            />
            <div className="flex flex-col items-start gap-4">
              <Eyebrow>O szkole</Eyebrow>
              <h2 id="szkola-title" className="text-3xl font-medium tracking-tight text-balance sm:text-4xl">
                Uczymy praktycznie, od pierwszych zajęć
              </h2>
              <p className="text-pretty text-muted-foreground">
                Uczą graficy, projektanci, programiści i poligrafowie, którzy na co dzień pracują w
                zawodzie. Od 1998 roku prowadzimy zajęcia bez wykładów — każdy kurs kończysz z pracami
                do portfolio.
              </p>
              <ul className="flex flex-col gap-2 text-sm">
                {[
                  "Pracujesz w programach od pierwszego zjazdu",
                  "Prowadzący pokazują, jak robi się to w prawdziwych projektach",
                ].map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
              <a href={`${SITE}/o-szkole/`} className={cn(outlineCta, "h-10 text-sm")}>
                Poznaj szkołę
              </a>
              <ul className="grid w-full gap-3 pt-2 sm:grid-cols-2">
                {[
                  { title: "Orły Edukacji", text: "wyróżnienie w latach 2019–2025" },
                  { title: "Status słuchacza", text: "honorowany przez urzędy pracy" },
                ].map((s) => (
                  <li key={s.title} className="rounded-2xl bg-muted px-4 py-3 text-sm">
                    <span className="block font-medium text-primary">{s.title}</span>
                    <span className="text-xs text-muted-foreground">{s.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>

        {/* Dofinansowanie */}
        <section aria-labelledby="dofinansowanie-title" className="bg-muted py-20">
          <Container className="grid gap-10 lg:grid-cols-[2fr_3fr]">
            <div className="flex flex-col items-start gap-4">
              <Eyebrow>Dofinansowanie</Eyebrow>
              <h2
                id="dofinansowanie-title"
                className="text-3xl font-medium tracking-tight text-balance sm:text-4xl"
              >
                Sprawdź, jak sfinansować kurs w Twojej sytuacji
              </h2>
              <p className="text-pretty text-muted-foreground">
                Jesteśmy w Rejestrze Instytucji Szkoleniowych WUP (nr 2.12/00188/2021), więc za kurs
                może zapłacić urząd pracy albo KFS. Sekretariat pomoże przygotować dokumenty.
              </p>
              <a href={LINKS.footer.Rekrutacja[1].href} className={cn(outlineCta, "h-10 bg-transparent text-sm")}>
                Zobacz wszystkie opcje dofinansowania
              </a>
              <p className="text-xs text-muted-foreground">
                Informacje ogólne. O przyznaniu dofinansowania decyduje urząd pracy.
              </p>
            </div>
            <Accordion defaultValue={["pracuje"]} className="flex flex-col gap-3">
              {FUNDING.map((f) => (
                <AccordionItem key={f.value} value={f.value} className="rounded-2xl border-0 bg-background px-5">
                  <AccordionTrigger className="py-4 text-base">{f.title}</AccordionTrigger>
                  <AccordionContent className="flex flex-col gap-2 pb-4">
                    <p>{f.intro}</p>
                    <ul className="flex flex-col gap-1.5">
                      {f.points.map((p) => (
                        <li key={p} className="flex items-start gap-2">
                          <CheckIcon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Container>
        </section>

        {/* Opinie — miejsca na prawdziwe opinie (PRODUCT.md: nie zmyślamy) */}
        <section aria-labelledby="opinie-title" className="py-20">
          <Container>
            <Carousel opts={{ align: "start" }} className="flex flex-col gap-6">
              <div className="flex items-end justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <Eyebrow>Opinie</Eyebrow>
                  <h2 id="opinie-title" className="text-3xl font-medium tracking-tight sm:text-4xl">
                    Opinie słuchaczy w Google
                  </h2>
                  <p className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="flex text-muted-foreground/50" aria-hidden="true">
                      {Array.from({ length: 5 }, (_, i) => (
                        <StarIcon key={i} className="size-4" />
                      ))}
                    </span>
                    [OCENA] średnia i liczba opinii z wizytówki Google szkoły
                  </p>
                </div>
                <div className="flex gap-2">
                  <CarouselPrevious className="static size-10 translate-y-0 border-primary text-primary" />
                  <CarouselNext className="static size-10 translate-y-0 border-primary text-primary" />
                </div>
              </div>
              <CarouselContent>
                {Array.from({ length: 6 }, (_, i) => (
                  <CarouselItem key={i} className="sm:basis-1/2 lg:basis-1/3">
                    <Card className="h-full rounded-3xl ring-foreground/10">
                      <CardHeader className="flex flex-row items-center gap-3">
                        <Avatar>
                          <AvatarFallback>?</AvatarFallback>
                        </Avatar>
                        <div className="text-sm">
                          <p className="font-medium">[Imię z opinii]</p>
                          <p className="text-xs text-muted-foreground">[Kurs] · opinia z Google</p>
                        </div>
                      </CardHeader>
                      <CardContent className="text-sm">
                        [OPINIA] Miejsce na prawdziwą opinię z wizytówki Google szkoły. Wkleić
                        dosłownie, z imieniem autora.
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </Container>
        </section>

        {/* CTA */}
        <section aria-labelledby="cta-title" className="pb-20">
          <Container>
            <div className="flex flex-col items-center gap-4 rounded-3xl bg-(--color-gradient-end) px-6 py-14 text-center text-white">
              <h2 id="cta-title" className="text-3xl font-medium tracking-tight sm:text-4xl">
                Nie wiesz, który kurs wybrać?
              </h2>
              <p className="max-w-xl text-pretty text-white/80">
                Nabór na kursy roczne trwa do 30 września. Sekretariat pomoże wybrać kurs i sprawdzi,
                z jakiego dofinansowania możesz skorzystać.
              </p>
              <p className="flex flex-wrap items-center justify-center gap-x-2 font-medium">
                <PhoneIcon className="size-4" aria-hidden="true" />
                Zadzwoń:
                {CONTACT.phones.map((p, i) => (
                  <span key={p.href}>
                    {i > 0 && "lub "}
                    <a href={p.href} className="underline underline-offset-4 hover:no-underline">
                      +48 {p.label}
                    </a>
                  </span>
                ))}
                <span className="font-normal text-white/80">({CONTACT.phoneHours})</span>
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <a href="/kontakt#formularz" className={primaryCta}>
                  Zadaj pytanie
                </a>
                <a
                  href="#kursy-roczne"
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "h-11 border-white/60 bg-transparent px-5 text-base text-white hover:bg-white/10 hover:text-white"
                  )}
                >
                  Zobacz kursy roczne
                </a>
              </div>
            </div>
          </Container>
        </section>

      </main>
      <SiteFooter />
    </div>
  )
}
