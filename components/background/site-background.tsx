"use client"

import { Leva } from "leva"
import { useMemo, useState } from "react"
import { GL } from "@/components/gl"
import { BackgroundContext } from "./background-context"

export function SiteBackground({ children }: { children: React.ReactNode }) {
  const [hovering, setHovering] = useState(false)
  const value = useMemo(() => ({ setHovering }), [])

  return (
    <BackgroundContext.Provider value={value}>
      <GL hovering={hovering} />
      <Leva hidden />
      {children}
    </BackgroundContext.Provider>
  )
}
