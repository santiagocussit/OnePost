"use client"

import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Button } from "@/components/ui/button"
import Link from "next/link"

gsap.registerPlugin(ScrollTrigger)

export function HeroSection() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const els = root.current?.querySelectorAll("[data-animate]")
      if (!els) return

      gsap.from(els, {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "power3.out",
      })
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      className="relative flex min-h-[calc(100vh-10rem)] flex-col items-center justify-center overflow-hidden px-4 pt-28 text-center"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,color-mix(in_oklch,var(--foreground) 5%,transparent)_0%,transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,transparent_0%,transparent_60%,var(--background)_100%)]"
      />

      <span
        data-animate
        className="mb-6 inline-block rounded-full border bg-muted/50 px-4 py-1.5 text-xs font-medium text-muted-foreground"
      >
        Beta privada
      </span>

      <h1
        data-animate
        className="text-balance text-4xl font-bold leading-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
      >
        Un solo mensaje.
        <br />
        <span className="bg-gradient-to-r from-foreground/80 to-muted-foreground bg-clip-text text-transparent">
          Cada 24 horas.
        </span>
      </h1>

      <p
        data-animate
        className="mt-6 max-w-2xl text-balance text-base leading-relaxed text-muted-foreground sm:text-lg"
      >
        OnePost es una red social donde cada palabra cuenta.
        Publicás <strong className="text-foreground">una sola vez al día</strong>,
        sin feed infinito, sin ruido. Solo contenido pensado, escrito con intención.
      </p>

      <div
        data-animate
        className="mt-10 flex flex-wrap items-center justify-center gap-4"
      >
        <Link href="/register">
          <Button size="lg" className="h-12 px-8 text-base transition-transform active:scale-95">
            Unirse a la espera
          </Button>
        </Link>
        <Link href="/feed">
          <Button
            variant="outline"
            size="lg"
            className="h-12 px-8 text-base transition-transform active:scale-95"
          >
            Ver feed público
          </Button>
        </Link>
      </div>
    </section>
  )
}
