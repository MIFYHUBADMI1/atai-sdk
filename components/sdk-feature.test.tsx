import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import { SdkFeature } from "@/components/sdk-feature"
import { SDK_FEATURES, getSdkFeature } from "@/lib/sdk-content"

describe("SdkFeature", () => {
  const feature = getSdkFeature("payments")!
  const html = renderToStaticMarkup(<SdkFeature feature={feature} />)

  it("renders one h1 equal to the feature name", () => {
    const headings = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/g) ?? []
    expect(headings).toHaveLength(1)
    expect(headings[0]?.replace(/<[^>]+>/g, "")).toBe(feature.name)
  })

  it("shows the namespace and every operation", () => {
    expect(html).toContain(feature.namespace)
    for (const operation of feature.operations) expect(html).toContain(operation)
  })

  it("links related features, the docs and the valid reference anchor", () => {
    for (const slug of feature.related) expect(html).toContain(`href="/features/${slug}"`)
    expect(html).toContain('href="https://atai.ink/docs"')
    expect(html).toContain('href="https://atai.ink/sdk#capabilities"')
    expect(html).not.toContain("atai.ink/sdk/reference")
  })

  it("offers a markdown alternate", () => {
    expect(html).toContain(`href="/features/${feature.slug}/raw"`)
  })

  it("documents the analytics read window and filters", () => {
    const analytics = renderToStaticMarkup(<SdkFeature feature={getSdkFeature("analytics")!} />)
    expect(analytics).toContain("windowDays is 1–90")
    expect(analytics).toContain("referrerHost")
    expect(analytics).toContain("sampled")
  })

  it("shows the dashboard preview with its sample-data label and credit", () => {
    const analyticsFeature = getSdkFeature("analytics")!
    const analytics = renderToStaticMarkup(<SdkFeature feature={analyticsFeature} />)
    for (const shot of analyticsFeature.dashboard?.shots ?? []) {
      expect(analytics).toContain(`alt="${shot.alt}"`)
      expect(analytics).toContain(shot.title)
    }
    expect(analytics).toContain("Sample data")
    expect(analytics).toContain("provided by one of our first users")
  })

  it("never links flagship app routes", () => {
    expect(html).not.toContain('href="/project/')
    expect(html).not.toContain('href="/business/')
  })

  it.each(SDK_FEATURES.map((item) => item.slug))("%s renders", (slug) => {
    const markup = renderToStaticMarkup(<SdkFeature feature={getSdkFeature(slug)!} />)
    expect(markup.match(/<h1[\s>]/g)).toHaveLength(1)
  })
})
