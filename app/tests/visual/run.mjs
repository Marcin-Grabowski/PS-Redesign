// Visual QA for the UI components: screenshots of the test-only preview compared with Figma renders.
//
//   sh tests/visual/serve.sh                      (production build with the preview, served on port 3200)
//   node tests/visual/run.mjs [filter]            exit code 0 = every check passed, 1 = something failed (see the FAIL/ERR lines)
//
// Input:  tests/visual/manifest.json — one entry per comparison:
//           { "specimen": "button/primary/light", "state": "default" | "hover" | "focus" | "active" | "open",
//             "figma": { "file": "button.png", "x": 0, "y": 0, "w": 100, "h": 48 }, "note": "…" }
//         "figma": null = no Figma reference for this state; the entry must say in "note" what the state was derived from.
//         "name" (optional) names the output files when several entries share one specimen and state.
//         "click" (optional) is a selector inside the specimen clicked before the shot, e.g. to select the Nth tab.
//         "flatten" (optional) is the colour the Figma crop is flattened on (default white); give it, together with "bg", for
//         variants meant for dark surfaces, whose light text would be invisible on the white Figma frame.
//         state "open" clicks `trigger` (default: the first button in the specimen) and waits for `target`; popups live in a
//         portal, so use "scope": "page" for `target` and `hover` (a page-level selector hovered before the shot).
//         "accept" (optional) lists deviations from the tolerances that the owner accepted, each with its reason:
//           { "height": { "delta": 8, "reason": "D1: …" }, "width": { … }, "colour": { "min": 0.7, "reason": "…" } }
//         An exception only holds while the measured deviation is the declared one (±1 px) and fails as stale once the
//         deviation is gone, so a new regression cannot hide behind it.
//         tests/visual/not-compared.json lists, with a reason, the preview specimens that have no manifest entry.
//         Figma renders live in design/references/figma-ui/ (1:1 exports of component sets, read-only).
// Output: tests/visual/out/ (git-ignored): <name>.app.png, <name>.figma.png, <name>.pair.png, report.json.
//
// Hard checks (compare.mjs, unit-tested): size within height ±1 px / width ±2 px, at least 90 % of the Figma colour surface
// found again, every manifest entry runs (a missing specimen, Figma file or crop is an error), and every specimen of the
// preview is compared or listed as not compared. The share of differing
// pixels is information only: renderers differ in text anti-aliasing. The colour check sees fills and large areas; small
// details (a checkbox mark, a 2 px underline, a 10 % shadow, opacity of a small control) are asserted as computed styles in
// tests/e2e/ui-preview.spec.ts, because no pixel metric separated them from text noise (calibrated on 216 pairs).
// Uses sharp from the Next.js toolchain, no extra dependency.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { chromium } from "@playwright/test"
import sharp from "sharp"
import { checkCoverage, differingShare, dominant, evaluate, measure } from "./compare.mjs"

const here = dirname(fileURLToPath(import.meta.url))
const out = join(here, "out")
const figmaDir = join(here, "..", "..", "..", "design", "references", "figma-ui")
const base = process.env.PREVIEW_URL ?? "http://localhost:3200"
const filter = process.argv[2] ?? ""
const allEntries = JSON.parse(readFileSync(join(here, "manifest.json"), "utf8"))
const notCompared = JSON.parse(readFileSync(join(here, "not-compared.json"), "utf8"))
const manifest = allEntries.filter((e) => e.specimen.includes(filter))
mkdirSync(out, { recursive: true })

const hex = ([r, g, b]) => "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")
const signed = (n) => (n > 0 ? `+${n}` : `${n}`)

async function raw(buffer) {
  const { data, info } = await sharp(buffer).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  return { data, width: info.width, height: info.height }
}

const backgrounds = new Map()
// Colour of the component-set frame, sampled inside its top-left corner (outside any variant).
async function figmaBackground(file) {
  if (!backgrounds.has(file)) {
    const { data } = await sharp(join(figmaDir, file)).flatten({ background: "#ffffff" }).extract({ left: 12, top: 12, width: 1, height: 1 }).raw().toBuffer({ resolveWithObject: true })
    backgrounds.set(file, hex([data[0], data[1], data[2]]))
  }
  return backgrounds.get(file)
}

