import { FadeIn } from "@/components/sdk-ui"
import { Comparison } from "@/components/shared/comparison"
import { Section, SectionHeading } from "@/components/shared/primitives"
import { SDK_COMPARISON, SDK_PHASES } from "@/lib/sdk-content"

export function WhyOneKey() {
  return (
    <Section id="why" labelledBy="why-title">
      <SectionHeading
        id="why-title"
        eyebrow="Why one key"
        title={
          <>
            Six providers, or <i className="font-light">one</i> key
          </>
        }
        lead="A typical app stitches together a model provider, payments, email, maps, search and analytics. Atai routes them behind one contract."
      />
      <FadeIn className="mt-14">
        <Comparison rows={SDK_COMPARISON} />
      </FadeIn>
    </Section>
  )
}

export function Phases() {
  return (
    <Section id="phases" labelledBy="phases-title">
      <SectionHeading
        id="phases-title"
        eyebrow="From day one to scale"
        title={
          <>
            The same client at <i className="font-light">every</i> stage
          </>
        }
      />
      <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {SDK_PHASES.map((phase, index) => (
          <FadeIn as="li" key={phase.title} delay={index * 90} className="relative flex flex-col gap-4 border border-border bg-card p-6">
            <span aria-hidden="true" className="sdk-phase-line absolute inset-y-0 left-0 w-px" />
            <span className="text-xs uppercase tracking-widest text-primary">{`Phase ${index + 1}`}</span>
            <h3 className="font-sentient text-3xl">{phase.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{phase.body}</p>
          </FadeIn>
        ))}
      </ol>
    </Section>
  )
}
