import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

function Faq() {
  return (
    <Accordion>
      <AccordionItem value="wiek">
        <AccordionTrigger>Czy jest górna granica wieku?</AccordionTrigger>
        <AccordionContent>Nie ma.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

describe("Accordion (Base UI)", () => {
  it("starts collapsed", () => {
    render(<Faq />)

    const trigger = screen.getByRole("button", {
      name: "Czy jest górna granica wieku?",
    })
    expect(trigger).toHaveAttribute("aria-expanded", "false")
    expect(screen.queryByText("Nie ma.")).not.toBeInTheDocument()
  })

  it("expands the panel when the trigger is clicked", () => {
    render(<Faq />)

    const trigger = screen.getByRole("button", {
      name: "Czy jest górna granica wieku?",
    })
    fireEvent.click(trigger)

    expect(trigger).toHaveAttribute("aria-expanded", "true")
    expect(screen.getByText("Nie ma.")).toBeVisible()
  })
})
