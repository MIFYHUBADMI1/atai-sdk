import Image from "next/image"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { SdkSiteFooter } from "@/components/sdk-site-footer"
import { SdkSiteHeader } from "@/components/sdk-site-header"
import { FadeIn, SdkCodeWindow, SdkIconTile } from "@/components/sdk-ui"
import { Comparison } from "@/components/shared/comparison"
import { CtaBand } from "@/components/shared/cta-band"
import { FaqList } from "@/components/shared/faq-list"
import { FeatureCard } from "@/components/shared/feature-card"
import { ButtonLink, Chip, Section, SectionHeading, TextLink } from "@/components/shared/primitives"
import { SDK_COMPARISON, SDK_CONTENT_REVIEWED, relatedFeatures, type SdkFeature } from "@/lib/sdk-content"
import { docsLink, featuresLink, referenceLink, registerLink } from "@/lib/sdk-links"
import { formatDate } from "@/lib/utils"

export function SdkFeature({ feature }: { feature: SdkFeature }) {
  const related = relatedFeatures(feature)
  const comparison = [
    { label: "To add it", stitched: feature.alternative, atai: `${feature.namespace} on the key you already have` },
    ...SDK_COMPARISON.filter((row) => row.label !== "Providers").slice(0, 3),
  ]

  return (
    <>
      <SdkSiteHeader activePage={featureLinkPath(feature.slug)} />
      <main id="main-content" className="relative">
        <section aria-labelledby="feature-title" className="sdk-hero-scrim-left container relative pt-36 pb-16 md:pt-48">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-xs uppercase text-foreground/70">
              <li className="flex items-center gap-2">
                <Link href="/" className="transition-colors hover:text-foreground">
                  SDK
                </Link>
                <ChevronRight aria-hidden="true" className="size-3" />
              </li>
              <li className="flex items-center gap-2">
                <Link href={featuresLink()} className="transition-colors hover:text-foreground">
                  Features
                </Link>
                <ChevronRight aria-hidden="true" className="size-3" />
              </li>
              <li aria-current="page" className="text-foreground">
                {feature.shortName}
              </li>
            </ol>
          </nav>

          <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <SdkIconTile name={feature.icon} />
                <span className="text-xs uppercase tracking-widest text-primary">{feature.eyebrow}</span>
              </div>
              <h1 id="feature-title" className="font-sentient text-5xl leading-tight text-balance md:text-6xl">
                {feature.name}
              </h1>
              <p className="font-sentient text-2xl italic font-light text-foreground/80 text-balance">{feature.tagline}</p>
              <p className="max-w-xl text-sm leading-relaxed text-foreground/75 text-pretty md:text-base">
                {feature.description}
              </p>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">
                Last reviewed <time dateTime={SDK_CONTENT_REVIEWED}>{formatDate(SDK_CONTENT_REVIEWED)}</time>
              </p>
              <ul aria-label="Operations" className="flex flex-wrap gap-2">
                <li>
                  <Chip>
                    <span className="text-primary">{feature.namespace}</span>
                  </Chip>
                </li>
                {feature.operations.map((operation) => (
                  <li key={operation}>
                    <Chip>{operation}</Chip>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-col gap-4 sm:flex-row">
                <ButtonLink href={registerLink()}>Start building free</ButtonLink>
                <ButtonLink href={referenceLink("capabilities")} variant="outline">
                  Read the reference
                </ButtonLink>
              </div>
            </div>
            <FadeIn className="min-w-0">
              <SdkCodeWindow title={feature.codeTitle} code={feature.code} />
            </FadeIn>
          </div>
        </section>

        <Section labelledBy="benefits-title">
          <SectionHeading id="benefits-title" eyebrow="What you get" title={`Why teams use ${feature.namespace}`} />
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {feature.benefits.map((benefit, index) => (
              <FadeIn as="li" key={benefit.title} delay={index * 90} className="flex flex-col gap-3 border border-border bg-card p-6">
                <h3 className="font-sentient text-2xl">{benefit.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{benefit.body}</p>
              </FadeIn>
            ))}
          </ul>
        </Section>

        <Section labelledBy="how-title">
          <SectionHeading id="how-title" eyebrow="How it works" title="Three steps from key to production" />
          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {feature.phases.map((phase, index) => (
              <FadeIn as="li" key={phase.title} delay={index * 100} className="relative flex flex-col gap-3 pl-8">
                <span aria-hidden="true" className="sdk-phase-line absolute inset-y-0 left-0 w-px" />
                <span className="font-sentient text-3xl leading-none text-primary">{index + 1}</span>
                <h3 className="text-sm uppercase">{phase.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{phase.body}</p>
              </FadeIn>
            ))}
          </ol>
        </Section>

        <Section labelledBy="uses-title">
          <SectionHeading id="uses-title" eyebrow="Where teams use it" title={`Built with ${feature.shortName}`} />
          <ul className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-3">
            {feature.useCases.map((useCase, index) => (
              <FadeIn as="li" key={useCase.title} delay={index * 80} className="flex flex-col gap-3 border-t border-primary/50 pt-6">
                <h3 className="font-sentient text-2xl">{useCase.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{useCase.body}</p>
              </FadeIn>
            ))}
          </ul>
        </Section>

        {feature.dashboard ? (
          <Section id="dashboard" labelledBy="dashboard-title">
            <SectionHeading id="dashboard-title" eyebrow={feature.dashboard.eyebrow} title={feature.dashboard.title} />
            <ul className="mt-12 grid items-start gap-4 md:grid-cols-2">
              {feature.dashboard.shots.map((shot, index) => (
                <FadeIn as="li" key={shot.src} delay={index * 80} className="border border-border bg-card">
                  <figure className="flex h-full flex-col">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="h-auto w-full border-b border-border"
                    />
                    <figcaption className="flex flex-col gap-2 p-5">
                      <span className="text-xs uppercase tracking-widest text-primary">{shot.title}</span>
                      <span className="text-sm leading-relaxed text-muted-foreground">{shot.body}</span>
                    </figcaption>
                  </figure>
                </FadeIn>
              ))}
            </ul>
            <div className="mt-8 flex max-w-3xl flex-wrap items-start gap-3">
              <Chip>{feature.dashboard.badge}</Chip>
              <p className="text-xs leading-relaxed text-foreground/70">{feature.dashboard.note}</p>
            </div>
          </Section>
        ) : null}

        <Section labelledBy="namespace-title">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div className="flex min-w-0 flex-col gap-8">
              <SectionHeading
                id="namespace-title"
                eyebrow="The namespace"
                title={feature.namespace}
                lead={`${feature.operations.length} ${feature.operations.length === 1 ? "operation" : "operations"}, typed 1:1 to the Runtime API and metered in Atai credits.`}
              />
              <ul className="border border-border bg-card">
                {feature.operations.map((operation) => (
                  <li key={operation} className="flex items-center justify-between gap-4 border-border px-5 py-4 text-sm [&:not(:first-child)]:border-t">
                    <code className="min-w-0 break-all">{`${feature.namespace}.${operation}()`}</code>
                    <span className="text-xs uppercase text-muted-foreground">typed</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
                <TextLink href={referenceLink("capabilities")}>Full reference</TextLink>
                <TextLink href={`/features/${feature.slug}/raw`}>Read as Markdown</TextLink>
              </div>
            </div>
            <FadeIn className="flex min-w-0 flex-col gap-3">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Sample response</p>
              {feature.response.language === "text" ? (
                <div className="border border-border bg-card p-6 text-sm leading-relaxed text-foreground/90">
                  <p className="mb-3 text-xs text-muted-foreground">{feature.response.title}</p>
                  {feature.response.code}
                </div>
              ) : (
                <SdkCodeWindow title={feature.response.title} language={feature.response.language} code={feature.response.code} />
              )}
            </FadeIn>
          </div>
        </Section>

        <Section labelledBy="compare-title">
          <SectionHeading id="compare-title" eyebrow="Why Atai instead" title="Separate providers, or one key" />
          <FadeIn className="mt-12">
            <Comparison rows={comparison} />
          </FadeIn>
        </Section>

        <Section labelledBy="related-title">
          <SectionHeading
            id="related-title"
            eyebrow="Related features"
            title="Pairs well with"
            action={<TextLink href={featuresLink()}>All features</TextLink>}
          />
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {related.map((item, index) => (
              <FadeIn as="li" key={item.slug} delay={index * 80}>
                <FeatureCard feature={item} showOperations />
              </FadeIn>
            ))}
          </ul>
        </Section>

        <Section labelledBy="feature-faq-title">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:items-start">
            <SectionHeading id="feature-faq-title" eyebrow="FAQ" title={`${feature.shortName} questions`} />
            <FadeIn>
              <FaqList items={feature.faq} />
            </FadeIn>
          </div>
        </Section>

        <CtaBand
          title={
            <>
              Ship {feature.shortName.toLowerCase()} <i className="font-light">today</i>
            </>
          }
          lead={`Create a free account, copy your runtime key and call ${feature.namespace} in minutes.`}
          primary={{ label: "Start building free", href: registerLink() }}
          secondary={{ label: "Read the docs", href: docsLink() }}
        />
      </main>
      <SdkSiteFooter />
    </>
  )
}

function featureLinkPath(slug: string) {
  return `/features/${slug}`
}
