import { afterEach, describe, expect, it, vi } from "vitest"
import { GET } from "@/app/api/health/route"

const originalKey = process.env.ATAI_API_KEY

afterEach(() => {
  vi.unstubAllGlobals()
  if (originalKey === undefined) delete process.env.ATAI_API_KEY
  else process.env.ATAI_API_KEY = originalKey
})

describe("GET /api/health", () => {
  it("reports an unconfigured runtime key without calling Atai", async () => {
    delete process.env.ATAI_API_KEY
    const fetchMock = vi.fn()
    vi.stubGlobal("fetch", fetchMock)

    const response = await GET()

    expect(response.status).toBe(503)
    expect(response.headers.get("Cache-Control")).toBe("no-store")
    expect(await response.json()).toEqual({ ok: false, atai: "not_configured" })
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it("maps a live health response", async () => {
    process.env.ATAI_API_KEY = "atai_production_test"
    const fetchMock = vi.fn<typeof fetch>(async () =>
      Response.json({
        ok: true,
        data: {
          status: "operational",
          requestId: "rtreq_test",
          identity: { projectId: "project_test", environment: "production", apiKeyId: "key_test", scopes: ["analytics"] },
          key: { status: "active" },
          lifecycle: ["authenticated"],
        },
      }),
    )
    vi.stubGlobal("fetch", fetchMock)

    const response = await GET()

    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({ ok: true, atai: { status: "operational", key: "active" } })
    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(String(fetchMock.mock.calls[0]?.[0])).toBe("https://atai.ink/api/runtime/v1/health")
  })
})
