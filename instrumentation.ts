export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return

  const { atai } = await import("./lib/atai")
  if (!atai.isConfigured()) return

  try {
    const health = await atai.health.check({ timeoutMs: 2_500 })
    console.info(`[atai] runtime connected: ${health.status} (key ${health.key.status})`)
  } catch (error) {
    console.warn(`[atai] runtime health check failed: ${error instanceof Error ? error.message : String(error)}`)
  }
}
