import { createCn } from "cn/config"

// Text roles from Figma (app/app/tokens.css, @theme inline). tests/unit/lib/cn.test.ts checks this list against the tokens.
const TEXT_ROLES = ["h1", "h2", "h3", "h4", "subtitle", "body-md", "body-sm", "caption"]

/**
 * Merge class names like clsx + tailwind-merge, aware of the utilities generated from Figma tokens:
 * without this, text-h2 counts as a text colour and cn("text-h2", "text-foreground") drops the size.
 * Every component imports cn from here (rule in tests/unit/source-rules.test.ts).
 */
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [{ text: TEXT_ROLES }],
      "bg-image": [{ bg: ["brand-gradient"] }],
      "max-w": [{ "max-w": ["site"] }],
    },
  },
})
