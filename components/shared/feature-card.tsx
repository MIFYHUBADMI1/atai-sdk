import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { SdkIconTile } from "@/components/sdk-ui"
import type { SdkFeature } from "@/lib/sdk-content"
import { featureLink } from "@/lib/sdk-links"

export function FeatureCard({ feature, showOperations = false }: { feature: SdkFeature; showOperations?: boolean }) {
  return (
    <Link
      href={featureLink(feature.slug)}
      className="group flex h-full flex-col gap-5 border border-border bg-card p-6 transition-colors duration-300 hover:border-primary/60 focus-visible:outline-2 focus-visible:outline-primary"
    >
      <div className="flex items-start justify-between gap-4">
        <SdkIconTile name={feature.icon} />
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
        />
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="font-sentient text-2xl leading-tight">{feature.shortName}</h3>
        <p className="text-xs text-primary/90">{feature.namespace}</p>
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{feature.tagline}</p>
      {showOperations ? (
        <ul aria-label={`${feature.shortName} operations`} className="mt-auto flex flex-wrap gap-2">
          {feature.operations.map((operation) => (
            <li key={operation} className="border border-border px-2 py-1 text-xs text-muted-foreground">
              {operation}
            </li>
          ))}
        </ul>
      ) : null}
    </Link>
  )
}
