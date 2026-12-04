import { render, screen, within } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { LinkList } from "@/components/ui/list"

// The shape of lib/contact.ts LINKS.footer columns.
const LINKS = [
  { label: "Grafika 3D", href: "/kurs/grafika-3d" },
  { label: "Web designer UI/UX", href: "/kurs/web-designer-ui-ux" },
  { label: "Kursy krótkie", href: "https://publishing.school/najblizsze-kursy-2/" },
] as const

describe("LinkList (Figma Link List 6250:38274)", () => {
  it("is a list of links named by its title", () => {
    render(<LinkList title="Kursy" links={LINKS} />)
    const list = screen.getByRole("list", { name: "Kursy" })
    const links = within(list).getAllByRole("link")
    expect(links.map((link) => link.textContent)).toEqual(["Grafika 3D", "Web designer UI/UX", "Kursy krótkie"])
    expect(links[0]).toHaveAttribute("href", "/kurs/grafika-3d")
    expect(links[2]).toHaveAttribute("href", "https://publishing.school/najblizsze-kursy-2/")
  })

  it("renders the title as a paragraph unless the page outline asks for a heading (semantics independent of the style)", () => {
    const { rerender } = render(<LinkList title="Kursy" links={LINKS} />)
    expect(screen.queryByRole("heading")).toBeNull()
    expect(screen.getByText("Kursy").tagName).toBe("P")
    expect(screen.getByText("Kursy").className).toContain("font-semibold")

    rerender(<LinkList title="Kursy" titleAs="h2" links={LINKS} />)
    expect(screen.getByRole("heading", { level: 2, name: "Kursy" })).toBeInTheDocument()
  })

  it("has no title and an unnamed list when the title is left out (Figma show-title off)", () => {
    const { container } = render(<LinkList links={LINKS} />)
    expect(container.querySelector('[data-slot="link-list-title"]')).toBeNull()
    expect(screen.getByRole("list")).not.toHaveAccessibleName()
  })

  it("gives every link the trailing arrow of the Figma Link (show-right-icon)", () => {
    const { container } = render(<LinkList title="Kursy" links={LINKS} />)
    const items = container.querySelectorAll('[data-slot="link-list-item"]')
    expect(items).toHaveLength(3)
    items.forEach((item) => expect(item.querySelectorAll("svg")).toHaveLength(2)) // chevron_right and the hover arrow
  })

  it("light uses the primary links and the primary title colour", () => {
    render(<LinkList title="Kursy" links={LINKS} />)
    expect(screen.getByText("Kursy").className).toContain("text-foreground")
    expect(screen.getByRole("link", { name: "Grafika 3D" }).className).toContain("text-(--color-text-link)")
  })

  it("dark uses the secondary links for dark surfaces and the inverse title colour", () => {
    render(<LinkList title="Kursy" surface="dark" links={LINKS} />)
    expect(screen.getByText("Kursy").className).toContain("text-(--color-text-inverse)")
    const link = screen.getByRole("link", { name: "Grafika 3D" })
    expect(link.className).toContain("text-(--color-text-inverse)")
    expect(link.className).toContain("focus-visible:outline-ring-inverse")
  })

  it("passes link attributes through: aria-disabled makes a placeholder link", () => {
    render(<LinkList title="Kursy" links={[{ label: "Wkrótce", href: "/wkrotce", "aria-disabled": true }, ...LINKS]} />)
    expect(screen.getByRole("link", { name: "Wkrótce" })).not.toHaveAttribute("href")
    expect(screen.getByRole("link", { name: "Grafika 3D" })).toHaveAttribute("href", "/kurs/grafika-3d")
  })
})
