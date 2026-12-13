import { afterEach, describe, expect, it, vi } from "vitest"
import { trackConversion, trackEvent } from "@/lib/analytics"

afterEach(() => {
  delete (globalThis as { window?: unknown }).window
})

describe("analytics helpers", () => {
  it("does nothing without a browser", () => {
    expect(() => trackEvent("code_copied", { snippet: "app.ts" })).not.toThrow()
    expect(() => trackConversion("signup_started")).not.toThrow()
  })

  it("forwards to the snippet queue", () => {
    const track = vi.fn()
    const conversion = vi.fn()
    ;(globalThis as { window?: unknown }).window = { ataiAnalytics: { track, conversion } }

    trackEvent("code_copied", { snippet: "app.ts" })
    trackConversion("signup_started", { surface: "hero" })

    expect(track).toHaveBeenCalledWith("code_copied", { snippet: "app.ts" })
    expect(conversion).toHaveBeenCalledWith("signup_started", { surface: "hero" }, undefined)
  })
})
