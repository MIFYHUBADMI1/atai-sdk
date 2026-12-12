"use client"

import dynamic from "next/dynamic"
import { useMemo, useState } from "react"
import { BackgroundContext } from "./background-context"

const GL = dynamic(() => import("@/components/gl").then((mod) => mod.GL), {
  ssr: false,
  loading: () => <div className="site-background-fallback" aria-hidden="true" />,
})

export function SiteBackground({ children }: { children: React.ReactNode }) {
  const [hovering, setHovering] = useState(false)
  const value = useMemo(() => ({ setHovering }), [])

  return (
    <BackgroundContext.Provider value={value}>
      <GL hovering={hovering} />
      <div className="site-content relative z-10">{children}</div>
    </BackgroundContext.Provider>
  )
}
