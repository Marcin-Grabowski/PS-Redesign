// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest"

async function loadConfig() {
  vi.resetModules()
  return (await import("../../next.config")).default
}

describe("next.config", () => {
  afterEach(() => vi.unstubAllEnvs())

  it("keeps the component preview out of a normal build", async () => {
    vi.stubEnv("PS_UI_PREVIEW", "")
    const config = await loadConfig()
    expect(config.pageExtensions).toEqual(["tsx", "ts", "jsx", "js"])
  })

  it("adds the preview page extension only when PS_UI_PREVIEW=1", async () => {
    vi.stubEnv("PS_UI_PREVIEW", "1")
    const config = await loadConfig()
    expect(config.pageExtensions).toContain("preview.tsx")
  })
})
