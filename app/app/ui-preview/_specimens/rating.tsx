import { Rating } from "@/components/ui/rating"
import { Specimen, SpecimenGroup } from "./specimen"

// Figma Rating 6236:34984: value 5 · 4.5 · 4 × size sm · md. Figma draws the stars only; a rating below 5 also shows its score
// (the empty star is 1.48:1), so the comparison with Figma crops the group of stars (tests/visual/manifest.json).
export function RatingSpecimens() {
  return (
    <div className="flex flex-col gap-8">
      <SpecimenGroup title="Rating · value × size">
        {(["sm", "md"] as const).flatMap((size) =>
          ([5, 4.5, 4] as const).map((value) => (
            <Specimen key={`${size}-${value}`} id={`rating/${value}/${size}`} label={`${value} · ${size}`}>
              <Rating value={value} size={size} />
            </Specimen>
          )),
        )}
      </SpecimenGroup>
      <SpecimenGroup title="Rating · z podpisem (D6: 5,0 · 109 opinii)">
        <Specimen id="rating/label" label="showLabel">
          <Rating value={5} count={109} showLabel />
        </Specimen>
        <Specimen id="rating/partial-default" label="4 gwiazdki: wynik jako tekst zawsze">
          <Rating value={4} count={22} />
        </Specimen>
      </SpecimenGroup>
    </div>
  )
}
