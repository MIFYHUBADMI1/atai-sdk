import { SdkLanding } from "@/components/sdk-landing"
import { JsonLd } from "@/components/structured-data"
import { SDK_DESCRIPTION, SDK_FAQ } from "@/lib/sdk-content"
import { SDK_SITE } from "@/lib/sdk-links"
import { faqPageSchema, howToSchema, webPageSchema } from "@/lib/structured-data"

export default function Home() {
  return (
    <>
      <JsonLd
        data={[
          faqPageSchema(SDK_FAQ),
          howToSchema(),
          webPageSchema({
            name: "Atai SDK — One key. Every capability your app needs.",
            description: SDK_DESCRIPTION,
            url: SDK_SITE,
          }),
        ]}
      />
      <SdkLanding />
    </>
  )
}
