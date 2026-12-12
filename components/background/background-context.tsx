"use client"

import { createContext, useContext } from "react"

type BackgroundContextValue = {
  setHovering: (hovering: boolean) => void
}

export const BackgroundContext = createContext<BackgroundContextValue>({
  setHovering: () => {},
})

export const useBackground = () => useContext(BackgroundContext)
