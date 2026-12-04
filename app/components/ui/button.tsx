import type { ComponentProps } from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { DisableableLink } from "@/components/ui/disableable-link"
import { cn } from "@/lib/utils"

// Figma: button 6501:61124 (label + optional icons) and Button Icon 6638:61558 (icon only).
// Strokes are inside the box in Figma, so the secondary outline is an inset ring, not a border (keeps 48 px).
// 48 px (padding spacing/3 × spacing/5, icon-only spacing/3), radius/full, body/md/regular, gap/2 between
// icon and label, icons 24 px. No shadow (D5). Focus: 2 px ring with a 2 px gap, color/ring on light
// surfaces and color/ring-inverse on dark ones. Disabled: 40% opacity. Colours: component/button/* by state.
// Only for actions. Navigation that looks like a button uses ButtonLink, so it stays a link.
const buttonVariants = cva(
  "group/button inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full text-body-md font-normal whitespace-nowrap transition-colors outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:size-6 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "",
        secondary: "",
        ghost: "",
      },
      surface: {
        light: "focus-visible:outline-ring",
        dark: "focus-visible:outline-ring-inverse",
      },
      size: {
        default: "px-5 py-3",
        icon: "size-12 p-3",
      },
    },
    compoundVariants: [
      {
        variant: "primary",
        surface: "light",
        className:
          "bg-(--component-button-primary-bg-default) text-(--component-button-primary-text-default) hover:bg-(--component-button-primary-bg-hover) active:bg-(--component-button-primary-bg-active)",
      },
      {
        variant: "primary",
        surface: "dark",
        className:
          "bg-(--component-button-primary-inverse-bg-default) text-(--component-button-primary-inverse-text-default) hover:bg-(--component-button-primary-inverse-bg-hover) active:bg-(--component-button-primary-inverse-bg-active)",
      },
      {
        variant: "secondary",
        surface: "light",
        className:
          "inset-ring inset-ring-(--component-button-secondary-content-default) text-(--component-button-secondary-content-default) hover:bg-(--component-button-secondary-bg-hover) hover:inset-ring-(--component-button-secondary-bg-hover) hover:text-(--component-button-secondary-text-hover) active:bg-(--component-button-secondary-bg-active) active:inset-ring-(--component-button-secondary-bg-active) active:text-(--component-button-secondary-text-hover)",
      },
      {
        variant: "secondary",
        surface: "dark",
        className:
          "inset-ring inset-ring-(--component-button-secondary-inverse-content-default) text-(--component-button-secondary-inverse-content-default) hover:bg-(--component-button-secondary-inverse-bg-hover) hover:inset-ring-(--component-button-secondary-inverse-bg-hover) hover:text-(--component-button-secondary-inverse-text-hover) active:bg-(--component-button-secondary-inverse-bg-active) active:inset-ring-(--component-button-secondary-inverse-bg-active) active:text-(--component-button-secondary-inverse-text-hover)",
      },
      {
        variant: "ghost",
        surface: "light",
        className:
          "text-(--component-button-ghost-text-default) hover:bg-(--component-button-ghost-bg-hover) active:bg-(--component-button-ghost-bg-active) active:text-(--component-button-ghost-text-active)",
      },
      {
        variant: "ghost",
        surface: "dark",
        className:
          "text-(--component-button-ghost-inverse-text-default) hover:bg-(--component-button-ghost-inverse-bg-hover) active:bg-(--component-button-ghost-inverse-bg-active)",
      },
    ],
    defaultVariants: {
      variant: "primary",
      surface: "light",
      size: "default",
    },
  },
)

type ButtonVariantProps = VariantProps<typeof buttonVariants>

function Button({
  className,
  variant,
  surface,
  size,
  ...props
}: ButtonPrimitive.Props & ButtonVariantProps) {
  return (
    <ButtonPrimitive data-slot="button" className={cn(buttonVariants({ variant, surface, size }), className)} {...props} />
  )
}

/**
 * A link with the look of a button (Figma button), e.g. a CTA that leads to another page or section.
 * `aria-disabled` makes it a placeholder link without href (see DisableableLink), at 40% opacity like Figma.
 */
function ButtonLink({ className, variant, surface, size, ...props }: ComponentProps<typeof DisableableLink> & ButtonVariantProps) {
  return <DisableableLink data-slot="button" className={cn(buttonVariants({ variant, surface, size }), className)} {...props} />
}

export { Button, ButtonLink, buttonVariants }
