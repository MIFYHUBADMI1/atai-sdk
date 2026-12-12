import { FadeIn, SdkIconTile } from "@/components/sdk-ui"
import { Section, SectionHeading } from "@/components/shared/primitives"
import { SDK_AUDIENCE, SDK_SECURITY } from "@/lib/sdk-content"

export function Security() {
  return (
    <Section id="security" labelledBy="security-title">
      <SectionHeading
        id="security-title"
        eyebrow="Security"
        title={
          <>
            Built for <i className="font-light">server-side</i> secrets
          </>
        }
        lead="Provider keys stay inside Atai. Your app holds one scoped runtime key that you can rotate or revoke at any time."
      />
      <ul className="mt-14 grid gap-4 md:grid-cols-2">
        {SDK_SECURITY.map((item, index) => (
          <FadeIn as="li" key={item.title} delay={(index % 2) * 90} className="flex min-w-0 gap-5 border border-border bg-card p-6">
            <SdkIconTile name={item.icon} />
            <div className="flex min-w-0 flex-col gap-2">
              <h3 className="text-sm uppercase">{item.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground break-words">{item.body}</p>
            </div>
          </FadeIn>
        ))}
      </ul>
    </Section>
  )
}

export function Audience() {
  return (
    <Section id="audience" labelledBy="audience-title">
      <SectionHeading
        id="audience-title"
        eyebrow="Who it is for"
        title={
          <>
            For teams that would rather <i className="font-light">ship</i>
          </>
        }
      />
      <ul className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {SDK_AUDIENCE.map((item, index) => (
          <FadeIn as="li" key={item.title} delay={index * 80} className="flex flex-col gap-3 border-t border-primary/50 pt-6">
            <h3 className="font-sentient text-3xl">{item.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
          </FadeIn>
        ))}
      </ul>
    </Section>
  )
}