// One manifest entry: shoot the specimen in the requested state and compare it with the Figma crop. Throws on anything that
// stops the comparison (missing specimen, Figma file or crop, a popup that never opens): the caller records it as an error.
async function compareEntry(page, entry, state, name) {
  const box = page.locator(`[data-specimen="${entry.specimen}"]`)
  const found = await box.count()
  if (found !== 1) throw new Error(`specimen not found (${found})`)
  if (entry.figma === undefined) throw new Error('the entry needs "figma": {…} or "figma": null with a note')
  if (entry.figma === null && !entry.note?.trim()) throw new Error('"figma": null needs a "note" saying what the state was derived from')
  const scope = entry.scope === "page" ? page : box
  const target = entry.target ? scope.locator(entry.target).first() : box.locator(":scope > *").first()
  const pad = entry.pad ?? 0 // extra pixels around the element, e.g. for a focus ring
  // Figma renders a component set on its frame fill, so the app specimen is shot on the same colour.
  const background = entry.bg ?? (entry.figma ? await figmaBackground(entry.figma.file) : null)
  await box.evaluate((el, [bg, spread]) => {
    el.style.background = bg ?? ""
    el.style.boxShadow = bg ? `0 0 0 ${spread}px ${bg}` : ""
  }, [background, pad + 2])
  await box.evaluate((el) => el.scrollIntoView({ block: "center" }))
  await page.mouse.move(0, 0)
  await page.evaluate(() => document.activeElement instanceof HTMLElement && document.activeElement.blur())
  if (entry.click) {
    await box.locator(entry.click).first().click()
    await page.mouse.move(0, 0)
    await page.evaluate(() => document.activeElement instanceof HTMLElement && document.activeElement.blur())
  }
  if (state === "open") {
    await box.locator(entry.trigger ?? "button").first().click()
    await target.waitFor({ state: "visible" })
    // Measure from a known position: centre the popup, then hover with a plain mouse move. Locator.hover() scrolls the
    // page (by hundreds of px) when it highlights an option, which moved the clip out of the viewport.
    await page.locator(entry.popup).first().evaluate((el) => el.scrollIntoView({ block: "center" }))
    if (entry.hover) {
      const item = await page.locator(entry.hover).first().boundingBox()
      await page.mouse.move(item.x + item.width / 2, item.y + item.height / 2)
    }
  }
  if (state === "hover") await target.hover()
  if (state === "focus") {
    await page.keyboard.press("Tab") // keyboard modality, so :focus-visible applies
    await target.focus()
  }
  if (state === "active") {
    await target.hover()
    await page.mouse.down()
  }
  await page.waitForTimeout(250) // transitions
  // clip: "target" shoots only the target element (e.g. a Select trigger without its label).
  const rect = await (entry.clip === "target" ? target : box).boundingBox()
  const appPng = await page.screenshot({
    clip: { x: rect.x - pad, y: rect.y - pad, width: rect.width + 2 * pad, height: rect.height + 2 * pad },
  })
  if (state === "active") await page.mouse.up()
  if (state === "open") {
    await page.keyboard.press("Escape")
    await page.locator(entry.popup).first().waitFor({ state: "hidden" })
    // Base UI keeps the page scroll locked until the exit animation ends; the next entry scrolls the page.
    await page.waitForFunction(() => getComputedStyle(document.body).overflow !== "hidden")
  }
  writeFileSync(join(out, `${name}.app.png`), appPng)
  const row = { name, specimen: entry.specimen, state, app: { width: rect.width + 2 * pad, height: rect.height + 2 * pad }, note: entry.note }
  const app = await raw(appPng)
  row.app.colours = dominant(app)
  if (!entry.figma) {
    row.figma = null // no Figma reference for this state; the note says what it was derived from
    return row
  }
  const { file, x, y, w, h } = entry.figma
  // Renders made with contentsOnly have a transparent frame; Figma shows it on white.
  const figmaPng = await sharp(join(figmaDir, file))
    .flatten({ background: entry.flatten ?? "#ffffff" })
    .extract({ left: x - pad, top: y - pad, width: w + 2 * pad, height: h + 2 * pad })
    .png()
    .toBuffer()
  writeFileSync(join(out, `${name}.figma.png`), figmaPng)
  const figma = await raw(figmaPng)
  const measured = measure(figma, app)
  row.figma = { width: figma.width, height: figma.height, colours: dominant(figma), source: file }
  row.dw = measured.dw
  row.dh = measured.dh
  row.coverage = Number(measured.coverage.toFixed(3))
  row.differingPixels = differingShare(app, figma)
  row.verdict = evaluate(entry.accept, measured)
  const gap = 16
  const pair = await sharp({
    create: { width: app.width + figma.width + gap * 3, height: Math.max(app.height, figma.height) + gap * 2, channels: 4, background: "#d4d4d4" },
  })
    .composite([
      { input: figmaPng, left: gap, top: gap },
      { input: appPng, left: figma.width + gap * 2, top: gap },
    ])
    .png()
    .toBuffer()
  writeFileSync(join(out, `${name}.pair.png`), pair) // left: Figma, right: app
  return row
}

