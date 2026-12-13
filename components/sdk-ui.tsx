"use client"

import {
  AudioLines,
  BarChart3,
  Bell,
  Calendar,
  Check,
  Copy,
  CreditCard,
  Database,
  Gauge,
  Globe,
  KeyRound,
  Layers,
  Mail,
  MapPin,
  RotateCw,
  Search,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { trackEvent } from "@/lib/analytics"
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion"
import { cn } from "@/lib/utils"
import type { SdkIconName } from "@/lib/sdk-content"

const ICONS: Record<SdkIconName, LucideIcon> = {
  sparkles: Sparkles,
  "credit-card": CreditCard,
  "bar-chart": BarChart3,
  mail: Mail,
  search: Search,
  "map-pin": MapPin,
  bell: Bell,
  database: Database,
  layers: Layers,
  calendar: Calendar,
  globe: Globe,
  audio: AudioLines,
  key: KeyRound,
  shield: ShieldCheck,
  rotate: RotateCw,
  gauge: Gauge,
}

export function SdkIcon({ name, className }: { name: SdkIconName; className?: string }) {
  const Icon = ICONS[name]
  return <Icon aria-hidden="true" className={cn("size-5", className)} />
}

export function SdkIconTile({ name, className }: { name: SdkIconName; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex size-10 shrink-0 items-center justify-center border border-primary/40 bg-primary/10 text-primary",
        className,
      )}
    >
      <SdkIcon name={name} />
    </span>
  )
}

function useInView<T extends Element>(options?: IntersectionObserverInit) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === "undefined") {
      setInView(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true)
        observer.disconnect()
      }
    }, options ?? { rootMargin: "0px 0px -10% 0px" })
    observer.observe(node)
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return { ref, inView }
}

export function FadeIn({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  as?: "div" | "li" | "section"
}) {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <Tag
      ref={ref as React.Ref<never>}
      data-reveal={inView ? "in" : "out"}
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
      className={cn("sdk-reveal", className)}
    >
      {children}
    </Tag>
  )
}

export function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const { ref, inView } = useInView<HTMLSpanElement>()
  const reduced = usePrefersReducedMotion()
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    if (!inView || reduced || value === 0) return
    let frame = 0
    const duration = 1400
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(value * eased))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, reduced, value])

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString("en-US")}
      {suffix}
    </span>
  )
}

export function CopyButton({
  value,
  label = "Copy",
  snippet,
  className,
}: {
  value: string
  label?: string
  snippet?: string
  className?: string
}) {
  const [copied, setCopied] = useState(false)
  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      trackEvent("code_copied", snippet ? { snippet } : undefined)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }
  return (
    <>
      <button
        type="button"
        onClick={onCopy}
        aria-label={copied ? "Copied" : label}
        className={cn(
          "inline-flex size-8 items-center justify-center text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary",
          className,
        )}
      >
        {copied ? <Check className="size-4 text-primary" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </>
  )
}

function CodeLine({ line }: { line: string }) {
  const trimmed = line.trimStart()
  const commentAt = trimmed.startsWith("//") ? line.indexOf("//") : line.indexOf(" // ")
  if (commentAt === -1) return <>{line || " "}</>
  return (
    <>
      {line.slice(0, commentAt)}
      <span className="text-muted-foreground/70">{line.slice(commentAt)}</span>
    </>
  )
}

export function SdkCodeWindow({
  title,
  language = "ts",
  code,
  className,
}: {
  title: string
  language?: string
  code: string
  className?: string
}) {
  return (
    <figure className={cn("min-w-0 border border-border bg-card", className)}>
      <figcaption className="flex items-center justify-between gap-4 border-b border-border px-4 py-2">
        <span className="flex min-w-0 items-center gap-3 text-xs text-muted-foreground">
          <span className="inline-block size-2 shrink-0 rounded-full bg-primary shadow-glow shadow-primary/50" />
          <span className="truncate">{title}</span>
        </span>
        <span className="flex items-center gap-2">
          <span className="text-xs uppercase text-muted-foreground/70">{language}</span>
          <CopyButton value={code} label={`Copy ${title}`} snippet={title} />
        </span>
      </figcaption>
      <pre className="overflow-x-auto p-4 text-sm leading-6 text-foreground/90">
        <code>
          {code.split("\n").map((line, index) => (
            <span key={index} className="block">
              <CodeLine line={line} />
            </span>
          ))}
        </code>
      </pre>
    </figure>
  )
}
