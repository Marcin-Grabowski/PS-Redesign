import { Badge, BadgeDot } from "@/components/ui/badge"
import { Specimen, SpecimenGroup } from "./specimen"

// Figma Badge 6501:62129. Rows follow the Figma set: one row per colour, columns default → ghost.
// On a phone the five columns of the Figma grid wrap instead of scrolling the group sideways.
// Specimens show both dots (Figma defaults show-left-icon and show right icon), so they match the set 1:1.
const Dot = BadgeDot
function Label({ children }: { children: string }) {
  return (
    <>
      <Dot />
      {children}
      <Dot />
    </>
  )
}
const COLORS = ["dtp", "3d", "web", "marketing", "important", "info", "neutral"] as const
const VARIANTS = ["default", "secondary", "outline", "ghost"] as const
const SIZES = ["sm", "default"] as const

export function BadgeSpecimens() {
  return (
    <div className="flex flex-col gap-8">
      {SIZES.map((size) => (
        <SpecimenGroup key={size} title={`Badge · size=${size}`} className="grid grid-cols-[repeat(5,max-content)] gap-x-8 max-md:flex max-md:flex-wrap">
          {COLORS.map((color) => (
            <div key={color} className="contents">
              {VARIANTS.map((variant) => (
                <Specimen key={variant} id={`badge/${variant}/${color}/${size}`} label={`${variant} · ${color}`}>
                  <Badge variant={variant} color={color} size={size}>
                    <Label>Default</Label>
                  </Badge>
                </Specimen>
              ))}
              {color === "neutral" ? (
                <Specimen id={`badge/destructive/${size}`} label="destructive">
                  <Badge variant="destructive" size={size}>
                    <Label>Default</Label>
                  </Badge>
                </Specimen>
              ) : (
                <span />
              )}
            </div>
          ))}
        </SpecimenGroup>
      ))}
      <SpecimenGroup title="Badge · color=white (D10: default i secondary na jasnym tle)">
        {SIZES.flatMap((size) =>
          (["default", "secondary"] as const).map((variant) => (
            <Specimen key={`${variant}-${size}`} id={`badge/${variant}/white/${size}`} label={`${variant} · white · ${size}`}>
              <Badge variant={variant} color="white" size={size}>
                <Label>Default</Label>
              </Badge>
            </Specimen>
          )),
        )}
      </SpecimenGroup>
      <SpecimenGroup title="Badge · color=white (D10: outline i ghost tylko na ciemnym tle)" surface="dark">
        {SIZES.flatMap((size) =>
          (["outline", "ghost"] as const).map((variant) => (
            <Specimen key={`${variant}-${size}`} id={`badge/${variant}/white/${size}`} label={`${variant} · white · ${size}`}>
              <Badge variant={variant} color="white" size={size}>
                <Label>Default</Label>
              </Badge>
            </Specimen>
          )),
        )}
      </SpecimenGroup>
      <SpecimenGroup title="Badge · bez kropek (jak na większości ekranów) i z jedną kropką">
        <Specimen id="badge/eyebrow" label="ghost · important · sm (nadtytuł)">
          <Badge variant="ghost" color="important" size="sm">
            Kursy roczne
          </Badge>
        </Specimen>
        <Specimen id="badge/dot-left" label="default · important · lewa kropka">
          <Badge variant="default" color="important">
            <Dot />
            Nabór trwa
          </Badge>
        </Specimen>
      </SpecimenGroup>
      <SpecimenGroup title="Badge · przypadki brzegowe">
        <Specimen id="badge/long" label="długa etykieta (bez zawijania)">
          <Badge variant="secondary" color="important">
            Dofinansowanie do 100% z Krajowego Funduszu Szkoleniowego
          </Badge>
        </Specimen>
        <Specimen id="badge/link" label="render jako link">
          <Badge variant="secondary" color="web" render={<a href="#badge" />}>
            Web i UX
          </Badge>
        </Specimen>
      </SpecimenGroup>
    </div>
  )
}