const browser = await chromium.launch()
const report = []
let coverageResult = { uncovered: [], stale: [] }
for (const viewport of [{ width: 1440, height: 900 }]) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 })
  const open = async () => {
    await page.goto(`${base}/ui-preview`)
    await page.evaluate(() => document.fonts.ready)
  }
  await open()
  for (const entry of manifest) {
    const state = entry.state ?? "default"
    const name = entry.name ?? `${entry.specimen.replaceAll("/", "__")}--${state}`
    try {
      report.push(await compareEntry(page, entry, state, name))
    } catch (error) {
      report.push({ name, specimen: entry.specimen, state, error: String(error?.message ?? error).split("\n")[0] })
      await open() // leave no open popup, hover or scroll lock behind for the next entry
    }
  }
  // Independent of the filter: it compares the specimens on the page with the whole manifest.
  const onPage = await page.$$eval("[data-specimen]", (elements) => elements.map((element) => element.getAttribute("data-specimen")))
  coverageResult = checkCoverage(onPage, allEntries, notCompared)
  await page.close()
}
await browser.close()

let failures = 0
for (const row of report) {
  if (row.error) {
    failures++
    console.log(`ERR  ${row.name}: ${row.error}`)
  } else if (!row.figma) {
    console.log(`n/a  ${row.name}  ${row.app.width}×${row.app.height}  ${row.app.colours.join(" ")}  (no Figma reference: ${row.note})`)
  } else {
    const tag = { pass: "ok  ", accepted: "ACC ", fail: "FAIL" }[row.verdict.status]
    if (row.verdict.status === "fail") failures++
    console.log(
      `${tag} ${row.name}  app ${row.app.width}×${row.app.height} ${row.app.colours.join(" ")} | figma ${row.figma.width}×${row.figma.height} ${row.figma.colours.join(" ")} | Δ ${signed(row.dw)}×${signed(row.dh)} px | colours ${Math.round(row.coverage * 100)}% | diff ${row.differingPixels}%`,
    )
    for (const text of row.verdict.problems) console.log(`       problem:  ${text}`)
    for (const text of row.verdict.accepted) console.log(`       accepted: ${text}`)
  }
}
for (const id of coverageResult.uncovered) {
  failures++
  console.log(`FAIL specimen ${id}: on the page but neither in manifest.json nor in not-compared.json`)
}
for (const id of coverageResult.stale) {
  failures++
  console.log(`FAIL not-compared.json lists ${id}, which is not on the page any more`)
}
if (filter !== "") console.log(`filter "${filter}": only the matching manifest entries were compared`)
const compared = report.filter((row) => row.verdict)
const count = (status) => compared.filter((row) => row.verdict.status === status).length
console.log(
  `\n${compared.length} compared with Figma (${count("pass")} within tolerance, ${count("accepted")} accepted exceptions, ${count("fail")} failed), ` +
    `${report.filter((row) => row.figma === null).length} without a Figma reference, ${report.filter((row) => row.error).length} errors` +
    `, ${coverageResult.uncovered.length} uncovered specimens, ${coverageResult.stale.length} stale not-compared lines`,
)
writeFileSync(join(out, "report.json"), JSON.stringify(report, null, 2))
process.exitCode = failures ? 1 : 0
