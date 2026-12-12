import { ArrowUpRight } from "lucide-react"
import { FadeIn } from "@/components/sdk-ui"
import { Section, SectionHeading } from "@/components/shared/primitives"
import { SDK_RESOURCES } from "@/lib/sdk-content"

export function Resources() {
  return (
    <Section id="resources" labelledBy="resources-title">
      <SectionHeading
        id="resources-title"
        eyebrow="Resources"
        title={
          <>
            Go <i className="font-light">deeper</i>
          </>
        }
      />
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SDK_RESOURCES.map((resource, index) => (
          <FadeIn as="li" key={resource.href} delay={(index % 3) * 70}>
            <a
              href={resource.href}
              className="group flex h-full items-start justify-between gap-6 border border-border bg-card p-6 transition-colors duration-300 hover:border-primary/60"
            >
              <span className="flex flex-col gap-2">
                <span className="text-sm uppercase">{resource.label}</span>
                <span className="text-sm leading-relaxed text-muted-foreground">{resource.description}</span>
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
              />
            </a>
          </FadeIn>
        ))}
      </ul>
    </Section>
  )
}
