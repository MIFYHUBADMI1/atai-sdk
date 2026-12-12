import type { Metadata } from "next"
import { Pill } from "@/components/pill"
import { SdkSiteFooter } from "@/components/sdk-site-footer"
import { SdkSiteHeader } from "@/components/sdk-site-header"
import { FadeIn, SdkIconTile } from "@/components/sdk-ui"
import { CtaBand } from "@/components/shared/cta-band"
import { JsonLd } from "@/components/structured-data"
import { SDK_CONTENT_REVIEWED, SDK_SECURITY } from "@/lib/sdk-content"
import { SDK_SITE, docsLink, referenceLink, registerLink } from "@/lib/sdk-links"
import { breadcrumbSchema, webPageSchema } from "@/lib/structured-data"
import { formatDate } from "@/lib/utils"

const title = "Atai SDK security — key handling, scopes and disclosure"
const description =
  "How the Atai SDK handles runtime keys, scopes, rotation and revocation, plus how to report a vulnerability."

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: `${SDK_SITE}/security`,
    types: {
      "text/plain": [
        { url: "/llms.txt", title: "LLM index" },
        { url: "/llms-full.txt", title: "LLM full content" },
      ],
    },
  },
  openGraph: { title, description, url: `${SDK_SITE}/security`, images: ["/og-image.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
}

export default function SecurityPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "SDK", url: SDK_SITE },
            { name: "Security", url: `${SDK_SITE}/security` },
          ]),
          webPageSchema({ name: title, description, url: `${SDK_SITE}/security` }),
        ]}
      />
      <SdkSiteHeader activePage="/security" />
      <main id="main-content" className="relative">
        <section aria-labelledby="security-page-title" className="sdk-hero-scrim container relative pt-40 pb-16 md:pt-52">
          <Pill className="mb-6">Security</Pill>
          <h1 id="security-page-title" className="font-sentient text-5xl leading-tight text-balance sm:text-6xl md:text-7xl">
            Built for <i className="font-light">server-side</i> secrets
          </h1>
          <p className="mt-8 max-w-[560px] text-sm leading-relaxed text-foreground/75 text-balance sm:text-base">
            Provider keys stay inside Atai. Your app holds one scoped runtime key that you can rotate or revoke at any
            time.
          </p>
          <p className="mt-4 text-xs uppercase tracking-widest text-muted-foreground">
            Last reviewed <time dateTime={SDK_CONTENT_REVIEWED}>{formatDate(SDK_CONTENT_REVIEWED)}</time>
          </p>
        </section>

        <section aria-label="Security model" className="container relative py-16 md:py-20">
          <ul className="grid gap-4 md:grid-cols-2">
            {SDK_SECURITY.map((item, index) => (
              <FadeIn
                as="li"
                key={item.title}
                delay={(index % 2) * 90}
                className="flex min-w-0 gap-5 border border-border bg-card p-6"
              >
                <SdkIconTile name={item.icon} />
                <div className="flex min-w-0 flex-col gap-2">
                  <h2 className="text-sm uppercase">{item.title}</h2>
                  <p className="text-sm leading-relaxed text-muted-foreground break-words">{item.body}</p>
                </div>
              </FadeIn>
            ))}
          </ul>
        </section>

        <section aria-labelledby="disclosure-title" className="container relative py-16 md:py-20">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
            <div className="flex flex-col gap-5">
              <Pill className="self-start">Disclosure</Pill>
              <h2 id="disclosure-title" className="font-sentient text-4xl leading-tight md:text-5xl">
                Report a <i className="font-light">vulnerability</i>
              </h2>
            </div>
            <div className="flex flex-col gap-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                Email{" "}
                <a href="mailto:security@atai.ink" className="text-primary transition-colors hover:text-primary/80">
                  security@atai.ink
                </a>
                . The machine-readable policy is at{" "}
                <a href="/.well-known/security.txt" className="text-primary transition-colors hover:text-primary/80">
                  /.well-known/security.txt
                </a>
                .
              </p>
              <p>
                Please do not open a public issue for a suspected vulnerability. We will acknowledge your report and
                investigate it.
              </p>
              <p>
                For the full key model, read the{" "}
                <a href={referenceLink("security")} className="text-primary transition-colors hover:text-primary/80">
                  security section of the SDK reference
                </a>{" "}
                or the{" "}
                <a href={docsLink()} className="text-primary transition-colors hover:text-primary/80">
                  product documentation
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        <CtaBand
          title={
            <>
              Keep secrets <i className="font-light">server-side</i>
            </>
          }
          lead="Create a free Atai account, issue a scoped runtime key and make your first call in minutes."
          primary={{ label: "Start building free", href: registerLink() }}
          secondary={{ label: "Read the docs", href: docsLink() }}
        />
      </main>
      <SdkSiteFooter />
    </>
  )
}
