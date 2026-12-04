import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Icon } from "@/components/icons/icon"
import { CheckIcon, ChevronRightIcon } from "@/components/icons/material-symbols"

import { SiteShell } from "@/components/site-shell"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LINKS } from "@/lib/contact"
import { CATEGORY } from "@/lib/courses"
import { COURSE_PAGES, getCoursePage } from "@/lib/course-pages"
import { cn } from "@/lib/utils"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return COURSE_PAGES.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const course = getCoursePage(slug)
  if (!course) return {}
  return {
    title: course.name,
    description: course.lead,
  }
}

const primaryCta = buttonVariants()
const outlineCta = buttonVariants({ variant: "secondary" })
const arrowLink =
  "inline-flex items-center gap-1 text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"

/** Miejsce na treść, której nie ma w copy-decku. Nie wypełniamy zmyśleniami. */
function Placeholder({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-2xl border border-dashed border-muted-foreground/40 p-5 text-sm text-muted-foreground">
      {children}
    </p>
  )
}

function Section({
  id,
  title,
  children,
}: {
  id?: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className="py-12 sm:py-16">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:px-6">
        <h2 id={id ? `${id}-title` : undefined} className="text-3xl font-medium tracking-tight text-balance sm:text-4xl">
          {title}
        </h2>
        {children}
      </div>
    </section>
  )
}

