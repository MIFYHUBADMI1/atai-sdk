"use client"

import { useEffect } from "react"
import { SdkSiteFooter } from "@/components/sdk-site-footer"
import { SdkSiteHeader } from "@/components/sdk-site-header"
import { Button } from "@/components/ui/button"

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <>
      <SdkSiteHeader />
      <main id="main-content" className="relative flex min-h-svh flex-col justify-center">
        <div className="sdk-hero-scrim container py-32 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-primary">Something went wrong</p>
          <h1 className="mt-6 font-sentient text-5xl leading-tight text-balance md:text-6xl">
            The page hit an unexpected error.
          </h1>
          <p className="mx-auto mt-6 max-w-[520px] text-sm leading-relaxed text-foreground/75 text-balance sm:text-base">
            Try again. If it keeps happening, email{" "}
            <a href="mailto:security@atai.ink" className="text-primary transition-colors hover:text-primary/80">
              security@atai.ink
            </a>
            .
          </p>
          <div className="mt-10 flex justify-center">
            <Button onClick={reset} size="sm">
              Try again
            </Button>
          </div>
        </div>
      </main>
      <SdkSiteFooter />
    </>
  )
}
