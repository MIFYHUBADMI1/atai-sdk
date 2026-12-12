import type { Metadata } from "next"
import { Pill } from "@/components/pill"
import { SdkSiteFooter } from "@/components/sdk-site-footer"
import { SdkSiteHeader } from "@/components/sdk-site-header"
import { CtaBand } from "@/components/shared/cta-band"
import { JsonLd } from "@/components/structured-data"
import { SDK_CAPABILITY_COUNT, SDK_RELEASES, SDK_VERSION } from "@/lib/sdk-content"
import { NPM_PACKAGE_URL, SDK_SITE, docsLink, registerLink } from "@/lib/sdk-links"
import { breadcrumbSchema, webPageSchema } from "@/lib/structured-data"
import { formatDate } from "@/lib/utils"

const title = "Atai SDK changelog — releases, versions and dates"
const description =
  "Every published version of @atai-group/sdk with its release date, plus the current capability and runtime facts."

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: `${SDK_SITE}/changelog`,
    types: {
      "text/plain": [
        { url: "/llms.txt", title: "LLM index" },
        { url: "/llms-full.txt", title: "LLM full content" },
      ],
    },
  },
  openGraph: { title, description, url: `${SDK_SITE}/changelog`, images: ["/og-image.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
}

export default function ChangelogPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "SDK", url: SDK_SITE },
            { name: "Changelog", url: `${SDK_SITE}/changelog` },
          ]),
          webPageSchema({ name: title, description, url: `${SDK_SITE}/changelog` }),
        ]}
      />
      <SdkSiteHeader activePage="/changelog" />
      <main id="main-content" className="relative">
        <section aria-labelledby="changelog-title" className="sdk-hero-scrim container relative pt-40 pb-16 md:pt-52">
          <Pill className="mb-6">Changelog</Pill>
          <h1 id="changelog-title" className="font-sentient text-5xl leading-tight text-balance sm:text-6xl md:text-7xl">
            Releases, <i className="font-light">in order</i>
          </h1>
          <p className="mt-8 max-w-[560px] text-sm leading-relaxed text-foreground/75 text-balance sm:text-base">
            Every published version of <code>@atai-group/sdk</code>. For full release notes, see the npm version
            history.
          </p>
        </section>

        <section aria-label="Releases" className="container relative py-16 md:py-20">
          <ol className="border border-border bg-card">
            {SDK_RELEASES.map((release) => (
              <li
                key={release.version}
                className="flex flex-col gap-3 border-border p-6 [&:not(:first-child)]:border-t md:flex-row md:items-center md:justify-between"
              >
                <div className="flex flex-col gap-1">
                  <h2 className="font-sentient text-3xl">v{release.version}</h2>
                  <p className="text-sm text-muted-foreground">
                    Published <time dateTime={release.date}>{formatDate(release.date)}</time>
                  </p>
                </div>
                <a
                  href={`${NPM_PACKAGE_URL}/v/${release.version}`}
                  className="text-sm uppercase text-primary transition-colors hover:text-primary/80"
                >
                  View on npm
                </a>
              </li>
            ))}
          </ol>

          <dl className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="border border-border bg-card p-6">
              <dt className="text-xs uppercase tracking-widest text-muted-foreground">Current</dt>
              <dd className="mt-2 font-sentient text-4xl">v{SDK_VERSION}</dd>
            </div>
            <div className="border border-border bg-card p-6">
              <dt className="text-xs uppercase tracking-widest text-muted-foreground">Typed capabilities</dt>
              <dd className="mt-2 font-sentient text-4xl">{SDK_CAPABILITY_COUNT}</dd>
            </div>
            <div className="border border-border bg-card p-6">
              <dt className="text-xs uppercase tracking-widest text-muted-foreground">Runtime dependencies</dt>
              <dd className="mt-2 font-sentient text-4xl">0</dd>
            </div>
          </dl>
        </section>

        <CtaBand
          title={
            <>
              Try the <i className="font-light">latest</i> release
            </>
          }
          lead="Create a free Atai account, copy your runtime key and make your first call in minutes."
          primary={{ label: "Start building free", href: registerLink() }}
          secondary={{ label: "Read the docs", href: docsLink() }}
        />
      </main>
      <SdkSiteFooter />
    </>
  )
}
