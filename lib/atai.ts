import { Atai } from "@atai-group/sdk"

// Lazy client: importing this module never throws when ATAI_API_KEY is absent,
// so builds, previews and tests run without the runtime key.
export const atai = Atai.fromEnv(typeof process === "undefined" ? {} : process.env, { timeoutMs: 10_000 })
