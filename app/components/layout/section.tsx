import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

// Figma: Section / * component sets (e.g. Section / Cards 8467:4529). Section padding, container width
// and the header → content gap come from tokens (padding/section/*, Container 1280).

const TONE = {
  default: "",
  // Figma paint style bg/gradient: the only gradient in the system.
  gradient: "bg-brand-gradient text-(--color-text-inverse)",
} as const

const SPACING = {
  default: "py-(--padding-section-y)",
  compact: "py-(--padding-section-y-compact)",
} as const

type SectionProps = {
  id?: string
  tone?: keyof typeof TONE
  spacing?: keyof typeof SPACING
  className?: string
  children: ReactNode
}

export function Section({ id, tone = "default", spacing = "default", className, children }: SectionProps) {
  return (
    <section id={id} className={cn("px-(--padding-section-x)", SPACING[spacing], TONE[tone], className)}>
      <Container className="flex flex-col gap-(--padding-section-gap)">{children}</Container>
    </section>
  )
}

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-site", className)}>{children}</div>
}

type SectionHeaderProps = {
  /** Slot above the title, e.g. a Badge (Figma: Badge ghost, important, sm). */
  badge?: ReactNode
  title: ReactNode
  description?: ReactNode
  align?: "center" | "start"
  /** Heading level follows the page outline; the look stays h2 (decision D8). */
  as?: "h1" | "h2" | "h3"
}

export function SectionHeader({ badge, title, description, align = "center", as: Heading = "h2" }: SectionHeaderProps) {
  return (
    <div className={cn("flex flex-col gap-4", align === "center" ? "items-center text-center" : "items-start text-start")}>
      {badge}
      <Heading className="max-w-(--component-section-header-heading-max-width) text-h2 font-semibold">{title}</Heading>
      {description ? (
        <p className="max-w-(--component-section-header-lead-max-width) text-body-md">{description}</p>
      ) : null}
    </div>
  )
}
