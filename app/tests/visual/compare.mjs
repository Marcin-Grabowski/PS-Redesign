// Pure logic of the Visual QA runner (tests/visual/run.mjs), kept apart so that it is unit-tested
// (tests/unit/visual/compare.test.ts). No browser and no sharp here: images are plain RGBA pixel arrays.

/**
 * Hard tolerances of the comparison with the Figma renders (docs/plans/2026-12-03-frontend-etap-2.md, "Porównanie z Figmą"):
 * height ±1 px, width ±2 px (Inter text measures a little differently in the browser than in Figma), and at least 90 % of the
 * Figma image surface (colours covering ≥ 2 % each) found again in the app image. `match`: how close (px) a measured
 * deviation has to be to the one declared in an accepted exception.
 */
export const TOLERANCE = { height: 1, width: 2, coverage: 0.9, match: 1 }

/** @typedef {{ data: Uint8Array | Uint8ClampedArray, width: number, height: number }} Raw  RGBA pixels, 4 bytes each */

const hex = (rgb) => "#" + rgb.map((v) => v.toString(16).padStart(2, "0")).join("")

/** Exact colours of an image with their share of its surface. */
function palette(raw) {
  const counts = new Map()
  const total = raw.width * raw.height
  for (let i = 0; i < raw.data.length; i += 4) {
    const key = (raw.data[i] << 16) | (raw.data[i + 1] << 8) | raw.data[i + 2]
    counts.set(key, (counts.get(key) ?? 0) + 1)
  }
  return [...counts.entries()].map(([key, n]) => ({ rgb: [(key >> 16) & 255, (key >> 8) & 255, key & 255], share: n / total }))
}

const close = (a, b, t = 6) => a.every((v, i) => Math.abs(v - b[i]) <= t)

/**
 * Share of the Figma image surface (only colours that cover at least 2 % each) that the app image has a counterpart for
 * (a colour within 6 per channel covering at least 0.5 %). It sees fills and large areas; details below 2 % of the surface
 * (a checkbox mark, a 2 px underline, a 10 % shadow) are not visible to it, so those are asserted as computed styles in e2e.
 * @param {Raw} figma
 * @param {Raw} app
 */
export function coverage(figma, app) {
  const significant = palette(figma).filter((c) => c.share >= 0.02)
  const total = significant.reduce((sum, c) => sum + c.share, 0)
  if (total === 0) return 1
  const present = palette(app).filter((c) => c.share >= 0.005)
  const hit = significant.filter((c) => present.some((p) => close(p.rgb, c.rgb))).reduce((sum, c) => sum + c.share, 0)
  return hit / total
}

/**
 * What the runner measures for one comparison: size difference (app − Figma) and colour coverage.
 * @param {Raw} figma
 * @param {Raw} app
 */
export function measure(figma, app) {
  return { dw: app.width - figma.width, dh: app.height - figma.height, coverage: coverage(figma, app) }
}

/** The two most frequent colours: in a flat component the fill and the text or border (information, not a gate). */
export function dominant(raw) {
  return palette(raw)
    .sort((a, b) => b.share - a.share)
    .slice(0, 2)
    .map((c) => hex(c.rgb))
}

/** Share of pixels whose colour differs by more than 48 per channel (information: renderers differ in anti-aliasing). */
export function differingShare(a, b) {
  const width = Math.min(a.width, b.width)
  const height = Math.min(a.height, b.height)
  let differing = 0
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * a.width + x) * 4
      const j = (y * b.width + x) * 4
      const delta = Math.max(Math.abs(a.data[i] - b.data[j]), Math.abs(a.data[i + 1] - b.data[j + 1]), Math.abs(a.data[i + 2] - b.data[j + 2]))
      if (delta > 48) differing++
    }
  }
  return Number(((differing / (width * height)) * 100).toFixed(1))
}

const signed = (n) => (n > 0 ? `+${n}` : `${n}`)
const percent = (share) => `${Math.round(share * 100)}%`

