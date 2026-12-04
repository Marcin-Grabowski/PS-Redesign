// Fails when a Tailwind class written in the source has no rule in the built CSS.
//
// Tailwind silently drops a utility it cannot resolve: a mistyped variant such as `data-ending-style:data-activation-direction=left:`
// or a utility that does not exist (`easing-[ease]`, `xs:w-4` without an `xs` breakpoint) compiles to nothing and the component
// quietly loses that style. shadcn CLI output is a common source of such classes, so this runs after `next build` (`npm run test:build`).
//
// Scope: string literals in app/, components/ and lib/ whose token has a variant prefix (`name:utility`). Plain utilities
// are not checked because a token without a variant cannot be told apart from an ordinary word.
// Limits: a rule that exists but never matches (the shadcn `data-selected:` variant only matches [data-selected="true"])
// is not detected here; such behaviour is covered by tests/e2e/ui-preview.spec.ts.
import { readdirSync, readFileSync, statSync } from "node:fs"
import { dirname, join, relative } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..")
const chunks = join(root, ".next", "static", "chunks")

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? walk(path) : [path]
  })
}

// CSS.escape: how Tailwind writes a class into a selector.
function cssEscape(value) {
  let out = ""
  for (let i = 0; i < value.length; i++) {
    const ch = value[i]
    const code = value.charCodeAt(i)
    if (code === 0) out += "�"
    else if ((code >= 1 && code <= 31) || code === 127 || (i === 0 && code >= 48 && code <= 57) || (i === 1 && code >= 48 && code <= 57 && value[0] === "-"))
      out += `\\${code.toString(16)} `
    else if (i === 0 && code === 45 && value.length === 1) out += `\\${ch}`
    else if (code >= 128 || code === 45 || code === 95 || (code >= 48 && code <= 57) || (code >= 65 && code <= 90) || (code >= 97 && code <= 122)) out += ch
    else out += `\\${ch}`
  }
  return out
}

// Splits `a:b-[x:y]:c` on the colons outside brackets and parentheses.
function segments(token) {
  const parts = []
  let depth = 0
  let current = ""
  for (const ch of token) {
    if (ch === "[" || ch === "(") depth++
    if (ch === "]" || ch === ")") depth--
    if (ch === ":" && depth === 0) {
      parts.push(current)
      current = ""
    } else current += ch
  }
  parts.push(current)
  return parts
}

// `=` is allowed in a bare variant name on purpose: `data-activation-direction=left:` is the typical invalid form.
const VARIANT = /^(?:[a-z*][a-z0-9*=-]*(?:-\[[^\]]+\])?(?:-\([^)]+\))?(?:\/[A-Za-z0-9_-]+)?|\[[^\]]+\])$/
const UTILITY = /^!?-?[a-z][a-z0-9-]*(?:-?\[[^\]]+\]|-\([^)]+\))?(?:\/[A-Za-z0-9_.%[\]-]+)?!?$/

function looksLikeVariantClass(token) {
  if (/^https?:|\/\//.test(token) || token.length > 200) return false
  const parts = segments(token)
  if (parts.length < 2) return false
  const utility = parts.at(-1)
  return parts.slice(0, -1).every((part) => VARIANT.test(part)) && UTILITY.test(utility)
}

const LITERAL = /"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`/g

function candidates(source) {
  const code = source.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "")
  const found = new Set()
  for (const literal of code.match(LITERAL) ?? []) {
    for (const token of literal.slice(1, -1).split(/\s+/)) if (looksLikeVariantClass(token)) found.add(token)
  }
  return found
}

let css = ""
try {
  css = walk(chunks)
    .filter((file) => file.endsWith(".css"))
    .map((file) => readFileSync(file, "utf8"))
    .join("\n")
} catch {
  console.error("No built CSS in .next/static/chunks: run `next build` first.")
  process.exit(2)
}

const dead = []
let checked = 0
for (const dir of ["app", "components", "lib"]) {
  for (const file of walk(join(root, dir)).filter((f) => /\.(tsx?|jsx?)$/.test(f))) {
    for (const token of candidates(readFileSync(file, "utf8"))) {
      checked++
      if (!css.includes(`.${cssEscape(token)}`)) dead.push(`${relative(root, file)}: ${token}`)
    }
  }
}

if (dead.length) {
  console.error(`${dead.length} class(es) written in the source produce no CSS (checked ${checked}):\n  ${dead.join("\n  ")}`)
  process.exit(1)
}
console.log(`dead-classes: all ${checked} variant classes in the source have CSS`)
