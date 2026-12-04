import AxeBuilder from "@axe-core/playwright"
import { expect, test, type Locator, type Page } from "@playwright/test"

// The component preview exists only in builds made with PS_UI_PREVIEW=1 (playwright.config.ts).
// tests/build/no-preview.mjs checks that a normal build does not contain it.
test.beforeEach(async ({ page }) => {
  await page.goto("/ui-preview")
})

test("component preview is served in the test build and is not indexable", async ({ page }) => {
  await expect(page.getByRole("heading", { level: 1, name: "Komponenty UI" })).toBeVisible()
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/)
})

const WCAG = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]
const summary = (violations: { id: string; nodes: { target: unknown[] }[] }[]) =>
  violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)

test("has no axe violations (WCAG 2.2 AA)", async ({ page }) => {
  // Disabled specimens are checked separately: WCAG 1.4.3 exempts text of inactive components, but axe cannot
  // tell that a helper text or label belongs to a disabled field (Figma: disabled = the whole field at 50%).
  const results = await new AxeBuilder({ page }).withTags(WCAG).exclude('[data-specimen*="disabled"]').analyze()
  expect(summary(results.violations)).toEqual([])
  const disabled = await new AxeBuilder({ page }).withTags(WCAG).include('[data-specimen*="disabled"]').disableRules(["color-contrast"]).analyze()
  expect(summary(disabled.violations)).toEqual([])
})

test("has no horizontal scroll", async ({ page }) => {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  expect(overflow).toBeLessThanOrEqual(0)
})

test("Button shows the 2 px focus ring only for keyboard focus (D1, D5)", async ({ page }) => {
  const button = page.locator('[data-specimen="button/primary/light"] button')
  await button.click()
  await expect(button).toHaveCSS("outline-style", "none")
  await button.blur()
  await button.focus()
  await page.keyboard.press("Shift+Tab")
  await page.keyboard.press("Tab")
  await expect(button).toBeFocused()
  await expect(button).toHaveCSS("outline-width", "2px")
  await expect(button).toHaveCSS("outline-offset", "2px")
  await expect(button).toHaveCSS("outline-color", "rgb(0, 132, 147)")
  await expect(button).toHaveCSS("box-shadow", "none")
})

// Base UI follows the updated APG accordion pattern: no roving arrow-key focus; Tab moves between headers.
test("Accordion opens with Enter and Tab moves to the next header", async ({ page }) => {
  const faq = page.locator('[data-specimen="accordion/faq"]')
  const first = faq.getByRole("button", { name: "Czy jest górna granica wieku?" })
  await first.focus()
  await page.keyboard.press("Enter")
  await expect(first).toHaveAttribute("aria-expanded", "true")
  await expect(faq.getByText("Nie ma. Uczą się u nas osoby w każdym wieku.")).toBeVisible()
  await page.keyboard.press("Tab")
  await expect(faq.getByRole("button", { name: "Czy mogę uczyć się online?" })).toBeFocused()
})

test("Tabs move and select with the arrow keys", async ({ page }) => {
  const tabs = page.locator('[data-specimen="tabs/with-panels"]')
  await tabs.getByRole("tab", { name: "Grafika 3D" }).focus()
  await page.keyboard.press("ArrowRight")
  const web = tabs.getByRole("tab", { name: "Web design" })
  await expect(web).toBeFocused()
  await expect(web).toHaveAttribute("aria-selected", "true")
  await expect(tabs.getByRole("tabpanel")).toHaveText("Kursy: Web design")
})

test("Select opens and picks an option with the keyboard", async ({ page }) => {
  // The name comes from <FieldLabel htmlFor> + <SelectTrigger id>, the pattern forms use (no aria-label).
  const trigger = page.locator('[data-specimen="select/default"]').getByRole("combobox", { name: "Kurs" })
  await trigger.focus()
  await page.keyboard.press("Enter")
  await expect(page.getByRole("listbox")).toBeVisible()
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Enter")
  await expect(page.getByRole("listbox")).toBeHidden()
  await expect(trigger).not.toHaveText("Wybierz kurs")
})

test("Radio group moves the selection with the arrow keys", async ({ page }) => {
  const group = page.locator('[data-specimen="radio/group"]')
  await group.getByRole("radio", { name: "Online" }).focus()
  await page.keyboard.press("ArrowDown")
  await expect(group.getByRole("radio", { name: "W Krakowie" })).toBeChecked()
})

