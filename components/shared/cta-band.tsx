import { ButtonLink, TextLink } from "@/components/shared/primitives"
import { FadeIn } from "@/components/sdk-ui"

export function CtaBand({
  title,
  lead,
  primary,
  secondary,
  tertiary,
}: {
  title: React.ReactNode
  lead: string
  primary: { label: string; href: string }
  secondary?: { label: string; href: string }
  tertiary?: { label: string; href: string }
}) {
  return (
    <section aria-labelledby="final-cta" className="sdk-hero-scrim container relative py-24 md:py-36">
      <FadeIn className="flex flex-col items-center gap-8 text-center">
        <h2 id="final-cta" className="max-w-3xl font-sentient text-5xl leading-tight text-balance md:text-6xl">
          {title}
        </h2>
        <p className="max-w-xl text-sm leading-relaxed text-muted-foreground text-pretty md:text-base">{lead}</p>
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <ButtonLink href={primary.href} data-atai-conversion="signup_started">
            {primary.label}
          </ButtonLink>
          {secondary ? (
            <ButtonLink href={secondary.href} variant="outline">
              {secondary.label}
            </ButtonLink>
          ) : null}
        </div>
        {tertiary ? <TextLink href={tertiary.href}>{tertiary.label}</TextLink> : null}
      </FadeIn>
    </section>
  )
}
