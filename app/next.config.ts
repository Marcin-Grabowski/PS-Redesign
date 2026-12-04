import type { NextConfig } from "next"

// The component preview (app/ui-preview/page.preview.tsx) is a test-only view. Its file extension is a page
// extension only when PS_UI_PREVIEW=1 (set by playwright.config.ts), so a normal build has no such route.
// tests/build/no-preview.mjs checks the build output.
const previewExtensions = process.env.PS_UI_PREVIEW === "1" ? ["preview.tsx"] : []

const nextConfig: NextConfig = {
  pageExtensions: ["tsx", "ts", "jsx", "js", ...previewExtensions],
}

export default nextConfig
