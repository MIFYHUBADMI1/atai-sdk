import { existsSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"
import {
  SDK_CAPABILITY_COUNT,
  SDK_FAQ,
  SDK_FEATURES,
  SDK_NAV,
  SDK_RELEASES,
  SDK_RELEASE_COUNT,
  SDK_RESOURCES,
  SDK_STATS,
  SDK_VERSION,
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

  it("uses truthful release and capability stats", () => {
    expect(SDK_CAPABILITY_COUNT).toBe(SDK_FEATURES.length)
    expect(SDK_RELEASES[0].version).toBe(SDK_VERSION)
    expect(SDK_RELEASE_COUNT).toBe(SDK_RELEASES.length)
    expect(SDK_STATS[0]).toMatchObject({ value: SDK_RELEASE_COUNT, label: "published releases" })
    expect(SDK_STATS.some((stat) => /download/i.test(stat.label))).toBe(false)
  })

  it("ships every dashboard screenshot with alt text", () => {
    for (const feature of SDK_FEATURES) {
      for (const shot of feature.dashboard?.shots ?? []) {
        expect(existsSync(join(process.cwd(), "public", shot.src)), shot.src).toBe(true)
        expect(shot.alt.length).toBeGreaterThan(20)
        expect(shot.width).toBeGreaterThan(0)
        expect(shot.height).toBeGreaterThan(0)
      }
    }
  })

  it("has a full FAQ and valid resources", () => {
    expect(SDK_FAQ.length).toBeGreaterThanOrEqual(6)
    const hrefs = SDK_RESOURCES.map((resource) => resource.href)
    for (const href of hrefs) {
      expect(href.startsWith("https://atai.ink/") || href.startsWith("https://github.com/") || href.startsWith("/")).toBe(true)
    }
    for (const path of ["/docs/runtime-api", "/sdk", "/resources", "/blog", "/developers/playground", "/pricing"]) {
      expect(hrefs).toContain(`https://atai.ink${path}`)
    }
    expect(hrefs).not.toContain("https://atai.ink/sdk/reference")
    expect(SDK_FAQ.find((item) => item.question.includes("full API reference"))?.answer).toContain("atai.ink/sdk")
  })

  it("only links /features relatively in the nav", () => {
    for (const item of SDK_NAV) {
      expect(item.href === "/features" || item.href.startsWith("https://atai.ink/")).toBe(true)
    }
    expect(SDK_NAV.find((item) => item.label === "API reference")?.href).toBe("https://atai.ink/sdk#rest-endpoints")
  })
})
