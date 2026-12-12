import { describe, expect, it } from "vitest"
import { GET } from "@/app/features/[slug]/raw/route"

describe("feature markdown alternate", () => {
  it("returns markdown for a known feature", async () => {
    const response = await GET(new Request("https://sdk.atai.ink/features/ai/raw"), {
      params: Promise.resolve({ slug: "ai" }),
    })
    expect(response.status).toBe(200)
    expect(response.headers.get("content-type")).toContain("text/markdown")
    const text = await response.text()
    expect(text).toContain("# AI text generation")
    expect(text).toContain("atai.ai")
    expect(text).toContain("https://atai.ink/sdk#capabilities")
  })

  it("returns 404 for an unknown feature", async () => {
    const response = await GET(new Request("https://sdk.atai.ink/features/nope/raw"), {
      params: Promise.resolve({ slug: "nope" }),
    })
    expect(response.status).toBe(404)
  })
})