function axis(name, deviation, tolerance, declared) {
  const inside = Math.abs(deviation) <= tolerance
  if (!declared) return inside ? {} : { problem: `${name} ${signed(deviation)} px is outside ±${tolerance} px` }
  if (!declared.reason?.trim()) return { problem: `${name}: the accepted exception gives no reason` }
  if (inside) return { problem: `${name}: stale exception (the deviation ${signed(deviation)} px is inside ±${tolerance} px); remove it from the manifest` }
  if (Math.abs(deviation - declared.delta) <= TOLERANCE.match) return { accepted: `${name} ${signed(deviation)} px: ${declared.reason}` }
  return { problem: `${name} ${signed(deviation)} px differs from the accepted ${signed(declared.delta)} px (${declared.reason})` }
}

/**
 * Verdict for one comparison. `accept` is the entry's explicit list of accepted deviations:
 *   { height?: { delta, reason }, width?: { delta, reason }, colour?: { min, reason } }
 * An exception only holds while the measured deviation is the declared one, so a new regression cannot hide behind it,
 * and it fails as stale once the deviation is gone, so it cannot outlive its reason.
 * @param {{ height?: { delta: number, reason: string }, width?: { delta: number, reason: string }, colour?: { min: number, reason: string } } | undefined} accept
 * @param {{ dw: number, dh: number, coverage: number }} measured
 * @returns {{ status: "pass" | "accepted" | "fail", problems: string[], accepted: string[] }}
 */
export function evaluate(accept, measured) {
  const found = [
    axis("height", measured.dh, TOLERANCE.height, accept?.height),
    axis("width", measured.dw, TOLERANCE.width, accept?.width),
  ]
  const declared = accept?.colour
  const enough = measured.coverage >= TOLERANCE.coverage
  if (!declared) {
    if (!enough) found.push({ problem: `colour coverage ${percent(measured.coverage)} is below ${percent(TOLERANCE.coverage)}` })
  } else if (!declared.reason?.trim()) {
    found.push({ problem: "colour: the accepted exception gives no reason" })
  } else if (enough) {
    found.push({ problem: `colour: stale exception (coverage ${percent(measured.coverage)} reaches ${percent(TOLERANCE.coverage)}); remove it from the manifest` })
  } else if (measured.coverage >= declared.min) {
    found.push({ accepted: `colour coverage ${percent(measured.coverage)} (accepted from ${percent(declared.min)}): ${declared.reason}` })
  } else {
    found.push({ problem: `colour coverage ${percent(measured.coverage)} is below the accepted minimum ${percent(declared.min)} (${declared.reason})` })
  }
  const problems = found.flatMap((f) => (f.problem ? [f.problem] : []))
  const accepted = found.flatMap((f) => (f.accepted ? [f.accepted] : []))
  return { status: problems.length ? "fail" : accepted.length ? "accepted" : "pass", problems, accepted }
}

/**
 * Every specimen of the preview has to be compared (a manifest entry, with or without a Figma reference) or be listed with a
 * reason as not compared, and no "not compared" line may name a specimen that is gone.
 * @param {string[]} onPage  data-specimen ids found in /ui-preview
 * @param {{ specimen: string }[]} entries  manifest entries
 * @param {{ reason: string, specimens: string[] }[]} notCompared  tests/visual/not-compared.json
 */
export function checkCoverage(onPage, entries, notCompared) {
  for (const group of notCompared) {
    if (!group.reason?.trim()) throw new Error(`not-compared specimens without a reason: ${group.specimens.join(", ")}`)
  }
  const compared = new Set(entries.map((entry) => entry.specimen))
  const explicit = new Set(notCompared.flatMap((group) => group.specimens))
  const present = new Set(onPage)
  return {
    uncovered: onPage.filter((id) => !compared.has(id) && !explicit.has(id)),
    stale: [...explicit].filter((id) => !present.has(id)),
  }
}
