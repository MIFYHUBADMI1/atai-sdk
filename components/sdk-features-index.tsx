import { Pill } from "@/components/pill"
import { SdkSiteFooter } from "@/components/sdk-site-footer"
import { SdkSiteHeader } from "@/components/sdk-site-header"
import { FadeIn } from "@/components/sdk-ui"
import { CtaBand } from "@/components/shared/cta-band"
import { FeatureCard } from "@/components/shared/feature-card"
import { ButtonLink } from "@/components/shared/primitives"
import { SDK_FEATURES } from "@/lib/sdk-content"
import { docsLink, referenceLink, registerLink } from "@/lib/sdk-links"

export function SdkFeaturesIndex() {
  return (
    <>
      <SdkSiteHeader activePage="/features" />
      <main id="main-content" className="relative">
        <section aria-labelledby="features-title" className="sdk-hero-scrim container relative flex flex-col items-center pt-40 pb-20 text-center md:pt-52">
          <Pill className="mb-6">The capability catalog</Pill>
          <h1 id="features-title" className="font-sentient text-5xl leading-tight text-balance sm:text-6xl md:text-7xl">
            Twelve capabilities. <br />
            <i className="font-light">One</i> client.
          </h1>
          <p className="mt-8 max-w-[480px] text-sm leading-relaxed text-foreground/75 text-balance sm:text-base">
            Every namespace below shares the same key, the same client and the same credit meter.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            <ButtonLink href={docsLink()}>Start building</ButtonLink>
            <ButtonLink href={referenceLink()} variant="outline">
              Read the reference
            </ButtonLink>
          </div>
        </section>

        <section aria-label="All features" className="container relative py-16">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SDK_FEATURES.map((feature, index) => (
              <FadeIn as="li" key={feature.slug} delay={(index % 4) * 70}>
                <FeatureCard feature={feature} showOperations />
              </FadeIn>
            ))}
          </ul>
        </section>

        <CtaBand
          title={
            <>
              Start with one. <i className="font-light">Keep</i> the key.
            </>
          }
          lead="Every capability you add later uses the client and the key you already have."
          primary={{ label: "Start building free", href: registerLink() }}
          secondary={{ label: "Read the docs", href: docsLink() }}
        />
      </main>
      <SdkSiteFooter />
    </>
  )
}
