import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { SdkFeature } from "@/components/sdk-feature"
import { JsonLd } from "@/components/structured-data"
import { getSdkFeature, sdkFeatureSlugs } from "@/lib/sdk-content"
import { SDK_SITE } from "@/lib/sdk-links"
import { breadcrumbSchema, faqPageSchema, webPageSchema } from "@/lib/structured-data"

export const dynamicParams = false

export function generateStaticParams() {
  return sdkFeatureSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const feature = getSdkFeature(slug)
  if (!feature) return {}
  const title = `${feature.name} — ${feature.tagline}`
  return {
    title,
    description: feature.description,
    keywords: feature.keywords,
    alternates: {
      canonical: `${SDK_SITE}/features/${feature.slug}`,
      types: {
        "text/plain": [{ url: "/llms.txt", title: "LLM index" }, { url: "/llms-full.txt", title: "LLM full content" }],
        "text/markdown": [{ url: `/features/${feature.slug}/raw`, title: "Markdown" }],
      },
    },
    openGraph: {
      title,
      description: feature.description,
      url: `${SDK_SITE}/features/${feature.slug}`,
    },
    twitter: { card: "summary_large_image", title, description: feature.description },
  }
}

export default async function FeaturePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const feature = getSdkFeature(slug)
  if (!feature) notFound()
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "SDK", url: SDK_SITE },
            { name: "Features", url: `${SDK_SITE}/features` },
            { name: feature.name, url: `${SDK_SITE}/features/${feature.slug}` },
          ]),
          faqPageSchema(feature.faq),
          webPageSchema({
            name: feature.name,
            description: feature.description,
            url: `${SDK_SITE}/features/${feature.slug}`,
          }),
        ]}
      />
      <SdkFeature feature={feature} />
    </>
  )
}
