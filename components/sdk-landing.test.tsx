import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import { SdkLanding } from "@/components/sdk-landing"
import { SdkFeaturesIndex } from "@/components/sdk-features-index"
import { SDK_FEATURES, SDK_VERSION } from "@/lib/sdk-content"

const RELATIVE_PLATFORM = ["/docs", "/pricing", "/blog", "/resources", "/developers", "/login", "/register", "/dashboard"]

describe("SdkLanding", () => {
  const html = renderToStaticMarkup(<SdkLanding />)

  it("renders exactly one h1", () => {
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1)
  })

  it("shows the latest release instead of an unverified download count", () => {
    expect(html).toContain(`v${SDK_VERSION}`)
    expect(html).toContain("latest release")
    expect(html).not.toContain("50,000+")
    expect(html).not.toContain("weekly npm downloads")
  })

  it("links to the platform with absolute URLs", () => {
    for (const url of [
      "https://atai.ink/docs/runtime-api",
      "https://atai.ink/sdk",
      "https://atai.ink/sdk#rest-endpoints",
      "https://atai.ink/blog",
      "https://atai.ink/resources",
      "https://atai.ink/pricing",
      "https://atai.ink/developers/playground",
      "https://atai.ink/register",
      "https://atai.ink/login",
      "https://github.com/MIFYHUBADMI1/atai.ink",
      "https://www.npmjs.com/package/@atai-group/sdk",
    ]) {
      expect(html).toContain(`href="${url}"`)
    }
    expect(html).not.toContain("atai.ink/sdk/reference")
  })

  it("links every feature page", () => {
    for (const feature of SDK_FEATURES) expect(html).toContain(`href="/features/${feature.slug}"`)
  })

  it("records the primary CTA as a conversion and says how the site is measured", () => {
    expect(html).toContain('data-atai-conversion="signup_started"')
    expect(html).toContain("This site measures itself with Atai Analytics")
  })

  it("shows the featured dashboard screenshots with their credit", () => {
    expect(html).toContain('alt="Atai Analytics summary cards')
    expect(html).toContain('alt="Atai Analytics daily bars')
    expect(html).toContain("Sample data")
    expect(html).toContain("provided by one of our first users")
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
