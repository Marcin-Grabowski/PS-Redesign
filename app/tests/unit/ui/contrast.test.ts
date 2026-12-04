// @vitest-environment node
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"

// Contrast of the colour pairs the components actually bind (from each Figma variant's variable bindings), computed from the
// generated tokens in every mode (Mobile, then the media blocks: a colour can differ per mode, e.g. primary-inverse hover).
import { contrastRatio, parseModes } from "./contrast-modes"

const modes = parseModes(readFileSync(join(process.cwd(), "app/tokens.css"), "utf8"))

const WHITE = "--color-bg-background"
// Dark surfaces sit on bg/gradient; its lightest stop is the worst case for light content.
const GRADIENT_LIGHTEST = "--color-gradient-start"

const TEXT: [string, string, string, string?][] = [
  ["Button primary", "--component-button-primary-text-default", "--component-button-primary-bg-default"],
  ["Button primary hover", "--component-button-primary-text-default", "--component-button-primary-bg-hover"],
  ["Button primary active", "--component-button-primary-text-default", "--component-button-primary-bg-active"],
  ["Button primary dark", "--component-button-primary-inverse-text-default", "--component-button-primary-inverse-bg-default"],
  ["Button primary dark hover", "--component-button-primary-inverse-text-default", "--component-button-primary-inverse-bg-hover"],
  ["Button primary dark active", "--component-button-primary-inverse-text-default", "--component-button-primary-inverse-bg-active"],
  ["Button secondary", "--component-button-secondary-content-default", WHITE],
  ["Button secondary hover", "--component-button-secondary-text-hover", "--component-button-secondary-bg-hover"],
  ["Button secondary active", "--component-button-secondary-text-hover", "--component-button-secondary-bg-active"],
  ["Button secondary dark", "--component-button-secondary-inverse-content-default", GRADIENT_LIGHTEST],
  ["Button secondary dark hover", "--component-button-secondary-inverse-text-hover", "--component-button-secondary-inverse-bg-hover"],
  ["Button ghost", "--component-button-ghost-text-default", WHITE],
  ["Button ghost hover", "--component-button-ghost-text-default", "--component-button-ghost-bg-hover"],
  ["Button ghost active", "--component-button-ghost-text-active", "--component-button-ghost-bg-active"],
  ["Button ghost dark", "--component-button-ghost-inverse-text-default", GRADIENT_LIGHTEST],
  ["Button ghost dark hover", "--component-button-ghost-inverse-text-default", "--component-button-ghost-inverse-bg-hover", GRADIENT_LIGHTEST],
  ["Card on gradient", "--color-text-inverse", "--color-bg-on-gradient", GRADIENT_LIGHTEST],
  ["Accordion dark hover", "--color-text-inverse", "--color-bg-on-gradient-hover", GRADIENT_LIGHTEST],
  ["Card grey", "--foreground", "--color-bg-card"],
  ["Field placeholder", "--muted-foreground", WHITE],
  ["Field error text", "--destructive", WHITE],
  ["Link primary", "--color-text-link", WHITE],
  ["Link primary hover", "--color-text-link-hover", WHITE],
  ["Link secondary", "--component-link-secondary-default", WHITE],
  ["Link secondary hover", "--component-link-secondary-hover", WHITE],
  ["Badge white ghost on gradient", "--badge-white-foreground", GRADIENT_LIGHTEST],
  ["Badge white default", "--badge-white-accent-foreground", "--badge-white-accent"],
  ["Badge white secondary", "--badge-white-accent-foreground", "--badge-white"],
  ["Badge destructive", "--badge-destructive-foreground", "--badge-destructive"],
]
for (const color of ["important", "info", "neutral"]) {
  TEXT.push([`Badge ${color} default`, `--badge-${color}-accent-foreground`, `--badge-${color}-accent`])
  TEXT.push([`Badge ${color} secondary`, `--badge-${color}-foreground`, `--badge-${color}`])
  TEXT.push([`Badge ${color} outline/ghost`, `--badge-${color}-foreground`, WHITE])
}
for (const cat of ["web", "3d", "dtp", "marketing"]) {
  TEXT.push([`Badge ${cat} default`, `--cat-${cat}-accent-foreground`, `--cat-${cat}-accent`])
  TEXT.push([`Badge ${cat} secondary`, `--cat-${cat}-foreground`, `--cat-${cat}`])
  TEXT.push([`Badge ${cat} outline/ghost`, `--cat-${cat}-foreground`, WHITE])
}

const NON_TEXT: [string, string, string, string?][] = [
  ["Field border", "--component-input-border", WHITE],
  ["Field border error", "--color-border-error", WHITE],
  ["Checkbox checked border and mark", "--component-input-control-checked", WHITE],
  ["Focus ring", "--ring", WHITE],
  ["Focus ring dark", "--ring-inverse", GRADIENT_LIGHTEST],
  ["Rating star", "--component-rating-fill", WHITE],
  ["Rating empty star", "--component-rating-empty", WHITE],
]

// Known exception (Figma proposal, spec ch. 9 pt 11): the empty star of Rating is the Figma token component/rating/empty and
// stays below 3:1. Rating therefore shows its score as text by default whenever a star is empty (rating.test.tsx). The test
// below fails once the token reaches 3:1, so the exception does not outlive its reason.
const EXCEPTIONS = ["Rating empty star"]

describe.each(modes)("contrast of bound colour pairs, mode $name (WCAG 2.2 AA)", ({ vars }) => {
  it.each(TEXT)("%s: text ≥ 4.5:1", (_, fg, bg, base) => {
    expect(contrastRatio(vars, fg, bg, base)).toBeGreaterThanOrEqual(4.5)
  })

  it.each(NON_TEXT.filter(([name]) => !EXCEPTIONS.includes(name)))("%s: graphic ≥ 3:1", (_, fg, bg, base) => {
    expect(contrastRatio(vars, fg, bg, base)).toBeGreaterThanOrEqual(3)
  })

  it.each(NON_TEXT.filter(([name]) => EXCEPTIONS.includes(name)))("%s: stays a documented exception (< 3:1)", (_, fg, bg, base) => {
    expect(contrastRatio(vars, fg, bg, base)).toBeLessThan(3)
  })

  it("keeps the Figma white/fg on white/bg pair (1.26:1) out of every Badge variant (D10)", () => {
    expect(contrastRatio(vars, "--badge-white-foreground", "--badge-white")).toBeLessThan(1.5)
  })
})
