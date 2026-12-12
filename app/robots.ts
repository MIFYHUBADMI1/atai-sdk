import type { MetadataRoute } from "next"
import { SDK_SITE } from "@/lib/sdk-links"

// Explicitly welcome search and AI crawlers; the LLM index lives at /llms.txt.
const AI_AGENTS = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "PerplexityBot",
  "ClaudeBot",
  "anthropic-ai",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
]

export default function sdkRobots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      ...AI_AGENTS.map((userAgent) => ({ userAgent, allow: "/" })),
    ],
    sitemap: `${SDK_SITE}/sitemap.xml`,
    host: SDK_SITE,
  }
}
