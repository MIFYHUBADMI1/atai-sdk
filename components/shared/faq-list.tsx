import { Plus } from "lucide-react"
import type { SdkFaq } from "@/lib/sdk-content"

export function FaqList({ items }: { items: SdkFaq[] }) {
  return (
    <div className="border border-border bg-card">
      {items.map((item, index) => (
        <details key={item.question} className="sdk-faq-item group border-border [&:not(:first-child)]:border-t" open={index === 0}>
          <summary className="flex cursor-pointer items-center justify-between gap-6 p-5 text-left transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary md:p-6">
            <h3 className="text-sm uppercase md:text-base">{item.question}</h3>
            <Plus aria-hidden="true" className="sdk-faq-icon size-5 shrink-0 text-primary" />
          </summary>
          <p className="max-w-3xl px-5 pb-6 text-sm leading-relaxed text-muted-foreground text-pretty md:px-6">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  )
}
