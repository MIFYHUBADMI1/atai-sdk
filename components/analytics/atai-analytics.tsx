"use client"

import Script from "next/script"
import { useEffect } from "react"
import { trackConversion, trackEvent } from "@/lib/analytics"

const SCRIPT_SRC = "https://atai.ink/atai-analytics.js"
const PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_ATAI_PUBLISHABLE_KEY

// Queued before the deferred script loads, so an early event is not dropped.
const BOOTSTRAP = `window.ataiAnalytics=window.ataiAnalytics||{q:[]};["track","event","conversion","identify","pageview","flush","optOut","optIn"].forEach(function(m){window.ataiAnalytics[m]=window.ataiAnalytics[m]||function(){window.ataiAnalytics.q.push([m,arguments])}});`

const scriptProps = PUBLISHABLE_KEY
  ? {
      id: "atai-analytics",
      src: SCRIPT_SRC,
      strategy: "afterInteractive" as const,
      crossOrigin: "anonymous" as const,
      "data-atai-key": PUBLISHABLE_KEY,
    }
  : null

export function AtaiAnalytics() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return
      const target = event.target.closest<HTMLElement>("[data-atai-conversion],[data-atai-event]")
      if (!target) return
      const conversion = target.dataset.ataiConversion
      if (conversion) {
        trackConversion(conversion)
        return
      }
      const name = target.dataset.ataiEvent
      if (name) trackEvent(name)
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [])

  if (!scriptProps) return null

  return (
    <>
      {/* App Router equivalent of _document.js: the root layout is where a
          beforeInteractive script belongs, so the queue exists before hydration. */}
      {/* eslint-disable-next-line @next/next/no-before-interactive-script-outside-document */}
      <Script
        id="atai-analytics-bootstrap"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: BOOTSTRAP }}
      />
      <Script {...scriptProps} />
    </>
  )
}
