import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

// Building blocks of the test-only component preview. Each specimen wraps exactly one component in a box
// of the component's own size, so tests can screenshot it by its id and compare it with the Figma variant.

export function SpecimenGroup({
  title,
  surface = "light",
  className,
  children,
}: {
  title: string
  /** dark = on the Figma bg/gradient, for variants meant for dark surfaces. */
  surface?: "light" | "dark"
  className?: string
  children: ReactNode
}) {
  return (
    <section className="flex flex-col gap-4">
      <h3 className="text-h4 font-semibold text-balance">{title}</h3>
      {/* Scrolls sideways when Figma widths exceed a phone screen; focusable so keyboard users can scroll it. */}
      <div
        role="group"
        aria-label={title}
        tabIndex={0}
        data-surface={surface}
        className={cn(
          "flex max-w-full flex-wrap items-start gap-x-8 gap-y-6 overflow-x-auto rounded-lg p-6",
          surface === "dark" ? "bg-brand-gradient text-(--color-text-inverse)" : "border border-border",
          className,
        )}
      >
        {children}
      </div>
    </section>
  )
}

export function Specimen({
  id,
  label,
  className,
  children,
}: {
  /** Stable id used by tests, e.g. "button/primary/light". */
  id: string
  label?: string
  className?: string
  children: ReactNode
}) {
  return (
    <figure className="flex max-w-full min-w-0 flex-col items-start gap-2">
      <div data-specimen={id} className={cn("inline-flex", className)}>
        {children}
      </div>
      <figcaption className="text-caption opacity-70">{label ?? id}</figcaption>
    </figure>
  )
}
