import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Button } from "@/components/ui/button"

describe("test setup", () => {
  it("renders a component imported through the @/ alias", () => {
    render(<Button>Zapytaj o kurs</Button>)

    expect(
      screen.getByRole("button", { name: "Zapytaj o kurs" })
    ).toBeInTheDocument()
  })
})
