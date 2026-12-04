import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { SchoolIcon } from "@/components/icons/material-symbols"
import { Card, CardDescription, CardHeader, CardIcon, CardTitle } from "@/components/ui/card"

describe("Card", () => {
  it("uses the Figma Card surface: grey by default, white and on-gradient on request", () => {
    const { rerender, container } = render(<Card>x</Card>)
    const card = () => container.querySelector('[data-slot="card"]')!
    expect(card().className).toContain("bg-card")
    expect(card().className).toContain("rounded-2xl")

    rerender(<Card surface="white">x</Card>)
    expect(card().className).toContain("bg-background")

    rerender(<Card surface="on-gradient">x</Card>)
    expect(card().className).toContain("bg-(--color-bg-on-gradient)")
    expect(card().className).toContain("text-(--color-text-inverse)")
  })

  it("renders the title as a heading of the level the page outline needs", () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle render={<h3 />}>Grafika 3D</CardTitle>
          <CardDescription>Rok nauki w Blenderze.</CardDescription>
        </CardHeader>
      </Card>,
    )
    expect(screen.getByRole("heading", { level: 3, name: "Grafika 3D" }).className).toContain("text-subtitle")
  })

  it("shows a decorative 32 px icon on a 48 px brand tile", () => {
    const { container } = render(<CardIcon icon={SchoolIcon} />)
    const tile = container.querySelector('[data-slot="card-icon"]')!
    expect(tile.className).toContain("size-12")
    expect(tile.className).toContain("bg-(--color-icon-bg-brand)")
    expect(tile.querySelector("svg")).toHaveAttribute("width", "32")
    expect(tile.querySelector("svg")).toHaveAttribute("aria-hidden", "true")
  })
})
