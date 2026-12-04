import { defineConfig, devices } from "@playwright/test"

const PORT = 3100
const baseURL = `http://localhost:${PORT}`

// Widths from the front-end plan: Figma Mobile 390, tablet without a mockup
// (768), the first Desktop width (1024) and Figma Desktop 1440.
const viewports = {
  mobile: { width: 390, height: 844 },
  tablet: { width: 768, height: 1024 },
  laptop: { width: 1024, height: 768 },
  desktop: { width: 1440, height: 900 },
} as const

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL,
    locale: "pl-PL",
    trace: "retain-on-failure",
  },
  projects: Object.entries(viewports).map(([name, viewport]) => ({
    name,
    use: { ...devices["Desktop Chrome"], viewport },
  })),
  // Tests run against a fresh production build. PS_UI_PREVIEW=1 adds the test-only component preview
  // (/ui-preview); a build without it is checked by `npm run test:build`.
  // Never reuse a server already on the port: it may serve stale code.
  webServer: {
    command: `npm run build && npm run start -- --port ${PORT}`,
    env: { PS_UI_PREVIEW: "1" },
    url: baseURL,
    reuseExistingServer: false,
    timeout: 240_000,
  },
})
