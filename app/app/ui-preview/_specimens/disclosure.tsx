"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Specimen, SpecimenGroup } from "./specimen"

// Figma Accordion / Item 6516:68391 (988 px wide in the set) and Tabs 5299:117852 (type=desktop).
function FigmaItem({ value }: { value: string }) {
  return (
    <AccordionItem value={value}>
      <AccordionTrigger>
        <span className="flex flex-col gap-2">
          <span>{"<title> • <termin/hours>"}</span>
          <span className="font-normal">{"<subtitle>"}</span>
        </span>
      </AccordionTrigger>
      <AccordionContent>{"<odpowiedź>"}</AccordionContent>
    </AccordionItem>
  )
}

const TABS = ["Wszystkie", "Najbliższe", "DTP i druk", "Grafika i marketing", "Grafika 3D", "Web design"]

export function DisclosureSpecimens() {
  return (
    <div className="flex flex-col gap-8">
      <SpecimenGroup title="Accordion · surface=light · zamknięty i otwarty">
        <Specimen id="accordion/light/closed" label="closed" className="w-[988px] max-w-full">
          <Accordion>
            <FigmaItem value="a" />
          </Accordion>
        </Specimen>
        <Specimen id="accordion/light/open" label="open" className="w-[988px] max-w-full">
          <Accordion defaultValue={["a"]}>
            <FigmaItem value="a" />
          </Accordion>
        </Specimen>
      </SpecimenGroup>
      <SpecimenGroup title="Accordion · surface=dark" surface="dark">
        <Specimen id="accordion/dark/closed" label="closed" className="w-[988px] max-w-full">
          <Accordion surface="dark">
            <FigmaItem value="a" />
          </Accordion>
        </Specimen>
        <Specimen id="accordion/dark/open" label="open" className="w-[988px] max-w-full">
          <Accordion surface="dark" defaultValue={["a"]}>
            <FigmaItem value="a" />
          </Accordion>
        </Specimen>
      </SpecimenGroup>
      <SpecimenGroup title="Accordion · FAQ (klawiatura: Tab, Enter, Spacja, strzałki)">
        <Specimen id="accordion/faq" label="trzy pytania" className="w-[640px] max-w-full">
          <Accordion>
            <AccordionItem value="wiek">
              <AccordionTrigger>Czy jest górna granica wieku?</AccordionTrigger>
              <AccordionContent>Nie ma. Uczą się u nas osoby w każdym wieku.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="online">
              <AccordionTrigger>Czy mogę uczyć się online?</AccordionTrigger>
              <AccordionContent>Tak, w tej samej cenie co w Krakowie.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="dlugie">
              <AccordionTrigger>
                Czy po kursie rocznym Grafika 3D i animacja komputerowa dostanę dyplom w języku polskim i angielskim?
              </AccordionTrigger>
              <AccordionContent>Tak.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </Specimen>
      </SpecimenGroup>
      <SpecimenGroup title="Tabs · type=desktop (wybrana = primary, pozostałe = secondary)">
        <Specimen id="tabs/desktop" label="active=1">
          <Tabs defaultValue={TABS[0]}>
            <TabsList aria-label="Kategoria kursu">
              {TABS.map((tab) => (
                <TabsTrigger key={tab} value={tab}>
                  {tab}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </Specimen>
        <Specimen id="tabs/with-panels" label="z panelami (strzałki zmieniają zakładkę)" className="w-full max-w-[807px] max-w-full">
          <Tabs defaultValue="Grafika 3D">
            <TabsList aria-label="Kategoria kursu (z panelami)">
              {TABS.slice(2).map((tab) => (
                <TabsTrigger key={tab} value={tab}>
                  {tab}
                </TabsTrigger>
              ))}
            </TabsList>
            {TABS.slice(2).map((tab) => (
              <TabsContent key={tab} value={tab}>
                Kursy: {tab}
              </TabsContent>
            ))}
          </Tabs>
        </Specimen>
      </SpecimenGroup>
    </div>
  )
}
