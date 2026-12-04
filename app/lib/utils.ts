import type { ClassValue } from "cn"
import { createCn } from "cn/config"

// Text roles from Figma (app/app/tokens.css, @theme inline). tests/unit/lib/cn.test.ts checks this list against the tokens.
const TEXT_ROLES = ["h1", "h2", "h3", "h4", "subtitle", "body-md", "body-sm", "caption"]

const merge = createCn({
  extend: {
    classGroups: {
      "font-size": [{ text: TEXT_ROLES }],
      "bg-image": [{ bg: ["brand-gradient"] }],
      "max-w": [{ "max-w": ["site"] }],
    },
  },
})

// Base UI accepts a function of the component state wherever it accepts a class string.
type StateClass = (state: never) => string | undefined
type StateClassOf<Inputs extends readonly unknown[]> = Extract<Inputs[number], StateClass>
type CnResult<Inputs extends readonly unknown[]> = [StateClassOf<Inputs>] extends [never]
  ? string
  : string | ((state: Parameters<StateClassOf<Inputs>>[0]) => string)

/**
 * Merge class names like clsx + tailwind-merge, aware of the utilities generated from Figma tokens:
 * without this, text-h2 counts as a text colour and cn("text-h2", "text-foreground") drops the size.
 * Every component imports cn from here (rule in tests/unit/source-rules.test.ts).
 *
 * A className that is a state callback (`className={(state) => …}` on any Base UI part) is kept: with such an
 * input cn returns a callback, so Base UI resolves it with the component state and the result is merged with
 * the other classes. Without this the callback would be dropped silently.
 */
export function cn<const Inputs extends readonly (ClassValue | StateClass)[]>(...inputs: Inputs): CnResult<Inputs> {
  if (inputs.some((input) => typeof input === "function")) {
    const resolve = (state: never) =>
      merge(...inputs.map((input) => (typeof input === "function" ? input(state) : input)))
    return resolve as CnResult<Inputs>
  }
  return merge(...(inputs as readonly ClassValue[])) as CnResult<Inputs>
}