test("Dialog traps focus, closes with Esc and returns focus", async ({ page }) => {
  const trigger = page.getByRole("button", { name: "Otwórz dialog" })
  await trigger.focus()
  await page.keyboard.press("Enter")
  const dialog = page.getByRole("dialog", { name: "Praca absolwenta" })
  await expect(dialog).toBeVisible()
  await page.keyboard.press("Tab")
  await expect(dialog.getByRole("button", { name: "Zamknij" })).toBeFocused()
  await page.keyboard.press("Tab")
  await expect(dialog.getByRole("button", { name: "Zamknij" })).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})

test("Rating is read as one image with a Polish name", async ({ page }) => {
  await expect(page.getByRole("img", { name: "Ocena 5,0 na 5, 109 opinii" })).toBeVisible()
})

// --- Stage 2 review fixes (each test failed before its fix) ---

const TEAL = "rgb(0, 132, 147)" // color/ring (teal-700)

// Focus the way a keyboard user does, so :focus-visible applies (a key press before a programmatic focus).
async function keyboardFocus(page: Page, locator: Locator) {
  await page.keyboard.press("Shift")
  await locator.focus()
  await expect(locator).toBeFocused()
}

test("invalid Checkbox and Radio still show the focus ring (WCAG 2.4.7)", async ({ page }) => {
  for (const [specimen, role] of [
    ["checkbox/invalid", "checkbox"],
    ["radio/invalid", "radio"],
  ] as const) {
    const control = page.locator(`[data-specimen="${specimen}"]`).getByRole(role)
    await keyboardFocus(page, control)
    const shadow = await control.evaluate((element) => getComputedStyle(element).boxShadow)
    expect(shadow, `${specimen} box-shadow`).toContain(TEAL)
  }
})

test("invalid Input, Textarea and Select keep the keyboard focus outline", async ({ page }) => {
  for (const [specimen, role] of [
    ["input/invalid", "textbox"],
    ["textarea/invalid", "textbox"],
    ["select/invalid", "combobox"],
  ] as const) {
    const control = page.locator(`[data-specimen="${specimen}"]`).getByRole(role)
    await keyboardFocus(page, control)
    await expect(control, specimen).toHaveCSS("outline-style", "solid")
    await expect(control, specimen).toHaveCSS("outline-color", TEAL)
  }
})

test("NavigationMenu links keep the focus outline inside the open panel", async ({ page }) => {
  const menu = page.locator('[data-specimen="navigation-menu/default"]')
  await keyboardFocus(page, menu.getByRole("button", { name: "Kursy" }))
  await page.keyboard.press("Enter")
  const link = page.getByRole("link", { name: "Kursy roczne" })
  await expect(link).toBeVisible()
  await keyboardFocus(page, link)
  await expect(link).toHaveCSS("outline-style", "solid")
  await expect(link).toHaveCSS("outline-width", "2px")
  await expect(link).toHaveCSS("outline-color", TEAL)
})

// Figma Select / Content 6274:42804 and Select / Item 6274:42803 (states default, highlighted, selected, disabled).
test("Select list matches Figma Select / Content and Select / Item", async ({ page }) => {
  const trigger = page.locator('[data-specimen="select/with-disabled-item"]').getByRole("combobox")
  await keyboardFocus(page, trigger)
  await page.keyboard.press("Enter")
  const popup = page.locator('[data-slot="select-content"]')
  await expect(popup).toBeVisible()
  await expect(popup).toHaveCSS("border-radius", "16px")
  await expect(popup).toHaveCSS("padding", "8px")
  await expect(popup).toHaveCSS("border-top-width", "1px")
  await expect(popup).toHaveCSS("border-top-color", "rgb(229, 229, 229)")
  await expect(popup).toHaveCSS("background-color", "rgb(255, 255, 255)")
  await expect(popup).toHaveCSS("box-shadow", /rgba\(0, 0, 0, 0\.1\) 0px 8px 24px -4px/)

  const items = page.locator('[data-slot="select-item"]')
  const first = items.first()
  await expect(first).toHaveCSS("height", "32px")
  await expect(first).toHaveCSS("border-radius", "6px")
  await expect(first).toHaveCSS("font-size", "14px")
  await expect(first).toHaveCSS("line-height", "20px")
  await expect(first).toHaveCSS("padding-left", "12px")
  await expect(first).toHaveCSS("padding-right", "8px")
  await expect(first).toHaveCSS("color", "rgb(10, 10, 10)")
  const [a, b] = [await items.nth(0).boundingBox(), await items.nth(1).boundingBox()]
  expect(b!.y - (a!.y + a!.height), "gap between options").toBeCloseTo(2, 0)

  // disabled: Figma text/disabled colour, not an opacity
  const disabled = items.filter({ hasText: "Grafika 2D" })
  await expect(disabled).toHaveCSS("color", "rgb(163, 163, 163)")
  await expect(disabled).toHaveCSS("opacity", "1")
})

