import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import { SdkLanding } from "@/components/sdk-landing"
import { SdkFeaturesIndex } from "@/components/sdk-features-index"
import { SDK_FEATURES } from "@/lib/sdk-content"

const RELATIVE_PLATFORM = ["/docs", "/pricing", "/blog", "/resources", "/developers", "/login", "/register", "/dashboard"]

describe("SdkLanding", () => {
  const html = renderToStaticMarkup(<SdkLanding />)

  it("renders exactly one h1", () => {
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1)
  })

  it("shows the downloads claim", () => {
    expect(html).toContain("50,000+")
    expect(html).toContain("weekly npm downloads")
  })

  it("links to the platform with absolute URLs", () => {
    for (const url of [
      "https://atai.ink/docs/runtime-api",
      "https://atai.ink/sdk/reference",
      "https://atai.ink/blog",
      "https://atai.ink/resources",
      "https://atai.ink/pricing",
      "https://atai.ink/developers/playground",
      "https://atai.ink/register",
      "https://atai.ink/login",
    ]) {
      expect(html).toContain(`href="${url}"`)
    }
  })

  it("links every feature page", () => {
    for (const feature of SDK_FEATURES) expect(html).toContain(`href="/features/${feature.slug}"`)
  })

  it("has no relative platform links", () => {
    for (const path of RELATIVE_PLATFORM) expect(html).not.toContain(`href="${path}"`)
  })
})

describe("SdkFeaturesIndex", () => {
  const html = renderToStaticMarkup(<SdkFeaturesIndex />)

  it("lists all features with one h1", () => {
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1)
    for (const feature of SDK_FEATURES) expect(html).toContain(`href="/features/${feature.slug}"`)
  })
})
