"use client"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Specimen, SpecimenGroup } from "./specimen"

// Enough text to be taller than a low screen (e.g. a phone in landscape or enlarged text).
const LONG_TEXT = Array.from(
  { length: 24 },
  (_, index) => `Punkt ${index + 1}. Zajęcia odbywają się w małych grupach, a prowadzący pracują w zawodzie i pokazują prawdziwe projekty.`,
)

// No Figma component set for these primitives: their look comes with the lightbox (stage 9) and the header
// (stage 4). Here: behaviour (focus trap, Esc, focus return, close label) and tokens.
export function OverlaySpecimens() {
  return (
    <SpecimenGroup title="Dialog · Sheet · NavigationMenu (zachowanie; wygląd w etapach 4 i 9)">
      <Specimen id="dialog/trigger" label="Dialog">
        <Dialog>
          <DialogTrigger render={<Button variant="secondary" />}>Otwórz dialog</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Praca absolwenta</DialogTitle>
              <DialogDescription>Zdjęcie 1 z 16. Esc zamyka okno, fokus wraca do przycisku.</DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </Specimen>
      <Specimen id="sheet/trigger" label="Sheet">
        <Sheet>
          <SheetTrigger render={<Button variant="secondary" />}>Otwórz panel</SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Menu</SheetTitle>
              <SheetDescription>Panel menu mobilnego (wygląd w etapie 4).</SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>
      </Specimen>
      <Specimen id="dialog/long" label="Dialog z długą treścią">
        <Dialog>
          <DialogTrigger render={<Button variant="secondary" />}>Otwórz długi dialog</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Regulamin kursu</DialogTitle>
              <DialogDescription>Długa treść: okno przewija się samo i mieści się na ekranie.</DialogDescription>
            </DialogHeader>
            {LONG_TEXT.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <DialogFooter>
              <Button>Ostatnia akcja</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Specimen>
      <Specimen id="sheet/long" label="Sheet z długą treścią">
        <Sheet>
          <SheetTrigger render={<Button variant="secondary" />}>Otwórz długi panel</SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Menu</SheetTitle>
              <SheetDescription>Długa treść: panel przewija się sam.</SheetDescription>
            </SheetHeader>
            <div className="flex flex-col gap-4 px-5">
              {LONG_TEXT.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <SheetFooter>
              <Button>Ostatnia akcja</Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </Specimen>
      <Specimen id="navigation-menu/default" label="NavigationMenu">
        <NavigationMenu aria-label="Przykład menu">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Kursy</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="flex w-64 flex-col p-2">
                  <li>
                    <NavigationMenuLink href="#overlays">Kursy roczne</NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink href="#overlays">Kursy krótkie</NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </Specimen>
    </SpecimenGroup>
  )
}
