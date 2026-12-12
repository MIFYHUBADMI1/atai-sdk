import { SDK_FEATURES } from "@/lib/sdk-content"

export function NamespaceMarquee() {
  const items = SDK_FEATURES.map((feature) => feature.namespace)
  return (
    <div className="sdk-marquee relative overflow-hidden border-y border-border/70 bg-background/65 py-5">
      <p className="sr-only">{`Namespaces: ${items.join(", ")}`}</p>
      <div aria-hidden="true" className="sdk-marquee-track flex w-max gap-12">
        {[...items, ...items].map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-12 text-sm text-foreground/75">
            {item}
            <span className="inline-block size-1.5 rotate-45 bg-primary/70" />
          </span>
        ))}
      </div>
    </div>
  )
}
