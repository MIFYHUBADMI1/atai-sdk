import { AnimatedCounter, FadeIn } from "@/components/sdk-ui"
import { ButtonLink } from "@/components/shared/primitives"
import {
  SDK_CAPABILITY_COUNT,
  SDK_LATEST_RELEASE,
  SDK_RELEASE_COUNT,
  SDK_STATS,
  SDK_VERSION,
} from "@/lib/sdk-content"
import { NPM_PACKAGE_URL, docsLink, referenceLink } from "@/lib/sdk-links"
import { formatDate } from "@/lib/utils"

export function Stats() {
  return (
    <section aria-label="Atai SDK at a glance" className="container relative py-20">
      <dl className="grid grid-cols-2 border border-border bg-card lg:grid-cols-4">
        {SDK_STATS.map((stat, index) => (
          <FadeIn
            key={stat.label}
            delay={index * 80}
            className="flex flex-col gap-2 border-border p-6 md:p-8 [&:nth-child(n+3)]:border-t lg:[&:nth-child(n+3)]:border-t-0 [&:not(:nth-child(2n+1))]:border-l lg:[&:not(:first-child)]:border-l"
          >
            <dt className="order-2 text-xs uppercase tracking-widest text-muted-foreground">{stat.label}</dt>
            <dd className="order-1 font-sentient text-4xl md:text-5xl">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
            </dd>
            {stat.detail ? <dd className="order-3 text-xs text-primary/90">{stat.detail}</dd> : null}
          </FadeIn>
        ))}
      </dl>
    </section>
  )
}

export function ReleaseBand() {
  return (
    <section aria-labelledby="release-title" className="sdk-release-band relative">
      <FadeIn className="container flex flex-col items-start gap-10 py-16 md:py-20 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-3">
          <h2 id="release-title" className="font-sentient text-6xl leading-none text-primary md:text-8xl">
            v{SDK_VERSION}
          </h2>
          <p className="text-base uppercase tracking-widest text-foreground md:text-lg">latest release</p>
          <p className="text-sm text-muted-foreground">
            Published{" "}
            <time dateTime={SDK_LATEST_RELEASE.date}>{formatDate(SDK_LATEST_RELEASE.date)}</time> ·{" "}
            {SDK_CAPABILITY_COUNT} typed capabilities · 0 runtime dependencies · {SDK_RELEASE_COUNT} releases
          </p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row">
          <ButtonLink href={NPM_PACKAGE_URL} size="xs">
            View on npm
          </ButtonLink>
          <ButtonLink href={docsLink()} size="xs" variant="outline">
            Read the docs
          </ButtonLink>
          <ButtonLink href={referenceLink("rest-endpoints")} size="xs" variant="outline">
            API reference
          </ButtonLink>
        </div>
      </FadeIn>
    </section>
  )
}
