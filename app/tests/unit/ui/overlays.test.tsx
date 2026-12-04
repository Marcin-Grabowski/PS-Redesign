import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

describe("Dialog", () => {
  it("opens as a labelled modal, closes with Esc and returns focus to the trigger", async () => {
    const user = userEvent.setup()
    render(
      <Dialog>
        <DialogTrigger render={<Button />}>Powiększ zdjęcie</DialogTrigger>
        <DialogContent>
          <DialogTitle>Praca absolwenta</DialogTitle>
          <DialogDescription>Zdjęcie 1 z 16</DialogDescription>
        </DialogContent>
      </Dialog>,
    )
    const trigger = screen.getByRole("button", { name: "Powiększ zdjęcie" })
    await user.click(trigger)
    const dialog = await screen.findByRole("dialog", { name: "Praca absolwenta" })
    expect(dialog).toHaveAccessibleDescription("Zdjęcie 1 z 16")
    expect(screen.getByRole("button", { name: "Zamknij" })).toBeInTheDocument()
    expect(document.querySelector("svg.lucide")).toBeNull()

    await user.keyboard("{Escape}")
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
    expect(trigger).toHaveFocus()
  })
})

describe("Sheet", () => {
  it("opens from a trigger and closes with the Polish close button", async () => {
    const user = userEvent.setup()
    render(
      <Sheet>
        <SheetTrigger render={<Button variant="ghost" size="icon" aria-label="Menu" />}>≡</SheetTrigger>
        <SheetContent>
          <SheetTitle>Menu</SheetTitle>
        </SheetContent>
      </Sheet>,
    )
    await user.click(screen.getByRole("button", { name: "Menu" }))
    expect(await screen.findByRole("dialog", { name: "Menu" })).toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Zamknij" }))
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
  })
})

describe("NavigationMenu", () => {
  it("renders a navigation with a trigger using a Material chevron", () => {
    render(
      <NavigationMenu aria-label="Menu główne">
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Kursy</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="/kursy-krotkie/">Kursy krótkie</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>,
    )
    const trigger = screen.getByRole("button", { name: "Kursy" })
    expect(trigger.querySelector("svg path")).not.toBeNull()
    expect(document.querySelector("svg.lucide")).toBeNull()
  })
})
