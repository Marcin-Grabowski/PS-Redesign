import { expect, test } from "@playwright/test"

// Pages that predate the redesign (rebuilt in stages 6–8) must stay usable while they use the new primitives.
// axe cannot judge a button whose text has the colour of its section (it reports "incomplete", not a violation),
// so the contrast of every visible link and button label against its effective background is computed here.
// Background images and gradients are not considered; these pages use flat Semantic colours only.
const PAGES = ["/", "/kontakt", "/kurs/grafika-3d", "/jak-sie-zapisac"]

for (const path of PAGES) {
  test(`${path}: link and button labels have at least 4.5:1 contrast`, async ({ page }) => {
    await page.goto(path)
    await page.evaluate(() => document.fonts.ready)
    const low = await page.evaluate(() => {
      type Rgba = { r: number; g: number; b: number; a: number }
      const parse = (value: string): Rgba | null => {
        const match = value.match(/rgba?\(([^)]+)\)/)
        if (!match) return null
        const parts = match[1].split(/[ ,/]+/).filter(Boolean).map(Number)
        return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 }
      }
      const luminance = ({ r, g, b }: Rgba) => {
        const channel = (v: number) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
        return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
      }
      const over = (top: Rgba, bottom: Rgba): Rgba => ({
        r: top.r * top.a + bottom.r * (1 - top.a),
        g: top.g * top.a + bottom.g * (1 - top.a),
        b: top.b * top.a + bottom.b * (1 - top.a),
        a: 1,
      })
      const backgroundOf = (element: Element): Rgba => {
        const layers: Rgba[] = []
        for (let node: Element | null = element; node; node = node.parentElement) {
          const colour = parse(getComputedStyle(node).backgroundColor)
          if (colour && colour.a > 0) {
            layers.push(colour)
            if (colour.a === 1) break
          }
        }
        return layers.reverse().reduce((below, layer) => over(layer, below), { r: 255, g: 255, b: 255, a: 1 })
      }
      const found: string[] = []
      for (const element of document.querySelectorAll("a, button")) {
        const label = (element.textContent ?? "").trim()
        if (!label || !element.getClientRects().length) continue
        const foreground = parse(getComputedStyle(element).color)
        if (!foreground) continue
        const background = backgroundOf(element)
        const text = over(foreground, background)
        const [lighter, darker] = [luminance(text), luminance(background)].sort((a, b) => b - a)
        const ratio = (lighter + 0.05) / (darker + 0.05)
        if (ratio < 4.5) found.push(`${ratio.toFixed(2)}:1 "${label.slice(0, 40)}" (${getComputedStyle(element).color})`)
      }
      return found
    })
    expect(low).toEqual([])
  })
}
