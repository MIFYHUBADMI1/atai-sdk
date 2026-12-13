import { AtaiError } from "@atai-group/sdk"
import { atai } from "@/lib/atai"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const headers = { "Cache-Control": "no-store" }

export async function GET() {
  if (!atai.isConfigured()) {
    return Response.json({ ok: false, atai: "not_configured" }, { status: 503, headers })
  }

  try {
    const health = await atai.health.check({ timeoutMs: 2_500 })
    return Response.json({ ok: true, atai: { status: health.status, key: health.key.status } }, { headers })
  } catch (error) {
    const code = error instanceof AtaiError ? error.code : "atai_unreachable"
    return Response.json({ ok: false, atai: { status: "unreachable", code } }, { status: 503, headers })
  }
}
