// Regression screenshots of existing pages, compared between two runs (previous implementation vs now).
//   node tests/visual/pages.mjs shoot <tag>        → tests/visual/out/pages/<tag>/<page>-<width>.png
//   node tests/visual/pages.mjs diff <tagA> <tagB> → share of differing pixels per page and width
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { chromium } from "@playwright/test"
import sharp from "sharp"

const out = join(dirname(fileURLToPath(import.meta.url)), "out", "pages")
const base = process.env.PREVIEW_URL ?? "http://localhost:3200"
const [, , command, a, b] = process.argv
const PAGES = { home: "/", kontakt: "/kontakt", kurs: "/kurs/grafika-3d", zapisy: "/jak-sie-zapisac" }

if (command === "shoot") {
  mkdirSync(join(out, a), { recursive: true })
  const browser = await chromium.launch()
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 1 })
    for (const [name, path] of Object.entries(PAGES)) {
      await page.goto(base + path)
      await page.evaluate(() => document.fonts.ready)
      writeFileSync(join(out, a, `${name}-${width}.png`), await page.screenshot({ fullPage: true }))
    }
    await page.close()
  }
  await browser.close()
} else if (command === "diff") {
  for (const file of readdirSync(join(out, a)).sort()) {
    const [x, y] = await Promise.all(
      [a, b].map((tag) => sharp(readFileSync(join(out, tag, file))).ensureAlpha().raw().toBuffer({ resolveWithObject: true })),
    )
    if (x.info.width !== y.info.width || x.info.height !== y.info.height) {
      console.log(`${file}: size ${x.info.width}×${x.info.height} → ${y.info.width}×${y.info.height}`)
      continue
    }
    let differing = 0
    for (let i = 0; i < x.data.length; i += 4) {
      if (x.data[i] !== y.data[i] || x.data[i + 1] !== y.data[i + 1] || x.data[i + 2] !== y.data[i + 2]) differing++
    }
    console.log(`${file}: ${((differing / (x.data.length / 4)) * 100).toFixed(2)}% (${x.info.width}×${x.info.height})`)
  }
}
