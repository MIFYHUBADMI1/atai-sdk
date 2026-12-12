import type { Metadata } from "next"
import { SdkSiteFooter } from "@/components/sdk-site-footer"
import { SdkSiteHeader } from "@/components/sdk-site-header"
import { ButtonLink } from "@/components/shared/primitives"
import { docsLink, featuresLink } from "@/lib/sdk-links"

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <>
      <SdkSiteHeader />
      <main id="main-content" className="relative flex min-h-svh flex-col justify-center">
        <div className="sdk-hero-scrim container py-32 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-primary">404</p>
          <h1 className="mt-6 font-sentient text-5xl leading-tight text-balance md:text-6xl">
            This page is not in the SDK.
          </h1>
          <p className="mx-auto mt-6 max-w-[520px] text-sm leading-relaxed text-foreground/75 text-balance sm:text-base">
            The link may be old, or the capability may have moved. Start from the feature index or the docs.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ButtonLink href="/">Back to the SDK</ButtonLink>
            <ButtonLink href={featuresLink()} variant="outline">
              Browse features
            </ButtonLink>
            <ButtonLink href={docsLink()} variant="outline">
              Read the docs
            </ButtonLink>
          </div>
        </div>
      </main>
      <SdkSiteFooter />
    </>
  )
}
