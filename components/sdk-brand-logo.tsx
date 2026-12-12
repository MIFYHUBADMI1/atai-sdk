import { cn } from "@/lib/utils"

export function SdkBrandLogo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <svg viewBox="0 0 34 32" aria-hidden="true" className="h-7 w-auto shrink-0 text-foreground">
        <path
          fill="currentColor"
          d="M13.29 19.22V31.7H6.44v-6.05H0v-6.43h6.44Zm10.06-9.46v12.48h-6.84v-6.05h-6.45V9.76h6.45ZM33.42.3v12.48h-6.85V6.73h-6.44V.3Z"
        />
      </svg>
      <span className="font-sentient text-2xl leading-none tracking-tight">Atai</span>
      <span className="border border-primary/60 px-1.5 py-0.5 text-[11px] uppercase leading-none tracking-widest text-primary">
        SDK
      </span>
    </span>
  )
}
