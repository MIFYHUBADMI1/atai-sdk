import type { Metadata } from "next"
import { SdkFeaturesIndex } from "@/components/sdk-features-index"
import { SDK_SITE } from "@/lib/sdk-links"

const title = "SDK features — AI, payments, analytics, email, maps and more"
const description =
  "Twelve typed capabilities behind one Atai key: AI, payments, analytics, email, search, maps, notifications, database, vectors, calendar, scraping and voice."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SDK_SITE}/features` },
  openGraph: { title, description, url: `${SDK_SITE}/features`, images: ["/og-image.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
}

export default function FeaturesPage() {
  return <SdkFeaturesIndex />
}
