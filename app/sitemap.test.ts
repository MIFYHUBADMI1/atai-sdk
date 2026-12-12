import { describe, expect, it } from "vitest"
import robots from "@/app/robots"
import sitemap from "@/app/sitemap"
import { SDK_FEATURES } from "@/lib/sdk-content"
import { SDK_SITE } from "@/lib/sdk-links"

describe("crawler files", () => {
  it("lists the landing, the index and every feature", () => {
    const urls = sitemap().map((entry) => entry.url)
    expect(urls).toContain(SDK_SITE)
    expect(urls).toContain(`${SDK_SITE}/features`)
    for (const feature of SDK_FEATURES) expect(urls).toContain(`${SDK_SITE}/features/${feature.slug}`)
  })

  it("points robots at the SDK sitemap", () => {
    const result = robots()
    expect(result.sitemap).toBe(`${SDK_SITE}/sitemap.xml`)
    expect(result.host).toBe(SDK_SITE)
  })
})
