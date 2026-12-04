import { Icon } from "@/components/icons/icon"
import { StarBorderSize20Icon, StarHalfSize20Icon, StarSize20Icon } from "@/components/icons/material-symbols"
import { cn } from "@/lib/utils"

// Figma: Rating 6236:34984 (decision D6). Material 20/star, 20/star_half, 20/star_border, 2 px apart;
// filled and half stars component/rating/fill (amber/600), empty component/rating/empty. size sm = 16 px
// (review cards), md = 20 px (carousel header). The whole rating is one image with a text name
// ("Ocena 5,0 na 5, 109 opinii"), so screen readers read the score, not five stars; the visible label (caption,
// at least 12 px per D6) is hidden from them to avoid reading it twice. The empty star is 1.48:1 against white
// (the Figma token, contrast.test.ts), so a rating below 5 always shows its score as text (owner decision of
// 2026-12-04: the public API must not allow an inaccessible rating without a legible substitute); `showLabel` only
// adds the score to a full rating.
type RatingValue = 5 | 4.5 | 4

const decimal = new Intl.NumberFormat("pl-PL", { minimumFractionDigits: 1, maximumFractionDigits: 1 })
const plural = new Intl.PluralRules("pl-PL")
const REVIEWS: Record<string, string> = { one: "opinia", few: "opinie", many: "opinii", other: "opinii" }

function reviews(count: number) {
  return `${count} ${REVIEWS[plural.select(count)]}`
}

function Rating({
  value,
  count,
  size = "md",
  showLabel = false,
  className,
}: {
  value: RatingValue
  count?: number
  size?: "sm" | "md"
  /** Also show the score and review count for a full rating; a rating below 5 always shows them. */
  showLabel?: boolean
  className?: string
}) {
  const score = decimal.format(value)
  const label = showLabel || value < 5
  const name = `Ocena ${score} na 5${count === undefined ? "" : `, ${reviews(count)}`}`
  const stars = [1, 2, 3, 4, 5].map((position) =>
    value >= position ? "full" : value >= position - 0.5 ? "half" : "empty",
  )

  return (
    <span role="img" aria-label={name} data-slot="rating" className={cn("inline-flex items-center gap-2", className)}>
      <span data-slot="rating-stars" className="inline-flex gap-0.5">
        {stars.map((kind, index) => (
          <Icon
            key={index}
            icon={kind === "full" ? StarSize20Icon : kind === "half" ? StarHalfSize20Icon : StarBorderSize20Icon}
            className={cn(
              size === "sm" ? "size-4" : "size-5",
              kind === "empty" ? "text-(--component-rating-empty)" : "text-(--component-rating-fill)",
            )}
          />
        ))}
      </span>
      {label ? (
        <span aria-hidden="true" className="text-caption">
          {count === undefined ? score : `${score} (${reviews(count)})`}
        </span>
      ) : null}
    </span>
  )
}

export { Rating }
export type { RatingValue }
