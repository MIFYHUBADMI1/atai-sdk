import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { SdkFeature } from "@/components/sdk-feature"
import { getSdkFeature, sdkFeatureSlugs } from "@/lib/sdk-content"
import { SDK_SITE } from "@/lib/sdk-links"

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
    alternates: { canonical: `${SDK_SITE}/features/${feature.slug}` },
    openGraph: {
      title,
      description: feature.description,
      url: `${SDK_SITE}/features/${feature.slug}`,
      images: ["/og-image.png"],
    },
    twitter: { card: "summary_large_image", title, description: feature.description, images: ["/og-image.png"] },
  }
}

export default async function FeaturePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const feature = getSdkFeature(slug)
  if (!feature) notFound()
  return <SdkFeature feature={feature} />
}
