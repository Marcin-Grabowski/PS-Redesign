import type { ComponentProps } from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { Icon, type IconData } from "@/components/icons/icon"
import { cn } from "@/lib/utils"

// Figma: Card 6501:59233, property Background = Grey | White | On gradient (here `surface`).
// radius/2xl 16, padding spacing/6 24, gap/5 20 between the icon tile and the text block, gap/3 12 between
// title (subtitle/semibold 20/28) and description (body/md/regular). Text colour/text/primary, on the
// gradient colour/text/inverse. Domain cards (course, teacher, review, gallery) compose these parts in
// components/cards/ (stages 6–9).
const cardVariants = cva("group/card flex flex-col gap-5 rounded-2xl p-6", {
  variants: {
    surface: {
      grey: "bg-card text-foreground",
      white: "bg-background text-foreground",
      "on-gradient": "bg-(--color-bg-on-gradient) text-(--color-text-inverse)",
    },
  },
  defaultVariants: { surface: "grey" },
})

function Card({ className, surface, ...props }: ComponentProps<"div"> & VariantProps<typeof cardVariants>) {
  return <div data-slot="card" className={cn(cardVariants({ surface }), className)} {...props} />
}

/** Figma Wrapper type=soft, color=brand, size=md: 48 px tile, radius/xl 12, padding 8, icon 32 px. */
function CardIcon({ icon, className }: { icon: IconData; className?: string }) {
  return (
    <span
      data-slot="card-icon"
      className={cn(
        "inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-(--color-icon-bg-brand) p-2 text-(--color-icon-brand)",
        className,
      )}
    >
      <Icon icon={icon} size={32} />
    </span>
  )
}

/** Figma text-block: title and description, 12 px apart. */
function CardHeader({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="card-header" className={cn("flex flex-col gap-3", className)} {...props} />
}

/** subtitle/semibold; a word longer than the card breaks instead of spilling out. A div by default; pass `render={<h3 />}` (or another level) to fit the page outline (D8). */
function CardTitle({ className, render, ...props }: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">({ "data-slot": "card-title", className: cn("text-subtitle font-semibold wrap-anywhere", className) } as ComponentProps<"div">, props),
    render,
  })
}

function CardDescription({ className, ...props }: ComponentProps<"p">) {
  return <p data-slot="card-description" className={cn("text-body-md wrap-anywhere", className)} {...props} />
}

function CardContent({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="card-content" className={cn("flex flex-col gap-5", className)} {...props} />
}

function CardFooter({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="card-footer" className={cn("mt-auto flex items-center gap-4", className)} {...props} />
}

export { Card, CardContent, CardDescription, CardFooter, CardHeader, CardIcon, CardTitle, cardVariants }
