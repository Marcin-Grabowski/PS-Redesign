import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Badge, BadgeDot, badgeVariants } from "@/components/ui/badge"

const COLORS = ["web", "3d", "dtp", "marketing", "neutral", "important", "info", "white"] as const
const VARIANTS = ["default", "secondary", "outline", "ghost"] as const

describe("Badge", () => {
  it("renders a span with its label", () => {
    render(<Badge color="important">Nadtytuł</Badge>)
    expect(screen.getByText("Nadtytuł").tagName).toBe("SPAN")
  })

  it("binds category colours as in Figma (accent / bg / fg)", () => {
    expect(badgeVariants({ variant: "default", color: "web" })).toContain("bg-cat-web-accent")
    expect(badgeVariants({ variant: "default", color: "web" })).toContain("text-cat-web-accent-foreground")
    expect(badgeVariants({ variant: "secondary", color: "3d" })).toContain("bg-cat-3d ")
    expect(badgeVariants({ variant: "secondary", color: "3d" })).toContain("text-cat-3d-foreground")
    expect(badgeVariants({ variant: "outline", color: "dtp" })).toContain("inset-ring-cat-dtp-foreground")
    expect(badgeVariants({ variant: "ghost", color: "marketing" })).toContain("text-cat-marketing-foreground")
  })

  it("never puts white/fg text on the white/bg fill (decision D10, variant A)", () => {
    for (const variant of VARIANTS) {
      const classes = badgeVariants({ variant, color: "white" })
      expect(classes.includes("bg-badge-white ") && classes.includes("text-badge-white-foreground")).toBe(false)
    }
    expect(badgeVariants({ variant: "default", color: "white" })).toContain("bg-badge-white-accent")
    expect(badgeVariants({ variant: "secondary", color: "white" })).toContain("text-badge-white-accent-foreground")
    expect(badgeVariants({ variant: "ghost", color: "white" })).toContain("text-badge-white-foreground")
  })

  it("gives every variant and colour a text colour", () => {
    for (const variant of VARIANTS) {
      for (const color of COLORS) {
        expect(badgeVariants({ variant, color }), `${variant} ${color}`).toMatch(/(^|\s)text-(cat|badge)-/)
      }
    }
  })

  it("has two sizes from Figma: sm 20 px and default 24 px", () => {
    expect(badgeVariants({ size: "sm" })).toContain("h-5")
    expect(badgeVariants({ size: "default" })).toContain("h-6")
  })

  it("has a destructive variant independent of the colour", () => {
    expect(badgeVariants({ variant: "destructive" })).toContain("bg-badge-destructive")
    expect(badgeVariants({ variant: "destructive" })).toContain("text-badge-destructive-foreground")
  })

  it("has a decorative dot hidden from assistive technology", () => {
    render(
      <Badge>
        <BadgeDot />
        Nabór trwa
      </Badge>,
    )
    const dot = document.querySelector('[data-slot="badge-dot"]')!
    expect(dot).toHaveAttribute("aria-hidden", "true")
    expect(screen.getByText("Nabór trwa")).toHaveTextContent(/^Nabór trwa$/)
  })

  // Figma circle-fil 6999:52647: an 8 px circle (size-2) inside a 12 px box (2 px margin each side), in the text colour.
  it("draws the dot as an 8 px circle in a 12 px box, in the text colour", () => {
    render(<BadgeDot />)
    const dot = document.querySelector('[data-slot="badge-dot"]')!
    for (const cls of ["size-2", "m-0.5", "rounded-full", "bg-current", "shrink-0"]) {
      expect(dot.className, cls).toContain(cls)
    }
  })

  it("lets the caller extend the dot classes without losing the Figma shape", () => {
    render(<BadgeDot className="opacity-70" />)
    const dot = document.querySelector('[data-slot="badge-dot"]')!
    expect(dot.className).toContain("opacity-70")
    expect(dot.className).toContain("rounded-full")
  })
})
