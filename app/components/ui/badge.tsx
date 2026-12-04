import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

// Figma: Badge 6501:62129. caption/regular 12/16, radius/full, gap/1, icons 12 px. size sm = 20 px
// (padding 2 × 8), default = 24 px (4 × 8); ghost has no side padding. Colours are the variable bindings
// of each Figma variant (component/badge/*, category/*):
//   default = accent fill + on-accent text, secondary = bg fill + fg text, outline = fg stroke (inside)
//   + fg text, ghost = fg text. White follows D10 (variant A): default and secondary take white/on-accent
//   text; outline and ghost take white/fg and belong on dark surfaces only.
// Exception (reported to the owner): Figma binds the text of info/default to important/on-accent (white,
// 2.63:1 on teal); here it takes info/on-accent, which the same variant uses for its icons (5.19:1).
// Category colours are named as in code (web, 3d, dtp, marketing), not as in Figma (web-i-ux, …).

type Color = "web" | "3d" | "dtp" | "marketing" | "neutral" | "important" | "info" | "white"
type Fill = "default" | "secondary" | "outline" | "ghost"

// Literal class strings, so Tailwind finds them in the source.
const COLOR_CLASSES: Record<Color, Record<Fill, string>> = {
  web: {
    default: "bg-cat-web-accent text-cat-web-accent-foreground",
    secondary: "bg-cat-web text-cat-web-foreground",
    outline: "inset-ring inset-ring-cat-web-foreground text-cat-web-foreground",
    ghost: "text-cat-web-foreground",
  },
  "3d": {
    default: "bg-cat-3d-accent text-cat-3d-accent-foreground",
    secondary: "bg-cat-3d text-cat-3d-foreground",
    outline: "inset-ring inset-ring-cat-3d-foreground text-cat-3d-foreground",
    ghost: "text-cat-3d-foreground",
  },
  dtp: {
    default: "bg-cat-dtp-accent text-cat-dtp-accent-foreground",
    secondary: "bg-cat-dtp text-cat-dtp-foreground",
    outline: "inset-ring inset-ring-cat-dtp-foreground text-cat-dtp-foreground",
    ghost: "text-cat-dtp-foreground",
  },
  marketing: {
    default: "bg-cat-marketing-accent text-cat-marketing-accent-foreground",
    secondary: "bg-cat-marketing text-cat-marketing-foreground",
    outline: "inset-ring inset-ring-cat-marketing-foreground text-cat-marketing-foreground",
    ghost: "text-cat-marketing-foreground",
  },
  neutral: {
    default: "bg-badge-neutral-accent text-badge-neutral-accent-foreground",
    secondary: "bg-badge-neutral text-badge-neutral-foreground",
    outline: "inset-ring inset-ring-badge-neutral-border text-badge-neutral-foreground",
    ghost: "text-badge-neutral-foreground",
  },
  important: {
    default: "bg-badge-important-accent text-badge-important-accent-foreground",
    secondary: "bg-badge-important text-badge-important-foreground",
    outline: "inset-ring inset-ring-badge-important-foreground text-badge-important-foreground",
    ghost: "text-badge-important-foreground",
  },
  info: {
    default: "bg-badge-info-accent text-badge-info-accent-foreground",
    secondary: "bg-badge-info text-badge-info-foreground",
    outline: "inset-ring inset-ring-badge-info-foreground text-badge-info-foreground",
    ghost: "text-badge-info-foreground",
  },
  white: {
    default: "bg-badge-white-accent text-badge-white-accent-foreground",
    secondary: "bg-badge-white text-badge-white-accent-foreground",
    outline: "inset-ring inset-ring-badge-white-foreground text-badge-white-foreground",
    ghost: "text-badge-white-foreground",
  },
}

const COLORS = Object.keys(COLOR_CLASSES) as Color[]
const FILLS: Fill[] = ["default", "secondary", "outline", "ghost"]

const badgeVariants = cva(
  "group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full text-caption font-normal whitespace-nowrap [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        default: "px-2",
        secondary: "px-2",
        outline: "px-2",
        ghost: "px-0",
        destructive: "bg-badge-destructive px-2 text-badge-destructive-foreground",
      },
      color: Object.fromEntries(COLORS.map((color) => [color, ""])) as Record<Color, string>,
      size: {
        sm: "h-5 py-0.5",
        default: "h-6 py-1",
      },
    },
    compoundVariants: COLORS.flatMap((color) =>
      FILLS.map((variant) => ({ variant, color, className: COLOR_CLASSES[color][variant] })),
    ),
    defaultVariants: {
      variant: "default",
      color: "neutral",
      size: "default",
    },
  },
)

type BadgeProps = Omit<useRender.ComponentProps<"span">, "color"> & VariantProps<typeof badgeVariants>

function Badge({ className, variant = "default", color = "neutral", size = "default", render, ...props }: BadgeProps) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">({ className: cn(badgeVariants({ variant, color, size }), className) }, props),
    render,
    state: { slot: "badge", variant },
  })
}

/** Figma circle-fil (6999:52647): an 8 px dot in a 12 px box, in the badge's text colour. Decorative. */
function BadgeDot({ className }: { className?: string }) {
  return <span aria-hidden="true" data-slot="badge-dot" className={cn("m-0.5 size-2 shrink-0 rounded-full bg-current", className)} />
}

export { Badge, BadgeDot, badgeVariants }
