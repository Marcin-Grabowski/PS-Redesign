import { useId } from "react"
import type { ComponentProps, ReactNode } from "react"

import { Icon } from "@/components/icons/icon"
import { CheckIcon } from "@/components/icons/material-symbols"
import { TextLink } from "@/components/ui/text-link"
import { cn } from "@/lib/utils"

// Figma: List 6221:32560 with List / Item dot (6218:53034) and check (6218:53038). Item: body/md/regular,
// colour/text/primary, padding 4 × 0, 4 px between the 24 px marker and the text. dot = 6 px dot in the text
// colour; check = Material check in colour/icon/brand (the only marker on screens: 48 items on desktop).
// Item types soft and solid are not built: 0 uses on screens, and in Figma their tile is covered by a white
// 32 px Wrapper (reported to the owner). Dividers: colour/border/default between items (vertical). Horizontal
// (Figma 6224:32478 dot, 6224:32509 check): items 24 px high, 20 px apart (16 px for check) and 12 px between rows,
// 4 px on the right; `dividers` draws the 1 px line on top with 8 px below it (only the dot variant has one).
// The marker and direction are data attributes, so items stay server components.
//
// LinkList: Figma Link List 6250:38274, surface light | dark. A title (body/md/semibold, colour/text/primary or
// /inverse), 8 px (gap/2), then the links with no gap: 26 px rows, each a Link with the trailing chevron (light: primary
// links, dark: secondary links for dark surfaces, as in the footer). The title is a paragraph unless `titleAs` asks for a
// heading, so the page outline is chosen by the page, not by the look. It is data-driven: the columns of
// lib/contact.ts LINKS.footer have exactly this shape, `<LinkList title="Kursy" links={LINKS.footer.Kursy} />`.
type ListProps = ComponentProps<"ul"> & {
  marker?: "dot" | "check"
  direction?: "vertical" | "horizontal"
  dividers?: boolean
}

function List({ className, marker = "dot", direction = "vertical", dividers = false, ...props }: ListProps) {
  return (
    <ul
      data-slot="list"
      data-marker={marker}
      data-direction={direction}
      className={cn(
        "group/list flex text-body-md text-foreground",
        direction === "vertical" ? "flex-col" : "flex-row flex-wrap gap-x-5 gap-y-3 pr-1 data-[marker=check]:gap-x-4",
        dividers && direction === "vertical" && "divide-y divide-border",
        dividers && direction === "horizontal" && "border-t border-border pt-2",
        className,
      )}
      {...props}
    />
  )
}

function ListItem({ className, children, ...props }: ComponentProps<"li"> & { children: ReactNode }) {
  return (
    <li data-slot="list-item" className={cn("flex items-start gap-1 py-1 group-data-[direction=horizontal]/list:py-0", className)} {...props}>
      <span data-slot="list-marker" className="inline-flex size-6 shrink-0 items-center justify-center text-(--color-icon-brand)">
        <span className="size-1.5 rounded-full bg-foreground group-data-[marker=check]/list:hidden" />
        <Icon icon={CheckIcon} className="hidden group-data-[marker=check]/list:block" />
      </span>
      <span className="min-w-0 flex-1">{children}</span>
    </li>
  )
}

type LinkListLink = Pick<ComponentProps<typeof TextLink>, "target" | "rel" | "aria-label" | "aria-disabled" | "prefetch"> & {
  href: string
  label: ReactNode
}

type LinkListProps = Omit<ComponentProps<"div">, "title" | "children"> & {
  surface?: "light" | "dark"
  /** Figma `title` (show-title off = leave it out). Also names the list for screen readers. */
  title?: ReactNode
  /** Element of the title; the style stays body/md/semibold. */
  titleAs?: "p" | "h2" | "h3" | "h4" | "h5" | "h6"
  links: ReadonlyArray<LinkListLink>
}

function LinkList({ surface = "light", title, titleAs: Title = "p", links, className, ...props }: LinkListProps) {
  const titleId = useId()
  return (
    <div data-slot="link-list" data-surface={surface} className={cn("flex w-fit flex-col gap-2", className)} {...props}>
      {title ? (
        <Title
          id={titleId}
          data-slot="link-list-title"
          className={cn("text-body-md font-semibold", surface === "dark" ? "text-(--color-text-inverse)" : "text-foreground")}
        >
          {title}
        </Title>
      ) : null}
      <ul aria-labelledby={title ? titleId : undefined} className="flex flex-col">
        {links.map(({ label, ...link }, index) => (
          <li key={`${index}:${link.href}`} data-slot="link-list-item" className="flex">
            <TextLink variant={surface === "dark" ? "secondary" : "primary"} surface={surface} arrow {...link}>
              {label}
            </TextLink>
          </li>
        ))}
      </ul>
    </div>
  )
}

export { LinkList, List, ListItem }
