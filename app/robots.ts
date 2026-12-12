import type { MetadataRoute } from "next"
import { SDK_SITE } from "@/lib/sdk-links"

export default function sdkRobots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/_next/"] }],
    sitemap: `${SDK_SITE}/sitemap.xml`,
    host: SDK_SITE,
  }
}
