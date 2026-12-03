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

  // dark: classes in components/ui are inert (@custom-variant dark in globals.css; e2e checks OS dark mode).
  it("has no dark mode outside shadcn primitives", () => {
    const offenders = all.filter((f) => !f.startsWith("components/ui/") && /\bdark:[\w[(-]|\.dark\b|next-themes/.test(read(f)))
    expect(offenders).toEqual([])
  })
})
