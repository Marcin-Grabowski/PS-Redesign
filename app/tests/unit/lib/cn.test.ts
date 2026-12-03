// @vitest-environment node
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"
import { cn } from "@/lib/utils"

// Text roles that the generated tokens expose as Tailwind utilities (text-h1 …), read from the source of truth.
const tokens = readFileSync(join(process.cwd(), "app/tokens.css"), "utf8")
const roles = [...tokens.matchAll(/^\s*--text-([a-z0-9]+(?:-[a-z0-9]+)*):/gm)].map((m) => m[1])

describe("cn knows the utilities generated from Figma tokens", () => {
  it("reads the 8 Figma text roles", () => {
    expect(roles).toEqual(["h1", "h2", "h3", "h4", "subtitle", "body-md", "body-sm", "caption"])
  })

  it.each(roles)("text-%s is a font size: it replaces text-sm and survives a text colour", (role) => {
    expect(cn("text-sm", `text-${role}`)).toBe(`text-${role}`)
    expect(cn(`text-${role} font-semibold`, "text-foreground")).toBe(`text-${role} font-semibold text-foreground`)
  })

  it("bg-brand-gradient is a background image, independent of the background colour", () => {
    expect(cn("bg-brand-gradient", "bg-primary")).toBe("bg-brand-gradient bg-primary")
    expect(cn("bg-brand-gradient", "bg-none")).toBe("bg-none")
  })

  it("max-w-site is a max width", () => {
    expect(cn("max-w-site", "max-w-md")).toBe("max-w-md")
  })
})