export default async function CoursePage({ params }: Props) {
  const { slug } = await params
  const course = getCoursePage(slug)
  if (!course) notFound()

  const category = CATEGORY[course.category]
  const isAnnual = course.mode === "roczny"
  const enrollHref = isAnnual ? "/jak-sie-zapisac#roczny" : "/jak-sie-zapisac#krotki"

  const crumbs = isAnnual
    ? [{ label: "Strona główna", href: "/" }, { label: "Kursy roczne", href: "/#kursy-roczne" }]
    : [{ label: "Strona główna", href: "/" }, { label: "Kursy krótkie", href: LINKS.shortCourses }]

  return (
    <SiteShell>
      {/* Hero */}
      <section className="border-b bg-muted/40 py-12 sm:py-16">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 sm:px-6">
          <nav aria-label="Ścieżka" className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
            {crumbs.map((c) => (
              <span key={c.label} className="flex items-center gap-1">
                <Link href={c.href} className="hover:text-foreground hover:underline">
                  {c.label}
                </Link>
                <Icon icon={ChevronRightIcon} aria-hidden="true" className="size-3.5" />
              </span>
            ))}
            <span aria-current="page" className="text-foreground">{course.name}</span>
          </nav>

          <span className={cn("w-fit rounded-full px-3 py-1 text-sm font-medium", category.badge)}>
            {isAnnual ? course.badge : category.label}
          </span>

          <h1 className="text-4xl font-medium tracking-tight text-balance sm:text-5xl">{course.name}</h1>
          <p className="max-w-2xl text-lg text-pretty text-muted-foreground">{course.lead}</p>

          {!isAnnual && (
            <p className="text-sm">
              <span className="font-medium">Termin: </span>
              {course.term ?? "Termin wkrótce"}
            </p>
          )}

          <div className="flex flex-wrap gap-3">
            <Link href={enrollHref} className={primaryCta}>
              Zapisz się na kurs
            </Link>
            <Link href={isAnnual ? "#program" : "/kontakt#formularz"} className={outlineCta}>
              {isAnnual ? "Zobacz program" : "Zapytaj o termin"}
            </Link>
          </div>
        </div>
      </section>

      {/* Parametry */}
      <section aria-label="Parametry kursu" className="border-b">
        <dl className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-4 px-4 py-6 sm:px-6 lg:grid-cols-4">
          {course.facts.map((f) => (
            <div key={f.label} className="flex flex-col gap-1">
              <dt className="text-sm text-muted-foreground">{f.label}</dt>
              <dd className="text-base font-medium">{f.value}</dd>
            </div>
          ))}
        </dl>
        {isAnnual && (
          <p className="mx-auto w-full max-w-6xl px-4 pb-6 text-sm text-muted-foreground sm:px-6">
            Cena: [kwota] zł · Możliwe raty · w cenie materiały, nagrania i dyplom ·{" "}
            <Link href={LINKS.footer.Rekrutacja[1].href} className={arrowLink}>
              Sprawdź dofinansowanie ›
            </Link>
          </p>
        )}
      </section>

      {/* Dla kogo */}
      {course.forWhom.length > 0 && (
        <Section title="Dla kogo">
          <div className="grid gap-4 md:grid-cols-3">
            {course.forWhom.map((f) => (
              <Card key={f.title} className="rounded-3xl bg-muted py-6 ring-0">
                <CardHeader>
                  <CardTitle className="text-lg">{f.title}</CardTitle>
                  <CardDescription className="text-base">{f.text}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </Section>
      )}

      {/* Program */}
      <Section id="program" title="Program">
        {course.program ? (
          <ol className="grid gap-4 md:grid-cols-3">
            {course.program.map((m) => (
              <li key={m.title}>
                <Card className="h-full rounded-3xl bg-muted py-6 ring-0">
                  <CardHeader>
                    <CardTitle className="text-lg">{m.title}</CardTitle>
                    <CardDescription className="text-base">{m.text}</CardDescription>
                  </CardHeader>
                </Card>
              </li>
            ))}
          </ol>
        ) : (
          <Placeholder>[Program kursu do uzupełnienia przez szkołę. Nie wpisujemy modułów spoza copy-decku.]</Placeholder>
        )}
      </Section>

      {/* Kadra */}
      <Section title="Prowadzący">
        {course.staff.length > 0 ? (
          <ul className="grid gap-4 md:grid-cols-2">
            {course.staff.map((s) => (
              <li key={s.name} className="flex items-start gap-3 rounded-2xl bg-muted p-5">
                <Icon icon={CheckIcon} aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
                <div>
                  <p className="font-medium">{s.name}</p>
                  <p className="text-sm text-muted-foreground">{s.role}</p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <Placeholder>[Prowadzący do uzupełnienia przez szkołę.]</Placeholder>
        )}
      </Section>

      {/* Cena (kursy krótkie) */}
      {course.price && (
        <Section title="Cena">
          <p className="text-lg">
            <span className="text-3xl font-medium">{course.price}</span> za cały kurs
          </p>
          <p className="text-muted-foreground">
            16 godzin dydaktycznych (po 45 min) · hologramowany certyfikat w języku polskim w cenie
          </p>
          <p className="text-sm text-muted-foreground">
            Kurs możesz sfinansować z KFS.{" "}
            <Link href={LINKS.footer.Rekrutacja[1].href} className={arrowLink}>
              Sprawdź ›
            </Link>
          </p>
        </Section>
      )}

      {/* FAQ (kursy krótkie) */}
      {course.faq.length > 0 && (
        <Section title="Pytania">
          <Accordion className="flex flex-col gap-3">
            {course.faq.map((f, i) => (
              <AccordionItem key={f.q} value={`faq-${i}`} className="rounded-2xl border-0 bg-muted px-5">
                <AccordionTrigger className="py-4 text-base">{f.q}</AccordionTrigger>
                <AccordionContent className="pb-4">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Section>
      )}

      {/* Zakończenie */}
      {/* Dark band like the home page CTA: the Figma secondary button has no fill, so it needs a dark surface. */}
      <section aria-labelledby="kurs-cta-title" className="bg-(--color-gradient-end) py-12 text-(--color-text-inverse) sm:py-16">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-5 px-4 sm:px-6">
          <h2 id="kurs-cta-title" className="text-3xl font-medium tracking-tight text-balance sm:text-4xl">
            Nie wiesz, czy to dla Ciebie?
          </h2>
          <p className="max-w-2xl text-lg text-pretty opacity-90">
            Opowiedz, co chcesz robić, a sekretariat podpowie kurs i poziom.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href={enrollHref} className={buttonVariants()}>
              Zapisz się na kurs
            </Link>
            <Link href="/kontakt#formularz" className={buttonVariants({ variant: "secondary", surface: "dark" })}>
              Zadaj pytanie
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  )
}
