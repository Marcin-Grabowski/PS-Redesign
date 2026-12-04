// Helpers for contrast.test.ts: the generated tokens (app/tokens.css) hold the Mobile values in the first :root block and, in
// `@media (width >= …)` blocks, only what differs on larger screens (Figma modes Mobile and Desktop). A pair has to be
// checked in every mode, because a colour can differ per mode (component/button/primary-inverse/bg-hover does).

export type Mode = { name: string; vars: Map<string, string> }

function parseVars(block: string, keepFirst: boolean): Map<string, string> {
  const vars = new Map<string, string>()
  for (const [, name, value] of block.matchAll(/(--[\w-]+):\s*([^;{}]+);/g)) {
    if (!keepFirst || !vars.has(name)) vars.set(name, value.trim())
  }
  return vars
}

/** Mobile first, then one cumulative map per `@media (width >= Nrem) { :root { … } }` block, in ascending width. */
export function parseModes(css: string): Mode[] {
  const firstMedia = css.indexOf("@media")
  const mobile = parseVars(firstMedia === -1 ? css : css.slice(0, firstMedia), true)
  const blocks = [...css.matchAll(/@media \(width >= ([\d.]+)rem\)\s*\{\s*:root\s*\{([^}]*)\}\s*\}/g)]
    .map(([, rem, body]) => ({ rem: Number(rem), vars: parseVars(body, false) }))
    .sort((a, b) => a.rem - b.rem)
  const modes: Mode[] = [{ name: "Mobile", vars: mobile }]
  for (const { rem, vars } of blocks) {
    modes.push({ name: `≥ ${rem}rem`, vars: new Map([...modes[modes.length - 1].vars, ...vars]) })
  }
  return modes
}

function resolve(vars: Map<string, string>, name: string, depth = 0): string {
  const value = vars.get(name)
  if (!value) throw new Error(`unknown token ${name}`)
  const ref = value.match(/^var\((--[\w-]+)\)$/)
  return ref && depth < 10 ? resolve(vars, ref[1], depth + 1) : value
}

type Rgba = [number, number, number, number]

function rgba(hex: string): Rgba {
  const h = hex.replace("#", "")
  const n = (i: number) => parseInt(h.slice(i, i + 2), 16)
  return [n(0), n(2), n(4), h.length === 8 ? n(6) / 255 : 1]
}

// A translucent colour composited over an opaque one.
function over(top: Rgba, bottom: Rgba): Rgba {
  const a = top[3]
  return [0, 1, 2].map((i) => top[i] * a + bottom[i] * (1 - a)).concat(1) as Rgba
}

function luminance([r, g, b]: Rgba) {
  const f = (c: number) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
}

/**
 * WCAG contrast of `fg` on `bg`. With `base`, a translucent `bg` is first composited over that opaque colour.
 * The ratio is not rounded, so a value of 4.4999 does not pass a 4.5 threshold.
 */
export function contrastRatio(vars: Map<string, string>, fg: string, bg: string, base?: string): number {
  const back = base ? over(rgba(resolve(vars, bg)), rgba(resolve(vars, base))) : rgba(resolve(vars, bg))
  const front = over(rgba(resolve(vars, fg)), back)
  const [hi, lo] = [luminance(front), luminance(back)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}
