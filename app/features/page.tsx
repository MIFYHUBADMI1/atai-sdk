import type { Metadata } from "next"
import { SdkFeaturesIndex } from "@/components/sdk-features-index"
import { JsonLd } from "@/components/structured-data"
import { SDK_FEATURES } from "@/lib/sdk-content"
import { SDK_SITE } from "@/lib/sdk-links"
import { breadcrumbSchema, itemListSchema, webPageSchema } from "@/lib/structured-data"

const title = "SDK features — AI, payments, analytics, email, maps and more"
const description =
  "Twelve typed capabilities behind one Atai key: AI, payments, analytics, email, search, maps, notifications, database, vectors, calendar, scraping and voice."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SDK_SITE}/features`, types: { "text/plain": [{ url: "/llms.txt", title: "LLM index" }, { url: "/llms-full.txt", title: "LLM full content" }] } },
  openGraph: { title, description, url: `${SDK_SITE}/features`, images: ["/og-image.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
}

const featureItems = SDK_FEATURES.map((feature) => ({
  name: feature.name,
  url: `${SDK_SITE}/features/${feature.slug}`,
}))

export default function FeaturesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "SDK", url: SDK_SITE },
            { name: "Features", url: `${SDK_SITE}/features` },
          ]),
          itemListSchema(featureItems),
          webPageSchema({ name: title, description, url: `${SDK_SITE}/features` }),
        ]}
      />
      <SdkFeaturesIndex />
    </>
  )
}
