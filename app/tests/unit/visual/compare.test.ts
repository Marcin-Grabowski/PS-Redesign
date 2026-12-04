// @vitest-environment node
import { describe, expect, it } from "vitest"
import { checkCoverage, coverage, evaluate, measure, TOLERANCE } from "../../visual/compare.mjs"

// A flat RGBA image of one colour, optionally with a rectangle of another colour.
function image(width: number, height: number, fill: [number, number, number], patch?: { x: number; y: number; w: number; h: number; colour: [number, number, number] }) {
  const data = new Uint8Array(width * height * 4)
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const inside = patch && x >= patch.x && x < patch.x + patch.w && y >= patch.y && y < patch.y + patch.h
      const [r, g, b] = inside ? patch.colour : fill
      data.set([r, g, b, 255], (y * width + x) * 4)
    }
  }
  return { data, width, height }
}

const WHITE: [number, number, number] = [255, 255, 255]
const MAGENTA: [number, number, number] = [176, 64, 144]
const TEAL: [number, number, number] = [0, 132, 147]

describe("Visual QA tolerances (docs/plans/2026-12-03-frontend-etap-2.md, Porównanie z Figmą)", () => {
  it("are height ±1 px, width ±2 px (font metrics) and 90% of the Figma colour surface", () => {
    expect(TOLERANCE).toMatchObject({ height: 1, width: 2, coverage: 0.9 })
  })
})

describe("measure", () => {
  it("reports the size difference (app − Figma) and the colour coverage", () => {
    const figma = image(100, 40, MAGENTA)
    const app = image(102, 48, MAGENTA)
    expect(measure(figma, app)).toEqual({ dw: 2, dh: 8, coverage: 1 })
  })
})

describe("coverage: the share of the Figma image surface (colours of at least 2% each) that the app image has a counterpart for", () => {
  it("is 1 for the same colours and 0 for a different fill", () => {
    expect(coverage(image(50, 20, MAGENTA), image(50, 20, MAGENTA))).toBe(1)
    expect(coverage(image(50, 20, MAGENTA), image(50, 20, TEAL))).toBe(0)
  })

  it("weights colours by area: half the surface in another colour is 0.5", () => {
    const figma = image(40, 20, WHITE, { x: 0, y: 0, w: 20, h: 20, colour: MAGENTA })
    const app = image(40, 20, WHITE, { x: 0, y: 0, w: 20, h: 20, colour: TEAL })
    expect(coverage(figma, app)).toBeCloseTo(0.5, 5)
  })

  it("ignores colours below 2% of the surface (small details are covered by computed-style tests, not here)", () => {
    // 10 of 1000 pixels = 1%
    const figma = image(50, 20, WHITE, { x: 0, y: 0, w: 10, h: 1, colour: MAGENTA })
    expect(coverage(figma, image(50, 20, WHITE))).toBe(1)
  })
})

describe("evaluate: tolerances, accepted exceptions and stale exceptions", () => {
  const ok = { dw: 0, dh: 0, coverage: 1 }

  it("passes a comparison inside the tolerances", () => {
    expect(evaluate(undefined, { dw: -2, dh: 1, coverage: 0.95 })).toEqual({ status: "pass", problems: [], accepted: [] })
  })

  it("fails a height or width outside the tolerance", () => {
    expect(evaluate(undefined, { ...ok, dh: 8 })).toMatchObject({ status: "fail", problems: [expect.stringContaining("height")] })
    expect(evaluate(undefined, { ...ok, dh: -2 }).status).toBe("fail")
    expect(evaluate(undefined, { ...ok, dw: 3 })).toMatchObject({ status: "fail", problems: [expect.stringContaining("width")] })
  })

  it("fails a colour coverage below 90%", () => {
    expect(evaluate(undefined, { ...ok, coverage: 0.74 })).toMatchObject({ status: "fail", problems: [expect.stringContaining("colour")] })
  })

  it("accepts a declared exception with a reason, as long as the deviation is the declared one (±1 px)", () => {
    const accept = { height: { delta: 8, reason: "D1: trigger 40 px instead of 32 px" } }
    expect(evaluate(accept, { ...ok, dh: 8 })).toMatchObject({ status: "accepted", problems: [], accepted: [expect.stringContaining("D1")] })
    expect(evaluate(accept, { ...ok, dh: 9 }).status).toBe("accepted")
  })

  it("fails when the deviation is no longer the one that was accepted: a new regression hides behind the exception", () => {
    const accept = { height: { delta: 8, reason: "D1" } }
    expect(evaluate(accept, { ...ok, dh: 12 })).toMatchObject({ status: "fail", problems: [expect.stringContaining("accepted")] })
  })

  it("fails a stale exception: the deviation is gone, so the exception has to be removed", () => {
    const accept = { height: { delta: 8, reason: "D1" } }
    expect(evaluate(accept, ok)).toMatchObject({ status: "fail", problems: [expect.stringContaining("stale")] })
  })

  it("fails an exception that gives no reason", () => {
    expect(evaluate({ height: { delta: 8, reason: "" } }, { ...ok, dh: 8 }).status).toBe("fail")
  })

  it("accepts a lower colour coverage only down to the declared minimum", () => {
    const accept = { colour: { min: 0.7, reason: "D1: disabled trigger is 40 px" } }
    expect(evaluate(accept, { ...ok, coverage: 0.74 }).status).toBe("accepted")
    expect(evaluate(accept, { ...ok, coverage: 0.6 }).status).toBe("fail")
  })
})

describe("checkCoverage: every preview specimen is compared or explicitly not compared", () => {
  const entries = [{ specimen: "button/primary/light" }, { specimen: "button/primary/light" }, { specimen: "badge/default" }]
  const notCompared = [{ reason: "no Figma set", specimens: ["dialog/trigger"] }]

  it("passes when every specimen is covered and nothing is stale", () => {
    expect(checkCoverage(["button/primary/light", "badge/default", "dialog/trigger"], entries, notCompared)).toEqual({ uncovered: [], stale: [] })
  })

  it("lists specimens with neither a manifest entry nor a reason, and not-compared entries that no longer exist", () => {
    expect(checkCoverage(["button/primary/light", "badge/default", "separator/vertical"], entries, notCompared)).toEqual({
      uncovered: ["separator/vertical"],
      stale: ["dialog/trigger"],
    })
  })

  it("rejects a not-compared group without a reason", () => {
    expect(() => checkCoverage([], [], [{ reason: "", specimens: ["x"] }])).toThrow(/reason/)
  })
})
