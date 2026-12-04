// @vitest-environment node
import { readdirSync, readFileSync, statSync } from "node:fs"
import { join, relative } from "node:path"
import { describe, expect, it } from "vitest"

const ROOT = process.cwd()
const SOURCES = ["app", "components", "lib"]

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? files(path) : /\.(tsx?|css)$/.test(name) ? [relative(ROOT, path)] : []
  })
}

const all = SOURCES.flatMap((dir) => files(join(ROOT, dir)))
const read = (file: string) => readFileSync(join(ROOT, file), "utf8")

// Legacy files with hard-coded decorative colours, replaced in later stages of the plan.
const HEX_ALLOWED: Record<string, string> = {
  "app/tokens.css": "generated from Figma",
  "app/page.tsx": "replaced in stage 7 (Home)",
  "components/site-header.tsx": "replaced in stage 4 (Header, logo SVG)",
}

describe("source rules", () => {
  it("uses no hex colours outside the generated tokens", () => {
    const offenders = all.filter((f) => !(f in HEX_ALLOWED) && /#[0-9a-fA-F]{3,8}\b/.test(read(f)))
    expect(offenders).toEqual([])
  })

  it("imports cn only through lib/utils, which knows the token utilities", () => {
    const offenders = all.filter((f) => f !== "lib/utils.ts" && /from ["']cn(\/[a-z]+)?["']/.test(read(f)))
    expect(offenders).toEqual([])
  })

  // Stage 2: shadcn primitives restyled from Figma; no dark: classes anywhere (no dark mode, decision of 2026-12-03).
  it("has no dark mode", () => {
    const offenders = all.filter((f) => /\bdark:[\w[(-]|\.dark\b|next-themes/.test(read(f)))
    expect(offenders).toEqual([])
  })

  it("uses Material Symbols only, no lucide-react", () => {
    const offenders = all.filter((f) => /from ["']lucide-react["']/.test(read(f)))
    expect(offenders).toEqual([])
  })

  // Colours come only from Semantic tokens: the default Tailwind palette is switched off in globals.css
  // (owner decision of 2026-12-03), so a palette class would silently produce no CSS.
  it("uses no Tailwind palette colour classes", () => {
    const palette =
      /(?<![\w-])(?:[a-z]+:)*(?:bg|text|border|ring|outline|fill|stroke|from|to|via|divide|decoration|shadow|accent|caret|placeholder|inset-ring)-(?:white|black|slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)(?:-\d{2,3})?(?:\/\d+)?(?![\w-])/
    const offenders = all.filter((f) => /\.tsx?$/.test(f) && palette.test(read(f)))
    expect(offenders).toEqual([])
  })
})
