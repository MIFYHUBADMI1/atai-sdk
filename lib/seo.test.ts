import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"
import sitemap from "@/app/sitemap"
import { GITHUB_REPO_URL, NPM_PACKAGE_URL, SDK_SITE, referenceLink } from "@/lib/sdk-links"
import {
  howToSchema,
  organizationSchema,
  softwareApplicationSchema,
  softwareSourceCodeSchema,
} from "@/lib/structured-data"

const ROOT = join(__dirname, "..")

describe("SEO and LLM surfaces", () => {
  it("uses the real SDK page instead of the removed /sdk/reference path", () => {
    expect(referenceLink()).toBe("https://atai.ink/sdk")
    expect(referenceLink("rest-endpoints")).toBe("https://atai.ink/sdk#rest-endpoints")
    expect(referenceLink("capabilities")).toBe("https://atai.ink/sdk#capabilities")
  })

  it("describes the organization with verifiable sameAs links", () => {
    const schema = organizationSchema()
    expect(schema.sameAs).toEqual(expect.arrayContaining([NPM_PACKAGE_URL, GITHUB_REPO_URL]))
    expect(schema.contactPoint).toMatchObject({ email: "security@atai.ink" })
  })

  it("describes the application with a free offer and install links", () => {
    const schema = softwareApplicationSchema()
    expect(schema.installUrl).toBe(NPM_PACKAGE_URL)
    expect(schema.offers).toMatchObject({ price: "0", priceCurrency: "USD" })
    expect(Array.isArray(schema.featureList)).toBe(true)
    expect(schema.softwareHelp).toBe("https://atai.ink/sdk")
  })

  it("describes the source code and the quickstart", () => {
    const source = softwareSourceCodeSchema()
    expect(source.codeRepository).toBe(GITHUB_REPO_URL)
    const howTo = howToSchema()
    expect(Array.isArray(howTo.step)).toBe(true)
    expect((howTo.step as unknown[]).length).toBe(3)
  })

  it("includes the trust pages in the sitemap", () => {
    const urls = sitemap().map((entry) => entry.url)
    for (const path of ["/faq", "/security", "/changelog"]) expect(urls).toContain(`${SDK_SITE}${path}`)
  })

  it("keeps the LLM files accurate", () => {
    for (const file of ["llms.txt", "llms-full.txt"]) {
      const text = readFileSync(join(ROOT, "public", file), "utf8")
      expect(text).not.toContain("sdk/reference")
      expect(text).not.toContain("50,000")
      expect(text).toContain("https://atai.ink/sdk")
      expect(text).toContain(`${SDK_SITE}/faq`)
      expect(text).toContain(`${SDK_SITE}/security`)
      expect(text).toContain(`${SDK_SITE}/changelog`)
    }
  })
})
