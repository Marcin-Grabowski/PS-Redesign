// Run after a normal `next build` (npm run test:build): the component preview must not be in the output.
import { existsSync, readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"

const appDir = join(process.cwd(), ".next", "server", "app")
if (!existsSync(appDir)) {
  console.error("No build output in .next/server/app; run `next build` first.")
  process.exit(1)
}
const entries = readdirSync(appDir, { recursive: true }).map(String)
const hits = entries.filter((entry) => entry.includes("ui-preview"))
const manifest = join(process.cwd(), ".next", "app-path-routes-manifest.json")
const routes = existsSync(manifest) ? Object.values(JSON.parse(readFileSync(manifest, "utf8"))) : []
const routeHits = routes.filter((route) => String(route).includes("ui-preview"))
if (hits.length || routeHits.length) {
  console.error("Component preview found in a normal build:", [...hits, ...routeHits].join(", "))
  process.exit(1)
}
console.log(`OK: no component preview in the build (${routes.length} routes checked)`)
