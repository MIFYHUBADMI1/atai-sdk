import type { Metadata } from "next"
import { Pill } from "@/components/pill"
import { SdkSiteFooter } from "@/components/sdk-site-footer"
import { SdkSiteHeader } from "@/components/sdk-site-header"
import { CtaBand } from "@/components/shared/cta-band"
import { FaqList } from "@/components/shared/faq-list"
import { JsonLd } from "@/components/structured-data"
import { SDK_FAQ } from "@/lib/sdk-content"
import { SDK_SITE, blogLink, docsLink, registerLink } from "@/lib/sdk-links"
import { breadcrumbSchema, faqPageSchema, webPageSchema } from "@/lib/structured-data"

const title = "Atai SDK FAQ — keys, billing, runtimes and the API reference"
const description =
  "Answers about the Atai SDK: what it is, how billing works, edge support, browser-safe keys and where to find the API reference."

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: `${SDK_SITE}/faq`,
    types: {
      "text/plain": [
        { url: "/llms.txt", title: "LLM index" },
        { url: "/llms-full.txt", title: "LLM full content" },
      ],
    },
  },
  openGraph: { title, description, url: `${SDK_SITE}/faq`, images: ["/og-image.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
}

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "SDK", url: SDK_SITE },
            { name: "FAQ", url: `${SDK_SITE}/faq` },
          ]),
          faqPageSchema(SDK_FAQ),
          webPageSchema({ name: title, description, url: `${SDK_SITE}/faq` }),
        ]}
      />
      <SdkSiteHeader activePage="/faq" />
      <main id="main-content" className="relative">
        <section aria-labelledby="faq-page-title" className="sdk-hero-scrim container relative pt-40 pb-16 md:pt-52">
          <Pill className="mb-6">FAQ</Pill>
          <h1 id="faq-page-title" className="font-sentient text-5xl leading-tight text-balance sm:text-6xl md:text-7xl">
            Questions, <i className="font-light">answered</i>
          </h1>
          <p className="mt-8 max-w-[520px] text-sm leading-relaxed text-foreground/75 text-balance sm:text-base">
            Everything teams ask before adding the Atai SDK: keys, billing, runtime support and the reference.
          </p>
          <div className="mt-14 max-w-3xl">
            <FaqList items={SDK_FAQ} />
          </div>
        </section>
        <CtaBand
          title={
            <>
              Still deciding? <i className="font-light">Try the key.</i>
            </>
          }
          lead="Create a free Atai account, copy your runtime key and make your first call in minutes."
          primary={{ label: "Start building free", href: registerLink() }}
          secondary={{ label: "Read the docs", href: docsLink() }}
          tertiary={{ label: "Read the blog", href: blogLink() }}
        />
      </main>
      <SdkSiteFooter />
    </>
  )
}
