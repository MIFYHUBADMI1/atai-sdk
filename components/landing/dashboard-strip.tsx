import Image from "next/image"
import { FadeIn } from "@/components/sdk-ui"
import { Chip, Section, SectionHeading, TextLink } from "@/components/shared/primitives"
import { getSdkFeature } from "@/lib/sdk-content"
import { featureLink } from "@/lib/sdk-links"

export function DashboardStrip() {
  const dashboard = getSdkFeature("analytics")?.dashboard
  if (!dashboard) return null
  const shots = dashboard.shots.filter((shot) => shot.featured)

  return (
    <Section id="dashboard" labelledBy="dashboard-strip-title">
      <SectionHeading
        id="dashboard-strip-title"
        eyebrow={dashboard.eyebrow}
        title={
          <>
            What the events <i className="font-light">add up to</i>
          </>
        }
        lead="Visits, channels, countries, intent and scroll depth, read from the same events your app sends."
        action={
          <div className="flex flex-col items-start gap-3 md:items-end">
            <Chip>{dashboard.badge}</Chip>
            <TextLink href={`${featureLink("analytics")}#dashboard`}>See the dashboard tour</TextLink>
          </div>
        }
      />
      <ul className="mt-12 grid items-start gap-4 md:grid-cols-2">
        {shots.map((shot, index) => (
          <FadeIn as="li" key={shot.src} delay={index * 80} className="border border-border bg-card">
            <figure className="flex h-full flex-col">
              <Image
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                sizes="(min-width: 768px) 50vw, 100vw"
                loading="lazy"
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
      <p className="mt-8 max-w-3xl text-xs leading-relaxed text-foreground/70">{dashboard.note}</p>
    </Section>
  )
}
