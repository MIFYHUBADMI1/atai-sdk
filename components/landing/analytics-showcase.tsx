import { FadeIn, SdkCodeWindow } from "@/components/sdk-ui"
import { Section, SectionHeading, TextLink } from "@/components/shared/primitives"
import { featureLink } from "@/lib/sdk-links"

const FUNNEL_CODE = `const funnel = await atai.analytics.funnel({
  windowDays: 7,
  steps: [
    { type: "page", value: "/" },
    { type: "page", value: "/pricing" },
    { type: "event", value: "signup" },
  ],
})`

const EXAMPLE_STEPS = [
  { label: "/", share: 100 },
  { label: "/pricing", share: 46 },
  { label: "signup", share: 18 },
]

const CAPTURE = [
  { title: "Recorded for you", body: "Page views and route changes, clicks, time on page, 25/50/75/90% scroll depth, forms, rage and dead clicks, UTM and first-touch attribution." },
  { title: "Ask for", body: "summary, funnel, retention, timeline and query for a 1–90 day window, filtered by path, channel, device, country or user." },
]

export function AnalyticsShowcase() {
  return (
    <Section id="analytics" labelledBy="analytics-title">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col gap-8">
          <SectionHeading
            id="analytics-title"
            eyebrow="Product analytics, built in"
            title={
              <>
                Know what users <i className="font-light">actually</i> do
              </>
            }
            lead="Track events with the same key, then ask for a summary, a funnel, a retention grid or a timeline. No second vendor, no SQL."
          />
          <dl className="grid gap-6 sm:grid-cols-2">
            {CAPTURE.map((item) => (
              <div key={item.title} className="flex flex-col gap-2 border-t border-border pt-4">
                <dt className="text-xs uppercase tracking-widest text-muted-foreground">{item.title}</dt>
                <dd className="text-sm leading-relaxed text-foreground/75">{item.body}</dd>
              </div>
            ))}
          </dl>
          <TextLink href={featureLink("analytics")}>Explore analytics</TextLink>
        </div>
        <FadeIn className="flex min-w-0 flex-col gap-4">
          <SdkCodeWindow title="funnel.ts" code={FUNNEL_CODE} />
          <figure className="border border-border bg-card p-6">
            <figcaption className="mb-6 flex items-center justify-between text-xs uppercase tracking-widest text-muted-foreground">
              <span>Example funnel</span>
              <span>7 days</span>
            </figcaption>
            <ul className="flex flex-col gap-5">
              {EXAMPLE_STEPS.map((step, index) => (
                <li key={step.label} className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-foreground/80">{step.label}</span>
                    <span className="tabular-nums text-muted-foreground">{`${step.share}%`}</span>
                  </div>
                  <div className="h-2 bg-border/50">
                    <div
                      className="sdk-bar h-full bg-primary"
                      style={{ width: `${step.share}%`, "--bar-delay": `${index * 180}ms` } as React.CSSProperties}
                    />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
              This site measures itself with Atai Analytics: one publishable key in the page, no third-party analytics vendor.
            </p>
          </figure>
        </FadeIn>
      </div>
    </Section>
  )
}
