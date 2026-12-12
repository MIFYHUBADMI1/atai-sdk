import { FadeIn } from "@/components/sdk-ui"
import { FeatureCard } from "@/components/shared/feature-card"
import { Section, SectionHeading, TextLink } from "@/components/shared/primitives"
import { SDK_FEATURES } from "@/lib/sdk-content"
import { featuresLink } from "@/lib/sdk-links"

export function Capabilities() {
  return (
    <Section id="capabilities" labelledBy="capabilities-title">
      <SectionHeading
        id="capabilities-title"
        eyebrow="12 typed capabilities"
        title={
          <>
            Everything your app calls, <i className="font-light">one</i> client
          </>
        }
        lead="Each namespace shares the same key, the same client and the same credit meter. Pick one to see the calls, the response and where teams use it."
        action={<TextLink href={featuresLink()}>See all features</TextLink>}
      />
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SDK_FEATURES.map((feature, index) => (
          <FadeIn as="li" key={feature.slug} delay={(index % 4) * 70}>
            <FeatureCard feature={feature} />
          </FadeIn>
        ))}
      </ul>
    </Section>
  )
}