test("Select: highlighted option is bg/muted and is outlined for keyboard users; selected option is medium with a brand check", async ({ page }) => {
  const trigger = page.locator('[data-specimen="select/with-disabled-item"]').getByRole("combobox")
  await keyboardFocus(page, trigger)
  await page.keyboard.press("Enter")
  await page.keyboard.press("ArrowDown")
  const highlighted = page.locator('[data-slot="select-item"][data-highlighted]')
  await expect(highlighted).toHaveCount(1)
  await expect(highlighted).toHaveCSS("background-color", "rgb(245, 245, 245)")
  await expect(highlighted).toHaveCSS("outline-style", "solid")
  await expect(highlighted).toHaveCSS("outline-color", TEAL)
  await page.keyboard.press("Enter") // picks the highlighted option
  await page.keyboard.press("Enter") // reopens: the picked option is selected
  const selected = page.locator('[data-slot="select-item"][data-selected]')
  await expect(selected).toHaveCount(1)
  await expect(selected).toHaveCSS("font-weight", "500")
  const check = selected.locator("svg")
  await expect(check).toHaveCount(1)
  await expect(check).toHaveCSS("color", "rgb(176, 64, 144)")
  await expect(check).toHaveAttribute("width", "20")
})

// Owner decision of 2026-11-26 (docs/decisions.md): padding from component/accordion/padding-x and -y.
// Mobile mode 16 × 24, Desktop mode 24 × 32 (Desktop from 1024 px; tablet keeps Mobile values, D3).
test("Accordion item padding follows the component/accordion tokens", async ({ page }) => {
  const desktop = (page.viewportSize()?.width ?? 0) >= 1024
  const [x, y] = desktop ? ["24px", "32px"] : ["16px", "24px"]
  const item = page.locator('[data-specimen="accordion/light/closed"] [data-slot="accordion-item"]')
  await expect(item).toHaveCSS("padding-left", x)
  await expect(item).toHaveCSS("padding-right", x)
  await expect(item).toHaveCSS("padding-top", y)
  await expect(item).toHaveCSS("padding-bottom", y)
})

// component/input/border #737373 (default), component/input/border-hover #404040 (hover and filled).
test("a field looks filled only when it has a value, with or without a placeholder", async ({ page }) => {
  const empty = "rgb(115, 115, 115)"
  const filled = "rgb(64, 64, 64)"
  const input = page.locator('[data-specimen="input/no-placeholder"]').getByRole("textbox")
  await page.mouse.move(0, 0)
  await expect(input).toHaveCSS("border-top-color", empty)
  await input.fill("Anna")
  await page.mouse.move(0, 0)
  await expect(input).toHaveCSS("border-top-color", filled)
  // Select trigger: empty shows the placeholder, a chosen value looks filled
  await expect(page.locator('[data-specimen="select/default"]').getByRole("combobox")).toHaveCSS("border-top-color", empty)
  await expect(page.locator('[data-specimen="select/selected"]').getByRole("combobox")).toHaveCSS("border-top-color", filled)
})

// Figma List 6221:32560, direction=horizontal: dot variant 523 × 69 (1 px line, 8 px, two 24 px rows 12 px apart),
// check variant 523 × 60. Needs the full 523 px, so phones are skipped.
test("horizontal List keeps the Figma row and divider spacing", async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 0) < 600, "the Figma width is 523 px")
  const box = async (id: string) => page.locator(`[data-specimen="${id}"]`).boundingBox()
  expect((await box("list/horizontal-dot"))!.height).toBeCloseTo(69, 0)
  expect((await box("list/horizontal-check"))!.height).toBeCloseTo(60, 0)
})

// Figma Breadcrumb / Item 4174:12118: hover colour/text/link-hover (#96367b).
test("Breadcrumb link takes color/text/link-hover on hover", async ({ page }) => {
  const link = page.locator('[data-specimen="breadcrumb/default"] a').first()
  await expect(link).toHaveCSS("color", "rgb(10, 10, 10)")
  await link.hover()
  await expect(link).toHaveCSS("color", "rgb(150, 54, 123)")
})

