import type { MetadataRoute } from "next"
import { SDK_FEATURES } from "@/lib/sdk-content"
import { SDK_SITE } from "@/lib/sdk-links"

export default function sdkSitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    { url: SDK_SITE, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SDK_SITE}/features`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    ...SDK_FEATURES.map((feature) => ({
      url: `${SDK_SITE}/features/${feature.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${SDK_SITE}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SDK_SITE}/security`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SDK_SITE}/changelog`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
  ]
}
