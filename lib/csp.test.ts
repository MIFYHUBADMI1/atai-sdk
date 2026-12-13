import { describe, expect, it } from "vitest"
import { contentSecurityPolicy } from "@/lib/csp"

describe("content security policy", () => {
  it("allows the Atai analytics script and collector", () => {
    const policy = contentSecurityPolicy()
    expect(policy).toContain("script-src 'self' 'unsafe-inline' https://atai.ink")
    expect(policy).toContain("connect-src 'self' https://atai.ink")
  })

  it("drops the retired Vercel analytics origins", () => {
    const policy = contentSecurityPolicy()
    expect(policy).not.toContain("vercel")
  })

  it("only allows eval while developing", () => {
    expect(contentSecurityPolicy({ isDev: true })).toContain("'unsafe-eval'")
    expect(contentSecurityPolicy()).not.toContain("'unsafe-eval'")
  })
})