// Owner decision (docs/plans/2026-12-03-frontend-etap-2.md, "Decyzje i rekomendacje"): the option outline is for
// keyboard users only. Base UI moves real focus to the option on hover, so :focus-visible must not match for a mouse.
test("Select option is only highlighted, not outlined, when the pointer moves over it", async ({ page }) => {
  const trigger = page.locator('[data-specimen="select/with-disabled-item"]').getByRole("combobox")
  await trigger.click()
  const second = page.locator('[data-slot="select-item"]').nth(1)
  await second.hover()
  await expect(second).toHaveAttribute("data-highlighted", "")
  await expect(second).toHaveCSS("background-color", "rgb(245, 245, 245)")
  await expect(second).toHaveCSS("outline-style", "none")
})

// Figma Checkbox 6511:62798 (type checkbox and radio): disabled = the whole control at 50%. The Base UI root is a span, so
// `:disabled` never matches it; the state is `data-disabled`. (Found by the Codex audit: the control looked enabled.)
test("disabled Checkbox and Radio are dimmed to 50% like Figma and show the not-allowed cursor", async ({ page }) => {
  for (const id of ["checkbox/disabled", "checkbox/true-disabled", "checkbox/indeterminate-disabled", "radio/disabled", "radio/true-disabled"]) {
    const control = page.locator(`[data-specimen="${id}"]`).locator('[data-slot="checkbox"], [data-slot="radio-group-item"]')
    await expect(control, id).toHaveCSS("opacity", "0.5")
    await expect(control, id).toHaveCSS("cursor", "not-allowed")
  }
})

// Figma Accordion / Item 6516:68391: theme=light, state=hover carries the effect style shadow/md (two drop shadows);
// theme=dark has none. The Visual QA crop is the item bounds, so the shadow is outside it; this is checked here.
test("light Accordion item takes the Figma shadow/md on hover, dark has none", async ({ page }) => {
  const shadow = /rgba\(0, 0, 0, 0\.1\) 0px 4px 6px -1px, rgba\(0, 0, 0, 0\.1\) 0px 2px 4px -2px/
  for (const id of ["accordion/light/closed", "accordion/light/open"]) {
    const item = page.locator(`[data-specimen="${id}"] [data-slot="accordion-item"]`)
    await page.mouse.move(0, 0)
    await expect(item, id).toHaveCSS("box-shadow", "none")
    await item.hover()
    await expect(item, id).toHaveCSS("box-shadow", shadow)
  }
  for (const id of ["accordion/dark/closed", "accordion/dark/open"]) {
    const item = page.locator(`[data-specimen="${id}"] [data-slot="accordion-item"]`)
    await item.hover()
    await expect(item, id).toHaveCSS("box-shadow", "none")
  }
})

// Figma Link, state=disabled: the label keeps a 2 px Border Bottom in the disabled colour (colour/text/disabled and
// component/link/secondary/disabled #a3a3a3, secondary-inverse #737373). A disabled link has no href, so it cannot be
// followed by Enter or reached with Tab.
test("disabled TextLink keeps the Figma underline and has no href", async ({ page }) => {
  const cases = [
    ["link/primary/disabled", "rgb(163, 163, 163)"],
    ["link/secondary/disabled", "rgb(163, 163, 163)"],
    ["link/tertiary/disabled", "rgb(163, 163, 163)"],
    ["link/secondary/dark/disabled", "rgb(115, 115, 115)"],
  ] as const
  for (const [id, colour] of cases) {
    const link = page.locator(`[data-specimen="${id}"] [data-slot="text-link"]`)
    await expect(link, id).toHaveAttribute("aria-disabled", "true")
    await expect(link, id).not.toHaveAttribute("href")
    const label = link.locator("span").first()
    await expect(label, id).toHaveCSS("border-bottom-width", "2px")
    await expect(label, id).toHaveCSS("border-bottom-color", colour)
  }
})

// Dialog and Sheet have no Figma set, but a long text must stay reachable on a low screen (or with enlarged text): the panel
// scrolls itself and fits the viewport, so the last action can be reached.
for (const [kind, trigger] of [
  ["dialog", "Otwórz długi dialog"],
  ["sheet", "Otwórz długi panel"],
] as const) {
  test(`${kind} with long content scrolls inside the viewport and the last action is reachable`, async ({ page }) => {
    const width = page.viewportSize()?.width ?? 1440
    await page.setViewportSize({ width, height: 480 })
    await page.getByRole("button", { name: trigger }).click()
    const panel = page.getByRole("dialog")
    await expect(panel).toBeVisible()
    const box = (await panel.boundingBox())!
    expect(box.y).toBeGreaterThanOrEqual(0)
    expect(box.y + box.height).toBeLessThanOrEqual(480)
    await expect(panel).toHaveCSS("overflow-y", "auto")
    const last = panel.getByRole("button", { name: "Ostatnia akcja" })
    await last.scrollIntoViewIfNeeded()
    await expect(last).toBeInViewport({ ratio: 1 })
  })
}

