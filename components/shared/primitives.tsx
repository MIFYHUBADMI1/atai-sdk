import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Pill } from "@/components/pill"
import { Button } from "@/components/ui/button"
import { isExternal } from "@/lib/sdk-links"
import { cn } from "@/lib/utils"

type SmartLinkProps = Omit<React.ComponentProps<"a">, "href"> & { href: string }

export function SmartLink({ href, children, ...props }: SmartLinkProps) {
  if (isExternal(href)) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    )
  }
  return (
    <Link href={href} {...props}>
      {children}
    </Link>
  )
}

export function ButtonLink({
  href,
  children,
  variant = "default",
  size = "sm",
  className,
  ...props
}: {
  href: string
  children: React.ReactNode
  variant?: "default" | "outline"
  size?: "default" | "sm" | "xs"
  className?: string
} & Pick<React.ComponentProps<"a">, "onMouseEnter" | "onMouseLeave" | "onFocus" | "onBlur"> & {
    [key: `data-${string}`]: string | undefined
  }) {
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <SmartLink href={href} {...props}>
        {children}
      </SmartLink>
    </Button>
  )
}

export function Section({
  id,
  children,
  className,
  labelledBy,
}: {
  id?: string
  children: React.ReactNode
  className?: string
  labelledBy?: string
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("container relative py-20 md:py-28", className)}>
      {children}
    </section>
  )
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  lead,
  align = "left",
  action,
}: {
  id: string
  eyebrow: string
  title: React.ReactNode
  lead?: string
  align?: "left" | "center"
  action?: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        align === "center" && "items-center text-center md:flex-col md:items-center",
      )}
    >
      <div className={cn("flex max-w-2xl flex-col gap-5", align === "center" && "items-center")}>
        <Pill className="self-start">{eyebrow}</Pill>
        <h2 id={id} className="font-sentient text-4xl leading-tight text-balance md:text-5xl">
          {title}
        </h2>
        {lead ? <p className="text-sm leading-relaxed text-muted-foreground text-pretty md:text-base">{lead}</p> : null}
      </div>
      {action}
    </div>
  )
}

export function TextLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <SmartLink
      href={href}
      className={cn(
        "group inline-flex items-center gap-1.5 text-sm uppercase text-primary transition-colors hover:text-primary/80",
        className,
      )}
    >
      {children}
      <ArrowUpRight
        aria-hidden="true"
        className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </SmartLink>
  )
}

export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center border border-border bg-background/60 px-2 py-1 text-xs text-muted-foreground">
      {children}
    </span>
  )
}
