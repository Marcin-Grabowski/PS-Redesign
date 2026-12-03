import type { SVGProps } from "react"
import { cn } from "@/lib/utils"

/** One Material Symbols glyph; generated exports live in ./material-symbols. */
export type IconData = {
  readonly name: string
  readonly size: 20 | 24
  readonly filled: boolean
  readonly d: string
}

/** Sizes of the Figma Icon component (6621:45179) plus the 20 px glyphs. */
export type IconSize = 20 | 24 | 32 | 40 | 48 | 56

type IconProps = Omit<SVGProps<SVGSVGElement>, "children" | "width" | "height" | "viewBox"> & {
  icon: IconData
  /** Square frame in px; defaults to the glyph's native size. */
  size?: IconSize
  /** Accessible name. Without it the icon is decorative and hidden from assistive technology. */
  label?: string
}

export function Icon({ icon, size = icon.size, label, className, ...props }: IconProps) {
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true }

  return (
    <svg
      viewBox="0 -960 960 960"
      width={size}
      height={size}
      fill="currentColor"
      focusable="false"
      className={cn("shrink-0", className)}
      {...a11y}
      {...props}
    >
      <path d={icon.d} />
    </svg>
  )
}
