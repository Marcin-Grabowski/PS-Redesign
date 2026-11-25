import type { Metadata } from "next"
import Link from "next/link"

import { SiteShell } from "@/components/site-shell"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { buttonVariants } from "@/components/ui/button"
import { CONTACT, LINKS } from "@/lib/contact"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Jak się zapisać",
  description:
    "Zapis na kurs roczny w 4 krokach i na kurs krótki w 3 krokach. Sprawdź, co wysłać, kiedy zapłacić i jak się z nami skontaktować.",
}

const STEPS_ANNUAL = [
  { title: "Formularz", text: "Wypełniasz formularz zgłoszeniowy wybranego kierunku." },
  { title: "Dokumenty", text: "Wysyłasz formularz i 2 zdjęcia paszportowe na adres sekretariatu." },
  { title: "Rozmowa wstępna", text: "Umawiasz krótką rozmowę online przez Jitsi, mailowo lub telefonicznie." },
  { title: "Pierwsze zajęcia", text: "Podpisujesz kontrakt edukacyjny i wnosisz opłatę startową." },
]

const STEPS_SHORT = [
  { title: "Formularz", text: "Wybierasz termin i wypełniasz formularz na stronie kursu, ok. 2 min." },
  { title: "Opłata z góry", text: "Opłacasz kurs przed startem. Dopiero wtedy miejsce jest Twoje." },
  { title: "Potwierdzenie", text: "Dostajesz e-mail z potwierdzeniem, harmonogramem i linkiem do zajęć online." },
]

const FAQ = [
  {
    q: "Jakie dokumenty są potrzebne?",
    a: "Na kurs roczny: formularz i 2 zdjęcia paszportowe. Na kurs krótki wystarczy formularz.",
  },
  {
    q: "Czy mogę zapisać się bez rozmowy?",
    a: "Na kurs krótki tak. Na kurs roczny przeprowadzamy krótką rozmowę wstępną online.",
  },
  {
    q: "Kiedy płacę za kurs?",
    a: "Za kurs krótki płacisz z góry, przed startem. Za kurs roczny opłatę startową wnosisz na pierwszych zajęciach, po przyjęciu.",
  },
  { q: "Czy jest limit wieku?", a: "Nie. Zajęcia są dla dorosłych w każdym wieku." },
]

const primaryCta = cn(buttonVariants(), "h-11 px-5 text-base")

function Steps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="grid gap-4 md:grid-cols-2">
      {steps.map((s, i) => (
        <li key={s.title} className="flex gap-4 rounded-3xl bg-muted p-6">
          <span
            aria-hidden="true"
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-base font-medium text-primary-foreground"
          >
            {i + 1}
          </span>
          <div className="flex flex-col gap-1">
            <p className="text-lg font-medium">{s.title}</p>
            <p className="text-muted-foreground">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

export default function EnrollPage() {
  return (
    <SiteShell>
      <section className="border-b bg-muted/40 py-12 sm:py-16">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 sm:px-6">
          <nav aria-label="Ścieżka" className="text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground hover:underline">
              Strona główna
            </Link>{" "}
            <span aria-hidden="true">›</span> <span aria-current="page" className="text-foreground">Jak się zapisać</span>
          </nav>
          <h1 className="text-4xl font-medium tracking-tight text-balance sm:text-5xl">Jak się zapisać</h1>
          <p className="max-w-2xl text-lg text-pretty text-muted-foreground">
            Zapis wygląda inaczej na kurs roczny i na kurs krótki. Wybierz, na co się zapisujesz, i sprawdź
            kolejne kroki.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#roczny" className={primaryCta}>
              Kurs roczny · 4 kroki
            </a>
            <a href="#krotki" className={cn(buttonVariants({ variant: "outline" }), "h-11 px-5 text-base")}>
              Kurs krótki · 3 kroki
            </a>
          </div>
        </div>
      </section>

      <section id="roczny" aria-labelledby="roczny-title" className="py-12 sm:py-16">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:px-6">
          <h2 id="roczny-title" className="text-3xl font-medium tracking-tight sm:text-4xl">
            Zapis na kurs roczny
          </h2>
          <p className="text-muted-foreground">Opłatę wnosisz dopiero po przyjęciu, na pierwszych zajęciach.</p>
          <Steps steps={STEPS_ANNUAL} />
          <div>
            <Link href="/kontakt#formularz" className={primaryCta}>
              Wybierz kurs roczny
            </Link>
          </div>
        </div>
      </section>

      <section id="krotki" aria-labelledby="krotki-title" className="bg-muted/40 py-12 sm:py-16">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:px-6">
          <h2 id="krotki-title" className="text-3xl font-medium tracking-tight sm:text-4xl">
            Zapis na kurs krótki
          </h2>
          <p className="text-muted-foreground">Bez zdjęć i rozmowy wstępnej. Miejsce rezerwuje opłata wniesiona z góry.</p>
          <Steps steps={STEPS_SHORT} />
          <div>
            <a href={LINKS.shortCourses} className={primaryCta}>
              Wybierz kurs krótki
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="py-12 sm:py-16">
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 sm:px-6">
          <h2 id="faq-title" className="text-3xl font-medium tracking-tight sm:text-4xl">
            Pytania o zapis
          </h2>
          <Accordion className="flex flex-col gap-3">
            {FAQ.map((f, i) => (
              <AccordionItem key={f.q} value={`faq-${i}`} className="rounded-2xl border-0 bg-muted px-5">
                <AccordionTrigger className="py-4 text-base">{f.q}</AccordionTrigger>
                <AccordionContent className="pb-4">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <p className="text-sm text-muted-foreground">
            Sekretariat: {CONTACT.secretariatHours} · Telefon: {CONTACT.phoneHours} ·{" "}
            <a href={`mailto:${CONTACT.email}`} className="text-primary underline-offset-4 hover:underline">
              {CONTACT.email}
            </a>
          </p>
        </div>
      </section>
    </SiteShell>
  )
}
