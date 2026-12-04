// @vitest-environment node
import { describe, expect, it } from "vitest"
import { contrastRatio, parseModes } from "./contrast-modes"

// The generated tokens hold Mobile values in :root and only the differences in the Tablet and Desktop media blocks.
const CSS = `
:root {
  --fg: #ffffff;
  --bg: #111111;
  --alias: var(--bg);
}
@media (width >= 48rem) {
  :root {
    --grid: 8;
  }
}
@media (width >= 64rem) {
  :root {
    --bg: #eeeeee;
  }
}
@theme inline {
  --color-x: var(--bg);
}
`

describe("parseModes reads every mode of the generated tokens", () => {
  it("returns Mobile first, then one cumulative map per media block", () => {
    const modes = parseModes(CSS)
    expect(modes.map((mode) => mode.name)).toEqual(["Mobile", "≥ 48rem", "≥ 64rem"])
    expect(modes[0].vars.get("--bg")).toBe("#111111")
    expect(modes[1].vars.get("--grid")).toBe("8")
    expect(modes[1].vars.get("--bg")).toBe("#111111")
    expect(modes[2].vars.get("--bg")).toBe("#eeeeee")
    expect(modes[2].vars.get("--fg")).toBe("#ffffff")
  })

  it("lets a Desktop override change a pair that passes on Mobile (white on #111 vs white on #eee)", () => {
    const [mobile, , desktop] = parseModes(CSS)
    expect(contrastRatio(mobile.vars, "--fg", "--alias")).toBeGreaterThan(15)
    expect(contrastRatio(desktop.vars, "--fg", "--bg")).toBeLessThan(1.2)
  })
})

describe("contrastRatio", () => {
  it("is not rounded: 4.4999 must not pass a 4.5 threshold", () => {
    // #777777 on white is 4.48:1; the ratio keeps its decimals so a threshold test sees the real value.
    const vars = new Map([
      ["--fg", "#777777"],
      ["--bg", "#ffffff"],
    ])
    const ratio = contrastRatio(vars, "--fg", "--bg")
    expect(ratio).toBeLessThan(4.5)
    expect(ratio).not.toBe(Math.round(ratio * 100) / 100)
  })
})
