"use client"

import type { ReactNode } from "react"
import { Lenis } from "lenis/react"

export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <Lenis root options={{ lerp: 0.08, duration: 1.2 }}>
      {children}
    </Lenis>
  )
}
