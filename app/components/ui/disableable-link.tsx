import type { ComponentProps } from "react"
import Link from "next/link"

// Props that only the router understands: a placeholder <a> must not receive them, and it must not run a click handler.
const ROUTER_ONLY = new Set([
  "href",
  "as",
  "replace",
  "scroll",
  "shallow",
  "passHref",
  "prefetch",
  "locale",
  "legacyBehavior",
  "onNavigate",
  "transitionTypes",
  "onClick",
])

/**
 * next/link that can be disabled safely (Figma Link and Button, state=disabled).
 *
 * With `aria-disabled` it renders the HTML placeholder link: an `<a>` without `href` and with `role="link"`. It cannot
 * be followed or activated with Enter, it is not in the tab order, and screen readers still announce a disabled link.
 * `aria-disabled` with `pointer-events: none` alone only stopped the mouse: a focused link still followed its href.
 */
function DisableableLink(props: ComponentProps<typeof Link>) {
  const disabled = props["aria-disabled"] === true || props["aria-disabled"] === "true"
  if (!disabled) return <Link {...props} />
  const anchor = Object.fromEntries(Object.entries(props).filter(([name]) => !ROUTER_ONLY.has(name)))
  return <a role="link" {...(anchor as ComponentProps<"a">)} />
}

export { DisableableLink }
