"use client"

import { useBackground } from "@/components/background/background-context"
import { Pill } from "@/components/pill"
import { CopyButton } from "@/components/sdk-ui"
import { ButtonLink, TextLink } from "@/components/shared/primitives"
import { SDK_DOWNLOADS_LABEL, SDK_INSTALL, SDK_VERSION } from "@/lib/sdk-content"
import { docsLink, playgroundLink, registerLink } from "@/lib/sdk-links"

export function Hero() {
  const { setHovering } = useBackground()
  const hoverProps = {
    onMouseEnter: () => setHovering(true),
    onMouseLeave: () => setHovering(false),
    onFocus: () => setHovering(true),
    onBlur: () => setHovering(false),
  }

  return (
    <section aria-labelledby="hero-title" className="relative flex min-h-svh flex-col justify-end pt-36">
      <div className="container flex flex-col items-center pb-16 text-center">
        <Pill className="mb-6">{`v${SDK_VERSION} · ${SDK_DOWNLOADS_LABEL} weekly downloads`}</Pill>
        <h1 id="hero-title" className="font-sentient text-5xl leading-tight text-balance sm:text-6xl md:text-7xl">
          One key. <br />
          <i className="font-light">Every</i> capability.
        </h1>
        <p className="mt-8 max-w-[480px] text-sm leading-relaxed text-foreground/60 text-balance sm:text-base">
          The typed TypeScript client for AI, payments, analytics, email, maps and more. One project-scoped key, one credit
          meter.
        </p>

        <div className="mt-10 flex items-center gap-1 border border-border bg-background/75 py-1 pr-1 pl-4 text-sm text-foreground/80">
          <span aria-hidden="true" className="text-primary">
            $
          </span>
          <code className="ml-2">{SDK_INSTALL}</code>
          <CopyButton value={SDK_INSTALL} label="Copy install command" />
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <ButtonLink href={registerLink()} {...hoverProps}>
            [Start building free]
          </ButtonLink>
          <ButtonLink href={docsLink()} variant="outline">
            Read the docs
          </ButtonLink>
        </div>
        <TextLink href={playgroundLink()} className="mt-6">
          Try the playground
        </TextLink>
      </div>
    </section>
  )
}
