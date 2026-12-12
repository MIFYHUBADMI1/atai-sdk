import { Check, Minus } from "lucide-react"

export type ComparisonRow = { label: string; stitched: string; atai: string }

export function Comparison({ rows }: { rows: ComparisonRow[] }) {
  return (
    <div className="grid border border-border bg-card lg:grid-cols-[10rem_1fr_1fr]">
      <div className="hidden border-b border-border p-5 lg:block" />
      <p className="border-b border-border p-5 text-xs uppercase tracking-widest text-muted-foreground max-lg:hidden">
        Stitching providers
      </p>
      <p className="border-b border-border p-5 text-xs uppercase tracking-widest text-primary max-lg:hidden">
        One Atai key
      </p>
      {rows.map((row) => (
        <div key={row.label} className="sdk-compare-row grid gap-3 p-5 lg:col-span-3 lg:grid-cols-subgrid lg:gap-0 lg:p-0">
          <p className="text-xs uppercase tracking-widest text-foreground lg:p-5">{row.label}</p>
          <p className="flex gap-3 text-sm leading-relaxed text-muted-foreground lg:p-5">
            <Minus aria-hidden="true" className="mt-1 size-4 shrink-0" />
            <span>
              <span className="sr-only">Stitching providers: </span>
              {row.stitched}
            </span>
          </p>
          <p className="flex gap-3 text-sm leading-relaxed text-foreground lg:p-5">
            <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
            <span>
              <span className="sr-only">One Atai key: </span>
              {row.atai}
            </span>
          </p>
        </div>
      ))}
    </div>
  )
}
