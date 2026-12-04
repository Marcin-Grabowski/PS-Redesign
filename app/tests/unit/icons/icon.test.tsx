import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Icon } from "@/components/icons/icon"
import { StarIcon, StarSize20Icon } from "@/components/icons/material-symbols"

describe("Icon", () => {
  it("is decorative by default and uses the glyph's native size", () => {
    const { container } = render(<Icon icon={StarIcon} />)
    const svg = container.querySelector("svg")!

    expect(svg).toHaveAttribute("aria-hidden", "true")
    expect(svg).not.toHaveAttribute("role")
    expect(svg).toHaveAttribute("width", "24")
    expect(svg).toHaveAttribute("height", "24")
    expect(svg).toHaveAttribute("fill", "currentColor")
    expect(svg.querySelector("path")).toHaveAttribute("d", StarIcon.d)
  })

  it("renders a 20 px glyph at 20 px unless a size is given", () => {
    const { container } = render(<Icon icon={StarSize20Icon} />)
    expect(container.querySelector("svg")).toHaveAttribute("width", "20")
  })

  it("scales to the Figma Icon sizes", () => {
    const { container } = render(<Icon icon={StarIcon} size={40} />)
    expect(container.querySelector("svg")).toHaveAttribute("width", "40")
  })

  it("becomes an image with an accessible name when labelled", () => {
    render(<Icon icon={StarIcon} label="Ocena" />)
    const img = screen.getByRole("img", { name: "Ocena" })

    expect(img).not.toHaveAttribute("aria-hidden")
  })

  it("passes class names and data attributes through", () => {
    const { container } = render(<Icon icon={StarIcon} className="text-primary" data-icon="inline-start" />)
    const svg = container.querySelector("svg")!

    expect(svg).toHaveClass("text-primary")
    expect(svg).toHaveAttribute("data-icon", "inline-start")
  })

  it("treats an aria-label prop as the accessible name instead of hiding the icon (B16)", () => {
    render(<Icon icon={StarIcon} aria-label="Ulubione" />)
    const svg = screen.getByRole("img", { name: "Ulubione" })
    expect(svg).not.toHaveAttribute("aria-hidden")
  })

  it("keeps a decorative icon hidden even if a caller passes aria-hidden={false} (B16)", () => {
    const { container } = render(<Icon icon={StarIcon} aria-hidden={false} />)
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true")
  })
})