// The page-level check above cannot see a specimen group that scrolls on its own (they are overflow-x-auto on purpose,
// because some Figma widths exceed a phone). No group or specimen may scroll sideways except the documented Badge case.
test("no specimen group or specimen scrolls sideways, except the documented long Badge (B31)", async ({ page }) => {
  const width = page.viewportSize()?.width ?? 1440
  const scrolling = await page.evaluate(() => {
    const names: string[] = []
    for (const group of document.querySelectorAll('[role="group"][data-surface]')) {
      if (group.scrollWidth > group.clientWidth + 1) names.push(group.getAttribute("aria-label") ?? "group")
    }
    for (const specimen of document.querySelectorAll("[data-specimen]")) {
      if (specimen.scrollWidth > specimen.clientWidth + 1) names.push(`specimen ${specimen.getAttribute("data-specimen")}`)
    }
    return names
  })
  // B31: Badge does not wrap, so the long label is wider than a phone (390 px). Fails when B31 is fixed: remove the exception.
  expect(scrolling).toEqual(width <= 390 ? ["Badge · przypadki brzegowe"] : [])
})

// Figma Link List 6250:38274: surface=light 185 × 162 and surface=dark 183 × 162 (title 24 px, 8 px, five 26 px rows,
// no padding). The widths follow the label text, so they get 2 px for font metrics.
test("LinkList keeps the Figma Link List geometry on both surfaces", async ({ page }) => {
  const cases = [
    ["light", 185, "rgb(10, 10, 10)"],
    ["dark", 183, "rgb(255, 255, 255)"],
  ] as const
  for (const [surface, width, titleColour] of cases) {
    const root = page.locator(`[data-specimen="link-list/${surface}"] [data-slot="link-list"]`)
    const rootBox = (await root.boundingBox())!
    expect(Math.abs(rootBox.width - width), surface).toBeLessThanOrEqual(2)
    expect(rootBox.height, surface).toBeCloseTo(162, 0)
    const title = root.locator('[data-slot="link-list-title"]')
    const titleBox = (await title.boundingBox())!
    expect(titleBox.height, surface).toBeCloseTo(24, 0)
    await expect(title, surface).toHaveCSS("color", titleColour)
    await expect(title, surface).toHaveCSS("font-weight", "600")
    const items = root.locator('[data-slot="link-list-item"]')
    await expect(items, surface).toHaveCount(5)
    for (let index = 0; index < 5; index++) expect((await items.nth(index).boundingBox())!.height, surface).toBeCloseTo(26, 0)
    const firstBox = (await items.first().boundingBox())!
    expect(firstBox.y - (titleBox.y + titleBox.height), surface).toBeCloseTo(8, 0)
  }
})

// Owner decision of 2026-12-04: D1 stays (a field takes the Button focus ring: 2 px solid color/ring with a 2 px gap) and a
// keyboard user can always see where focus is, also on the Select trigger after an option was chosen with the keyboard.
test("valid Input, Textarea and Select show the D1 keyboard focus ring, the Select trigger also after a choice", async ({ page }) => {
  for (const [specimen, role] of [
    ["input/default", "textbox"],
    ["textarea/default", "textbox"],
    ["select/default", "combobox"],
  ] as const) {
    const control = page.locator(`[data-specimen="${specimen}"]`).getByRole(role)
    await keyboardFocus(page, control)
    await expect(control, specimen).toHaveCSS("outline-style", "solid")
    await expect(control, specimen).toHaveCSS("outline-width", "2px")
    await expect(control, specimen).toHaveCSS("outline-offset", "2px")
    await expect(control, specimen).toHaveCSS("outline-color", TEAL)
  }
  const trigger = page.locator('[data-specimen="select/default"]').getByRole("combobox")
  await keyboardFocus(page, trigger)
  await page.keyboard.press("Enter")
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Enter")
  await expect(page.getByRole("listbox")).toBeHidden()
  await expect(trigger).toBeFocused()
  await expect(trigger).toHaveCSS("outline-style", "solid")
  await expect(trigger).toHaveCSS("outline-color", TEAL)
})

