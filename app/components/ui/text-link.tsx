import type { ComponentProps } from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { Icon, type IconData } from "@/components/icons/icon"
import { ArrowRightAltIcon, ChevronRightIcon } from "@/components/icons/material-symbols"
import { DisableableLink } from "@/components/ui/disableable-link"
import { cn } from "@/lib/utils"

// Figma: Link 4310:11110. body/md/regular, 2 px line under the label on hover, active and disabled, icons 24 px 8 px
// from the label, focus: 2 px ring around (radius 4). Variants: primary = colour/text/link (action in text),
// secondary = component/link/secondary/* (footer and lists; colour/text/inverse on dark surfaces), tertiary =
// colour/text/primary. The optional arrow is chevron_right and becomes arrow_right_alt on hover, as in
// Figma. Figma states open/closed belong to the header menu (stage 4). Disabled = `aria-disabled`: the link then has no
// href (see DisableableLink), so it cannot be followed with the keyboard either.
const textLinkVariants = cva(
  "group/text-link inline-flex items-center gap-2 rounded-sm text-body-md outline-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-solid aria-disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary:
          "text-(--color-text-link) hover:text-(--color-text-link-hover) active:text-(--color-text-link-active) focus-visible:outline-ring aria-disabled:text-(--color-text-disabled)",
        secondary: "",
        tertiary:
          "text-foreground hover:text-(--color-text-link-hover) active:text-(--color-text-link-hover) focus-visible:outline-ring aria-disabled:text-(--color-text-disabled)",
      },
      surface: {
        light: "",
        dark: "",
      },
    },
    compoundVariants: [
      {
        variant: "secondary",
        surface: "light",
        className:
          "text-(--component-link-secondary-default) hover:text-(--component-link-secondary-hover) active:text-(--component-link-secondary-active) focus-visible:outline-(--component-link-secondary-focus) aria-disabled:text-(--component-link-secondary-disabled)",
      },
      {
        variant: "secondary",
        surface: "dark",
        className: "text-(--color-text-inverse) focus-visible:outline-ring-inverse aria-disabled:text-(--component-link-secondary-inverse-disabled)",
      },
    ],
    defaultVariants: { variant: "primary", surface: "light" },
  },
)

type TextLinkProps = ComponentProps<typeof DisableableLink> &
  VariantProps<typeof textLinkVariants> & {
    /** Leading icon (Figma show-left-icon). */
    icon?: IconData
    /** Trailing arrow for links that lead further, e.g. "Zobacz więcej" (Figma show-right-icon). */
    arrow?: boolean
  }

function TextLink({ className, variant, surface, icon, arrow = false, children, ...props }: TextLinkProps) {
  return (
    <DisableableLink data-slot="text-link" className={cn(textLinkVariants({ variant, surface }), className)} {...props}>
      {icon ? <Icon icon={icon} /> : null}
      <span className="border-b-2 border-transparent group-hover/text-link:border-current group-active/text-link:border-current group-aria-disabled/text-link:border-current">
        {children}
      </span>
      {arrow ? (
        <>
          <Icon icon={ChevronRightIcon} className="group-hover/text-link:hidden group-active/text-link:hidden" />
          <Icon icon={ArrowRightAltIcon} className="hidden group-hover/text-link:block group-active/text-link:block" />
        </>
      ) : null}
    </DisableableLink>
  )
}

export { TextLink, textLinkVariants }
