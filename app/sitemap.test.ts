import { describe, expect, it } from "vitest"
import robots from "@/app/robots"
import sitemap from "@/app/sitemap"
import { SDK_FEATURES } from "@/lib/sdk-content"
import { SDK_SITE } from "@/lib/sdk-links"

describe("crawler files", () => {
  it("lists the landing, the index, every feature and the trust pages", () => {
    const urls = sitemap().map((entry) => entry.url)
    expect(urls).toContain(SDK_SITE)
    expect(urls).toContain(`${SDK_SITE}/features`)
    expect(urls).toContain(`${SDK_SITE}/faq`)
    expect(urls).toContain(`${SDK_SITE}/security`)
    expect(urls).toContain(`${SDK_SITE}/changelog`)
    for (const feature of SDK_FEATURES) expect(urls).toContain(`${SDK_SITE}/features/${feature.slug}`)
  })

  it("points robots at the SDK sitemap", () => {
    const result = robots()
    expect(result.sitemap).toBe(`${SDK_SITE}/sitemap.xml`)
    expect(result.host).toBe(SDK_SITE)
  })

  it("does not block Next.js assets", () => {
    const result = robots()
    const rules = Array.isArray(result.rules) ? result.rules : [result.rules]
    for (const rule of rules) {
      const disallow = rule.disallow
      const list = Array.isArray(disallow) ? disallow : disallow ? [disallow] : []
      expect(list).not.toContain("/_next/")
    }
  })
})
