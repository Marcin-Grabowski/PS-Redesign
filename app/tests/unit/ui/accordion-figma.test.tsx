import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

function Faq({ surface }: { surface?: "light" | "dark" }) {
  return (
    <Accordion surface={surface}>
      <AccordionItem value="wiek">
        <AccordionTrigger>Czy jest górna granica wieku?</AccordionTrigger>
        <AccordionContent>Nie ma.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="online">
        <AccordionTrigger>Czy mogę uczyć się online?</AccordionTrigger>
        <AccordionContent>Tak, w tej samej cenie.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

describe("Accordion (Figma Accordion / Item 6516:68391)", () => {
  it("opens with Enter and Space; Tab moves to the next header (Base UI follows the APG update: no arrow keys)", async () => {
    const user = userEvent.setup()
    render(<Faq />)
    const first = screen.getByRole("button", { name: "Czy jest górna granica wieku?" })
    const second = screen.getByRole("button", { name: "Czy mogę uczyć się online?" })

    first.focus()
    await user.keyboard("{Enter}")
    expect(first).toHaveAttribute("aria-expanded", "true")
    expect(screen.getByText("Nie ma.")).toBeVisible()

    await user.tab()
    expect(second).toHaveFocus()
    await user.keyboard(" ")
    expect(second).toHaveAttribute("aria-expanded", "true")
  })

  it("draws each item as a card: bg/card on light, bg/on-gradient on dark", () => {
    const { rerender, container } = render(<Faq />)
    const item = () => container.querySelector('[data-slot="accordion-item"]')!
    expect(item().className).toContain("rounded-2xl")
    expect(container.querySelector('[data-slot="accordion"]')).toHaveAttribute("data-surface", "light")
    rerender(<Faq surface="dark" />)
    expect(container.querySelector('[data-slot="accordion"]')).toHaveAttribute("data-surface", "dark")
    expect(item().className).toContain("group-data-[surface=dark]/accordion:bg-(--color-bg-on-gradient)")
  })

  it("uses a Material chevron, not lucide", () => {
    const { container } = render(<Faq />)
    expect(container.querySelector("svg.lucide")).toBeNull()
    expect(container.querySelector('[data-slot="accordion-trigger"] svg path')).not.toBeNull()
  })
})
