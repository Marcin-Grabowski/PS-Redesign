import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

function Filter() {
  return (
    <Tabs defaultValue="all">
      <TabsList aria-label="Kategoria kursu">
        <TabsTrigger value="all">Wszystkie</TabsTrigger>
        <TabsTrigger value="3d">Grafika 3D</TabsTrigger>
        <TabsTrigger value="web">Web i UX</TabsTrigger>
      </TabsList>
      <TabsContent value="all">Wszystkie kursy</TabsContent>
      <TabsContent value="3d">Kursy 3D</TabsContent>
      <TabsContent value="web">Kursy web</TabsContent>
    </Tabs>
  )
}

describe("Tabs (Figma Tabs 5299:117852)", () => {
  it("exposes a tablist with the selected tab and its panel", () => {
    render(<Filter />)
    expect(screen.getByRole("tablist", { name: "Kategoria kursu" })).toBeInTheDocument()
    expect(screen.getByRole("tab", { name: "Wszystkie" })).toHaveAttribute("aria-selected", "true")
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Wszystkie kursy")
  })

  it("moves with the arrow keys and selects the focused tab", async () => {
    const user = userEvent.setup()
    render(<Filter />)
    screen.getByRole("tab", { name: "Wszystkie" }).focus()
    await user.keyboard("{ArrowRight}")
    const second = screen.getByRole("tab", { name: "Grafika 3D" })
    expect(second).toHaveFocus()
    expect(second).toHaveAttribute("aria-selected", "true")
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Kursy 3D")
  })

  it("looks like the Figma button group: selected = Button primary, others = Button secondary", () => {
    render(<Filter />)
    const tab = screen.getByRole("tab", { name: "Grafika 3D" })
    expect(tab.className).toContain("inset-ring-(--component-button-secondary-content-default)")
    expect(tab.className).toContain("data-active:bg-(--component-button-primary-bg-default)")
    expect(tab.className).toContain("rounded-full")
  })
})
