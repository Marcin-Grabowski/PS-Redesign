import { defineConfig } from "vitest/config"

// Unit tests only. Async Server Components and whole pages are covered by
// Playwright (tests/e2e), as the Next.js Vitest guide recommends.
export default defineConfig({
  // Vite 8 resolves the "@/*" alias from tsconfig.json and compiles JSX with
  // Oxc, so neither vite-tsconfig-paths nor @vitejs/plugin-react is needed.
  resolve: { tsconfigPaths: true },
  test: {
    environment: "jsdom",
    include: ["tests/unit/**/*.test.{ts,tsx}"],
    setupFiles: ["./tests/setup.ts"],
  },
})
