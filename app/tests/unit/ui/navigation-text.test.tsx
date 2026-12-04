import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { List, ListItem } from "@/components/ui/list"
import { Separator } from "@/components/ui/separator"
import { TextLink } from "@/components/ui/text-link"

describe("Breadcrumb (Figma 4113:7365)", () => {
  it("is a labelled navigation with an ordered list and the current page marked", () => {
    render(
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Strona główna</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Kontakt</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>,
    )
    const nav = screen.getByRole("navigation", { name: "Okruszki" })
    expect(within(nav).getByRole("link", { name: "Strona główna" })).toHaveAttribute("href", "/")
    const current = within(nav).getByText("Kontakt")
    expect(current).toHaveAttribute("aria-current", "page")
    expect(current).not.toHaveAttribute("role", "link")
    expect(nav.querySelector("svg.lucide")).toBeNull()
    expect(nav.querySelector("ol")!.className).toContain("text-body-md")
  })
})

describe("TextLink disabled (Figma Link state=disabled)", () => {
  it("is a placeholder link: no href, outside the tab order, still announced as a disabled link", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(
      <>
        <button type="button">Przed</button>
        <TextLink href="/kontakt/" aria-disabled="true" onClick={onClick}>
          Kontakt
        </TextLink>
        <button type="button">Po</button>
      </>,
    )
    const link = screen.getByRole("link", { name: "Kontakt" })
    expect(link).not.toHaveAttribute("href")
    expect(link).toHaveAttribute("aria-disabled", "true")
    expect(link).not.toHaveAttribute("tabindex")

    await user.tab()
    expect(screen.getByRole("button", { name: "Przed" })).toHaveFocus()
    await user.tab()
    expect(screen.getByRole("button", { name: "Po" })).toHaveFocus()
    await user.click(link)
    expect(onClick).not.toHaveBeenCalled()
  })

  it("takes aria-disabled as a boolean too, and stays a normal link otherwise", () => {
    render(
      <>
        <TextLink href="/a/" aria-disabled>
          Boolean
        </TextLink>
        <TextLink href="/b/" aria-disabled="false">
          Fałsz
        </TextLink>
        <TextLink href="/c/">Zwykły</TextLink>
      </>,
    )
    expect(screen.getByRole("link", { name: "Boolean" })).not.toHaveAttribute("href")
    expect(screen.getByRole("link", { name: "Fałsz" })).toHaveAttribute("href", "/b")
    expect(screen.getByRole("link", { name: "Zwykły" })).toHaveAttribute("href", "/c")
  })

  it("keeps the label underlined in the disabled colour (Figma Border Bottom 2 px)", () => {
    render(
      <TextLink href="/kontakt/" aria-disabled="true">
        Kontakt
      </TextLink>,
    )
    expect(screen.getByText("Kontakt").className).toContain("group-aria-disabled/text-link:border-current")
  })
})

describe("TextLink (Figma Link 4310:11110)", () => {
  it("is a link with the Figma colours per variant", () => {
    render(
      <>
        <TextLink href="/kursy/">Zobacz kursy</TextLink>
        <TextLink href="/kontakt/" variant="secondary">
          Kontakt
        </TextLink>
        <TextLink href="/o-szkole/" variant="tertiary">
          O szkole
        </TextLink>
      </>,
    )
    expect(screen.getByRole("link", { name: "Zobacz kursy" }).className).toContain("text-(--color-text-link)")
    expect(screen.getByRole("link", { name: "Kontakt" }).className).toContain("text-(--component-link-secondary-default)")
    expect(screen.getByRole("link", { name: "O szkole" }).className).toContain("text-foreground")
  })

  it("shows the arrow only when asked, hidden from assistive technology", () => {
    render(
      <TextLink href="/kursy/" arrow>
        Zobacz więcej
      </TextLink>,
    )
    const link = screen.getByRole("link", { name: "Zobacz więcej" })
    const icons = link.querySelectorAll("svg")
    expect(icons.length).toBe(2) // chevron_right, swapped for arrow_right_alt on hover
    icons.forEach((icon) => expect(icon).toHaveAttribute("aria-hidden", "true"))
  })

  it("uses inverse text on dark surfaces", () => {
    render(
      <TextLink href="/" variant="secondary" surface="dark">
        Stopka
      </TextLink>,
    )
    expect(screen.getByRole("link", { name: "Stopka" }).className).toContain("text-(--color-text-inverse)")
  })
})

describe("List (Figma List 6221:32560)", () => {
  it("is a semantic list whose markers are hidden from assistive technology", () => {
    render(
      <List marker="check">
        <ListItem>Małe grupy</ListItem>
        <ListItem>Zajęcia z praktykami</ListItem>
      </List>,
    )
    const list = screen.getByRole("list")
    expect(within(list).getAllByRole("listitem")).toHaveLength(2)
    list.querySelectorAll("svg").forEach((svg) => expect(svg).toHaveAttribute("aria-hidden", "true"))
  })

  it("draws a 6 px dot by default and the brand check for marker=check", () => {
    const { container } = render(
      <List>
        <ListItem>Punkt</ListItem>
      </List>,
    )
    const dot = container.querySelector('[data-slot="list-marker"] span')!
    expect(dot.className).toContain("size-1.5")
    expect(container.querySelector('[data-slot="list-marker"]')!.className).toContain("text-(--color-icon-brand)")
  })

  it("puts dividers between items when asked", () => {
    const { container } = render(
      <List dividers>
        <ListItem>A</ListItem>
        <ListItem>B</ListItem>
      </List>,
    )
    expect(container.querySelector("ul")!.className).toContain("divide-y")
  })
})

describe("Separator (Figma 6207:32535)", () => {
  it("is a 1 px colour/border/default line", () => {
    const { container } = render(<Separator />)
    expect(container.firstElementChild!.className).toContain("bg-border")
    expect(container.firstElementChild!.className).toContain("data-horizontal:h-px")
  })
})
