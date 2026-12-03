import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Container, Section, SectionHeader } from "@/components/layout/section"

describe("Section", () => {
  it("renders a section with the Figma section padding and a site-width container", () => {
    const { container } = render(<Section id="kursy"><p>Treść</p></Section>)
    const section = container.querySelector("section")!

    expect(section).toHaveAttribute("id", "kursy")
    expect(section).toHaveClass("px-(--padding-section-x)", "py-(--padding-section-y)")
    expect(section).not.toHaveClass("bg-brand-gradient")
    expect(screen.getByText("Treść").parentElement).toHaveClass("max-w-site", "gap-(--padding-section-gap)")
  })

  it("uses the compact vertical padding", () => {
    const { container } = render(<Section spacing="compact">x</Section>)
    expect(container.querySelector("section")).toHaveClass("py-(--padding-section-y-compact)")
  })

  it("uses the one brand gradient with inverse text", () => {
    const { container } = render(<Section tone="gradient">x</Section>)
    expect(container.querySelector("section")).toHaveClass("bg-brand-gradient", "text-(--color-text-inverse)")
  })
})

describe("Container", () => {
  it("centres content at the site width", () => {
    render(<Container>x</Container>)
    expect(screen.getByText("x")).toHaveClass("mx-auto", "w-full", "max-w-site")
  })
})

describe("SectionHeader", () => {
  it("renders an h2 styled as h2 with badge, title and lead", () => {
    render(<SectionHeader badge={<span>Nadtytuł</span>} title="Kursy roczne" description="Opis sekcji" />)
    const heading = screen.getByRole("heading", { level: 2, name: "Kursy roczne" })

    expect(heading).toHaveClass("text-h2", "font-semibold", "max-w-(--component-section-header-heading-max-width)")
    expect(screen.getByText("Opis sekcji")).toHaveClass("text-body-md", "max-w-(--component-section-header-lead-max-width)")
    expect(screen.getByText("Nadtytuł").compareDocumentPosition(heading)).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
    expect(heading.parentElement).toHaveClass("items-center", "text-center")
  })

  it("keeps the visual style when the heading level changes (D8)", () => {
    render(<SectionHeader as="h3" title="Program" align="start" />)
    const heading = screen.getByRole("heading", { level: 3, name: "Program" })

    expect(heading).toHaveClass("text-h2", "font-semibold")
    expect(heading.parentElement).toHaveClass("items-start", "text-start")
    expect(heading.parentElement?.querySelector("p")).toBeNull()
  })
})
