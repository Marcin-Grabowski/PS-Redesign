import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { Button, ButtonLink, buttonVariants } from "@/components/ui/button"

describe("Button", () => {
  it("is a native button that does not submit forms by accident", () => {
    render(<Button>Zapisz się</Button>)
    expect(screen.getByRole("button", { name: "Zapisz się" })).toHaveAttribute("type", "button")
  })

  it("runs the action on click, Enter and Space", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Wyślij</Button>)

    await user.click(screen.getByRole("button", { name: "Wyślij" }))
    await user.keyboard("{Enter}")
    await user.keyboard(" ")

    expect(onClick).toHaveBeenCalledTimes(3)
  })

  it("does nothing and leaves the tab order when disabled", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(
      <Button disabled onClick={onClick}>
        Wyślij
      </Button>,
    )

    await user.click(screen.getByRole("button", { name: "Wyślij" }))
    await user.tab()

    expect(onClick).not.toHaveBeenCalled()
    expect(screen.getByRole("button", { name: "Wyślij" })).not.toHaveFocus()
  })

  it("ButtonLink with aria-disabled is a placeholder link: no href, outside the tab order, not clickable", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(
      <>
        <button type="button">Przed</button>
        <ButtonLink href="/zapisy/" aria-disabled="true" onClick={onClick}>
          Zapisz się
        </ButtonLink>
        <ButtonLink href="/kontakt/">Kontakt</ButtonLink>
      </>,
    )
    const disabled = screen.getByRole("link", { name: "Zapisz się" })
    expect(disabled).not.toHaveAttribute("href")
    expect(disabled).toHaveAttribute("aria-disabled", "true")
    expect(disabled.className).toContain("aria-disabled:opacity-40")
    expect(screen.getByRole("link", { name: "Kontakt" })).toHaveAttribute("href", "/kontakt")

    await user.tab()
    expect(screen.getByRole("button", { name: "Przed" })).toHaveFocus()
    await user.tab()
    expect(screen.getByRole("link", { name: "Kontakt" })).toHaveFocus()
    await user.click(disabled)
    expect(onClick).not.toHaveBeenCalled()
  })

  it("applies a className callback (Base UI state) instead of silently dropping it", () => {
    render(
      <>
        <Button className={(state) => (state.disabled ? "from-callback-disabled" : "from-callback-enabled")}>Aktywny</Button>
        <Button disabled className={(state) => (state.disabled ? "from-callback-disabled" : "from-callback-enabled")}>
          Wyłączony
        </Button>
      </>,
    )
    expect(screen.getByRole("button", { name: "Aktywny" }).className).toContain("from-callback-enabled")
    expect(screen.getByRole("button", { name: "Wyłączony" }).className).toContain("from-callback-disabled")
    expect(screen.getByRole("button", { name: "Aktywny" }).className).toContain("--component-button-primary-bg-default")
  })

  it("maps every Figma variant and surface to its own token group", () => {
    expect(buttonVariants({ variant: "primary", surface: "light" })).toContain("--component-button-primary-bg-default")
    expect(buttonVariants({ variant: "primary", surface: "dark" })).toContain("--component-button-primary-inverse-bg-default")
    expect(buttonVariants({ variant: "secondary", surface: "light" })).toContain("--component-button-secondary-content-default")
    expect(buttonVariants({ variant: "secondary", surface: "dark" })).toContain("--component-button-secondary-inverse-content-default")
    expect(buttonVariants({ variant: "ghost", surface: "light" })).toContain("--component-button-ghost-text-default")
    expect(buttonVariants({ variant: "ghost", surface: "dark" })).toContain("--component-button-ghost-inverse-text-default")
  })

  it("has no shadow in any variant (decision D5)", () => {
    for (const variant of ["primary", "secondary", "ghost"] as const) {
      for (const surface of ["light", "dark"] as const) {
        expect(buttonVariants({ variant, surface })).not.toMatch(/(^|\s)shadow/)
      }
    }
  })
})

describe("ButtonLink", () => {
  it("stays a link for assistive technology while looking like a button", () => {
    render(<ButtonLink href="/kontakt#formularz">Zapytaj o kurs</ButtonLink>)
    const link = screen.getByRole("link", { name: "Zapytaj o kurs" })

    expect(link).toHaveAttribute("href", "/kontakt#formularz")
    expect(screen.queryByRole("button")).toBeNull()
    expect(link.className).toContain("--component-button-primary-bg-default")
  })
})
