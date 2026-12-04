import { expect, test } from "@playwright/test"

// Values from the Figma export (Semantic modes Mobile / Desktop) and decision D3:
// Mobile below 64rem, tablet margin from 48rem, Desktop from 64rem.
const expected = (width: number) => ({
  h1: width >= 1024 ? "48px" : "36px",
  h2: width >= 1024 ? "40px" : "30px",
  sectionX: width >= 1024 ? "80px" : width >= 768 ? "32px" : "20px",
  gutter: width >= 1024 ? "32px" : width >= 768 ? "24px" : "16px",
})

test("design tokens resolve per viewport and style the body", async ({ page }) => {
  await page.goto("/")
  const width = page.viewportSize()!.width
  const read = await page.evaluate(() => {
    const root = getComputedStyle(document.documentElement)
    const body = getComputedStyle(document.body)
    const token = (name: string) => root.getPropertyValue(name).trim()
    return {
      foreground: token("--foreground"),
      h1: token("--typography-h1-size"),
      h2: token("--typography-h2-size"),
      sectionX: token("--padding-section-x"),
      gutter: token("--grid-gutter"),
      colorScheme: root.colorScheme,
      darkClass: document.documentElement.classList.contains("dark"),
      body: { color: body.color, background: body.backgroundColor, size: body.fontSize, lineHeight: body.lineHeight, font: body.fontFamily },
    }
  })

  expect(read.foreground).toBe("#0a0a0a")
  expect({ h1: read.h1, h2: read.h2, sectionX: read.sectionX, gutter: read.gutter }).toEqual(expected(width))
  expect(read.colorScheme).toBe("light")
  expect(read.darkClass).toBe(false)
  expect(read.body).toMatchObject({ color: "rgb(10, 10, 10)", background: "rgb(255, 255, 255)", size: "16px", lineHeight: "24px" })
  expect(read.body.font).toMatch(/Inter/)
})

// Plan, stage 1 criteria: typography and section roles measured on real elements, not only as :root values.
test("text roles and section padding style real elements", async ({ page }) => {
  await page.goto("/")
  const width = page.viewportSize()!.width
  const read = await page.evaluate(() => {
    const probe = (className: string) => {
      const el = document.createElement("div")
      el.className = className
      document.body.append(el)
      const s = getComputedStyle(el)
      const result = { size: s.fontSize, lineHeight: s.lineHeight, paddingLeft: s.paddingLeft, maxWidth: s.maxWidth }
      el.remove()
      return result
    }
    return { h1: probe("text-h1"), h2: probe("text-h2"), section: probe("px-(--padding-section-x) max-w-site") }
  })

  const desktop = width >= 1024
  expect(read.h1).toMatchObject(desktop ? { size: "48px", lineHeight: "56px" } : { size: "36px", lineHeight: "44px" })
  expect(read.h2).toMatchObject(desktop ? { size: "40px", lineHeight: "48px" } : { size: "30px", lineHeight: "36px" })
  expect(read.section).toMatchObject({ paddingLeft: expected(width).sectionX, maxWidth: "1280px" })
})

// No dark mode (decision of 2026-12-03): an OS dark preference must not change any colour.
for (const path of ["/", "/kontakt"]) {
  test(`OS dark mode changes no colours on ${path}`, async ({ page }) => {
    const snapshot = () =>
      page.evaluate(() =>
        Array.from(document.querySelectorAll("body *"), (el) => {
          const s = getComputedStyle(el)
          return {
            el: `${el.tagName.toLowerCase()}[data-slot=${el.getAttribute("data-slot") ?? ""}]`,
            colours: [s.color, s.backgroundColor, s.borderTopColor, s.outlineColor, s.boxShadow].join(" | "),
          }
        }),
      )
    await page.emulateMedia({ colorScheme: "light" })
    await page.goto(path)
    // Next adds <next-route-announcer> to the body once the app has hydrated. Without waiting for it the two snapshots race
    // against hydration and the element count differs (22 of 100 repeated runs failed on a build with more client code).
    await page.locator("next-route-announcer").waitFor({ state: "attached" })
    const light = await snapshot()
    await page.emulateMedia({ colorScheme: "dark" })
    const dark = await snapshot()

    expect(dark).toHaveLength(light.length)
    expect(dark.filter((d, i) => d.colours !== light[i].colours).map((d) => d.el)).toEqual([])
  })
}
