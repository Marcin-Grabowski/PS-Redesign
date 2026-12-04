import { Icon } from "@/components/icons/icon"
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons/material-symbols"
import { Button, ButtonLink } from "@/components/ui/button"
import { Specimen, SpecimenGroup } from "./specimen"

const VARIANTS = ["primary", "secondary", "ghost"] as const
const SURFACES = ["light", "dark"] as const

// Figma button 6501:61124 and Button Icon 6638:61558. Hover, focus-visible and active are real states:
// tests/visual and tests/e2e trigger them with the mouse and the keyboard.
export function ButtonSpecimens() {
  return (
    <div className="flex flex-col gap-8">
      {SURFACES.map((surface) => (
        <SpecimenGroup key={surface} title={`Button · surface=${surface}`} surface={surface}>
          {VARIANTS.map((variant) => (
            <div key={variant} className="flex flex-wrap items-start gap-6">
              <Specimen id={`button/${variant}/${surface}`} label={`${variant}`}>
                <Button variant={variant} surface={surface}>
                  Button
                </Button>
              </Specimen>
              <Specimen id={`button/${variant}/${surface}/disabled`} label={`${variant} · disabled`}>
                <Button variant={variant} surface={surface} disabled>
                  Button
                </Button>
              </Specimen>
              <Specimen id={`button/${variant}/${surface}/icons`} label={`${variant} · ikony`}>
                <Button variant={variant} surface={surface}>
                  <Icon icon={ChevronLeftIcon} data-icon="inline-start" />
                  Button
                  <Icon icon={ChevronRightIcon} data-icon="inline-end" />
                </Button>
              </Specimen>
              <Specimen id={`button-icon/${variant}/${surface}`} label={`${variant} · tylko ikona`}>
                <Button variant={variant} surface={surface} size="icon" aria-label="Dalej">
                  <Icon icon={ChevronRightIcon} />
                </Button>
              </Specimen>
              <Specimen id={`button-icon/${variant}/${surface}/disabled`} label={`${variant} · tylko ikona · disabled`}>
                <Button variant={variant} surface={surface} size="icon" aria-label="Dalej" disabled>
                  <Icon icon={ChevronRightIcon} />
                </Button>
              </Specimen>
            </div>
          ))}
        </SpecimenGroup>
      ))}
      <SpecimenGroup title="Button · przypadki brzegowe">
        <Specimen id="button-link/primary" label="ButtonLink (link w wyglądzie przycisku)">
          <ButtonLink href="/kontakt">Zapytaj o kurs</ButtonLink>
        </Specimen>
        <Specimen id="button/long-label" label="długa etykieta w wąskim kontenerze" className="w-60">
          <Button className="w-full whitespace-normal">Zapisz się na kurs Grafika 3D z certyfikatem</Button>
        </Specimen>
        <Specimen id="button/submit" label='type="submit" w formularzu'>
          <form action="#">
            <Button type="submit">Wyślij zgłoszenie</Button>
          </form>
        </Specimen>
      </SpecimenGroup>
    </div>
  )
}
