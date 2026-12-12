import { describe, expect, it } from "vitest"
import {
  SDK_DOWNLOADS_LABEL,
  SDK_FAQ,
  SDK_FEATURES,
  SDK_NAV,
  SDK_RESOURCES,
  SDK_STATS,
  SDK_WEEKLY_DOWNLOADS,
  getSdkFeature,
} from "@/lib/sdk-content"

describe("SDK content catalog", () => {
  it("has 12 features with unique slugs", () => {
    const slugs = SDK_FEATURES.map((feature) => feature.slug)
    expect(slugs).toHaveLength(12)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it.each(SDK_FEATURES.map((feature) => [feature.slug, feature] as const))("%s is complete", (_slug, feature) => {
    expect(feature.namespace).toMatch(/^atai\./)
    expect(feature.operations.length).toBeGreaterThan(0)
    expect(feature.code).toContain(feature.namespace)
    expect(feature.benefits).toHaveLength(3)
    expect(feature.useCases).toHaveLength(3)
    expect(feature.phases).toHaveLength(3)
    expect(feature.faq.length).toBeGreaterThanOrEqual(2)
    expect(feature.response.code.length).toBeGreaterThan(0)
    for (const slug of feature.related) {
      expect(getSdkFeature(slug), `${feature.slug} → ${slug}`).toBeDefined()
      expect(slug).not.toBe(feature.slug)
    }
  })

  it("keeps the downloads claim in one constant", () => {
    expect(SDK_WEEKLY_DOWNLOADS).toBe(50_000)
    expect(SDK_DOWNLOADS_LABEL).toBe("50,000+")
    expect(SDK_STATS[0]).toMatchObject({ value: 50_000, suffix: "+", label: "weekly npm downloads" })
  })

  it("has a full FAQ and absolute resources", () => {
    expect(SDK_FAQ.length).toBeGreaterThanOrEqual(6)
    const hrefs = SDK_RESOURCES.map((resource) => resource.href)
    for (const href of hrefs) expect(href.startsWith("https://atai.ink/")).toBe(true)
    for (const path of ["/docs/runtime-api", "/sdk/reference", "/resources", "/blog", "/developers/playground", "/pricing"]) {
      expect(hrefs).toContain(`https://atai.ink${path}`)
    }
  })

  it("only links /features relatively in the nav", () => {
    for (const item of SDK_NAV) {
      expect(item.href === "/features" || item.href.startsWith("https://atai.ink/")).toBe(true)
    }
  })
})
