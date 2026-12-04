import { SchoolIcon } from "@/components/icons/material-symbols"
import { ButtonLink } from "@/components/ui/button"
import { Card, CardDescription, CardFooter, CardHeader, CardIcon, CardTitle } from "@/components/ui/card"
import { Specimen, SpecimenGroup } from "./specimen"

// Figma Card 6501:59233 (Background = Grey | On gradient | White), 419 px wide as in the set.
// Figma shows the `globe` glyph, which is not in the project icon set; the specimens use `school`.
const DESCRIPTION =
  "Sekcja Card jest uporządkowana według Twojego układu: każda karta to osobny komponent, a w środku ma wspólne body. Zrzut sekcji potwierdza. Sekcja Card jest uporządkowana według Twojego układu: każda karta to osobny komponent, a w środku ma wspólne body. Zrzut sekcji potwierdza."

function FigmaCard({ surface }: { surface: "grey" | "white" | "on-gradient" }) {
  return (
    <Card surface={surface} className="w-full">
      <CardIcon icon={SchoolIcon} />
      <CardHeader>
        <CardTitle render={<h4 />}>{"<title>"}</CardTitle>
        {/* Figma clips the description at 4 lines in this component; the clamp exists only in the specimen. */}
        <CardDescription className="line-clamp-4">{DESCRIPTION}</CardDescription>
      </CardHeader>
    </Card>
  )
}

export function CardSpecimens() {
  return (
    <div className="flex flex-col gap-8">
      <SpecimenGroup title="Card · surface=grey i white">
        <Specimen id="card/grey" label="grey (domyślna)" className="w-[419px] max-w-full">
          <FigmaCard surface="grey" />
        </Specimen>
        <Specimen id="card/white" label="white" className="w-[419px] max-w-full">
          <FigmaCard surface="white" />
        </Specimen>
      </SpecimenGroup>
      <SpecimenGroup title="Card · surface=on-gradient" surface="dark">
        <Specimen id="card/on-gradient" label="on-gradient" className="w-[419px] max-w-full">
          <FigmaCard surface="on-gradient" />
        </Specimen>
      </SpecimenGroup>
      <SpecimenGroup title="Card · przypadki brzegowe">
        <Specimen id="card/minimal" label="bez ikony i opisu" className="w-[280px] max-w-full">
          <Card className="w-full">
            <CardHeader>
              <CardTitle render={<h4 />}>Kurs roczny Grafika 3D i animacja komputerowa</CardTitle>
            </CardHeader>
          </Card>
        </Specimen>
        <Specimen id="card/footer" label="ze stopką i akcją" className="w-[320px] max-w-full">
          <Card className="w-full">
            <CardHeader>
              <CardTitle render={<h4 />}>Konstantynopolitańczykowianeczka</CardTitle>
              <CardDescription>Najdłuższe polskie słowo zawija się w wąskiej karcie.</CardDescription>
            </CardHeader>
            <CardFooter>
              <ButtonLink href="/kontakt" variant="secondary">
                Zapytaj o kurs
              </ButtonLink>
            </CardFooter>
          </Card>
        </Specimen>
      </SpecimenGroup>
    </div>
  )
}
