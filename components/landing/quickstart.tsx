import { FadeIn, SdkCodeWindow } from "@/components/sdk-ui"
import { Section, SectionHeading, TextLink } from "@/components/shared/primitives"
import { SDK_ENVELOPE, SDK_QUICKSTART } from "@/lib/sdk-content"
import { referenceLink, runtimeDocsLink } from "@/lib/sdk-links"

const POINTS = [
  { title: "Install", body: "One ESM-only package with zero runtime dependencies." },
  { title: "Set one key", body: "Atai.fromEnv() reads ATAI_API_KEY lazily and never throws at import." },
  { title: "Call a namespace", body: "Typed 1:1 to the Runtime API, with one normalized response shape." },
]

export function Quickstart() {
  return (
    <Section id="quickstart" labelledBy="quickstart-title">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-start">
        <div className="flex flex-col gap-10">
          <SectionHeading
            id="quickstart-title"
            eyebrow="Quickstart"
            title={
              <>
                Three lines to your <i className="font-light">first</i> call
              </>
            }
            lead="Runs on Node 18+, serverless, edge runtimes and browsers. Every request goes to one endpoint with one bearer key."
          />
          <ol className="flex flex-col gap-6">
            {POINTS.map((point, index) => (
              <FadeIn as="li" key={point.title} delay={index * 100} className="flex gap-5">
                <span className="font-sentient text-2xl leading-none text-primary">{index + 1}</span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-sm uppercase">{point.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{point.body}</p>
                </div>
              </FadeIn>
            ))}
          </ol>
          <div className="flex flex-wrap gap-6">
            <TextLink href={referenceLink("quickstart")}>Full quickstart</TextLink>
            <TextLink href={runtimeDocsLink()}>Runtime API docs</TextLink>
          </div>
        </div>
        <FadeIn className="flex min-w-0 flex-col gap-4">
          <SdkCodeWindow title="app/summarize.ts" code={SDK_QUICKSTART} />
          <SdkCodeWindow title="Or call the Runtime API directly" language="bash" code={SDK_ENVELOPE} />
        </FadeIn>
      </div>
    </Section>
  )
}
