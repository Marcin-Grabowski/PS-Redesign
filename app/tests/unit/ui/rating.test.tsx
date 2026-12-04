import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Rating } from "@/components/ui/rating"

describe("Rating (D6, Figma Rating 6236:34984)", () => {
  it("is read as text, not as stars", () => {
    render(<Rating value={5} count={109} />)
    const rating = screen.getByRole("img", { name: "Ocena 5,0 na 5, 109 opinii" })
    rating.querySelectorAll("svg").forEach((star) => expect(star).toHaveAttribute("aria-hidden", "true"))
  })

  it("uses Polish plural forms and decimal commas", () => {
    const { rerender } = render(<Rating value={4.5} count={1} />)
    expect(screen.getByRole("img")).toHaveAccessibleName("Ocena 4,5 na 5, 1 opinia")
    rerender(<Rating value={4} count={22} />)
    expect(screen.getByRole("img")).toHaveAccessibleName("Ocena 4,0 na 5, 22 opinie")
    rerender(<Rating value={5} count={12} />)
    expect(screen.getByRole("img")).toHaveAccessibleName("Ocena 5,0 na 5, 12 opinii")
    rerender(<Rating value={5} />)
    expect(screen.getByRole("img")).toHaveAccessibleName("Ocena 5,0 na 5")
  })

  it("draws full, half and empty Material stars in the rating colours", () => {
    const { container } = render(<Rating value={4.5} />)
    const stars = container.querySelectorAll("svg")
    expect(stars).toHaveLength(5)
    expect(stars[4].getAttribute("class")).toContain("text-(--component-rating-fill)")
    const { container: four } = render(<Rating value={4} />)
    expect(four.querySelectorAll("svg")[4].getAttribute("class")).toContain("text-(--component-rating-empty)")
  })

  it("shows a visible label of at least 12 px when asked (D6)", () => {
    render(<Rating value={5} count={109} showLabel />)
    const label = screen.getByText("5,0 (109 opinii)")
    expect(label.className).toContain("text-caption")
    expect(label).toHaveAttribute("aria-hidden", "true")
  })

  // The empty star (component/rating/empty) is 1.48:1 against white (contrast.test.ts, a documented exception), so on its
  // own it does not tell sighted users that a rating is "4 of 5". A partial rating therefore shows its score as text.
  it("shows the score as visible text by default when a star is empty", () => {
    const { rerender } = render(<Rating value={4} count={22} />)
    expect(screen.getByText("4,0 (22 opinie)")).toBeInTheDocument()
    rerender(<Rating value={4.5} />)
    expect(screen.getByText("4,5")).toBeInTheDocument()
  })

  it("shows only the stars for a full rating: there is no empty star to explain", () => {
    const { container } = render(<Rating value={5} count={109} />)
    expect(container.querySelector('[class*="text-caption"]')).toBeNull()
  })

  // Owner decision of 2026-12-04: the public API must not allow an inaccessible rating (empty star 1.48:1) without a legible
  // substitute, so the score of a rating below 5 is not optional.
  it("never hides the score of a partial rating, whatever showLabel says", () => {
    const { rerender } = render(<Rating value={4} showLabel={false} />)
    expect(screen.getByText("4,0")).toBeInTheDocument()
    rerender(<Rating value={4.5} count={22} showLabel={false} />)
    expect(screen.getByText("4,5 (22 opinie)")).toBeInTheDocument()
  })

  it("lets the caller show the score of a full rating", () => {
    const { container, rerender } = render(<Rating value={5} />)
    expect(container.querySelector('[class*="text-caption"]')).toBeNull()
    rerender(<Rating value={5} showLabel />)
    expect(screen.getByText("5,0")).toBeInTheDocument()
  })

  it("marks the group of stars, so the Figma comparison can crop the stars without the score", () => {
    const { container } = render(<Rating value={4} />)
    const stars = container.querySelector('[data-slot="rating-stars"]')
    expect(stars?.querySelectorAll("svg")).toHaveLength(5)
  })
})

