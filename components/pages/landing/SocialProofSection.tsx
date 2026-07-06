"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { Marquee } from "@/components/ui/marquee"

const posts = [
  { user: "Ana", handle: "@ana", text: "Hoy aprendi que menos es mas. Un post, un pensamiento, un dia." },
  { user: "Mateo", handle: "@mateo", text: "Llevo 30 dias publicando una idea por dia. Nunca habia escrito tanto con tan poco." },
  { user: "Luna", handle: "@luna", text: "OnePost me obliga a preguntarme: esto realmente importa?" },
  { user: "Santi", handle: "@santi", text: "El feed respira. No hay scrolling infinito. Es como leer cartas." },
  { user: "Cami", handle: "@cami", text: "Publicar una vez al dia me hizo mejor escritora. Y mejor lectora." },
  { user: "Juan", handle: "@juan", text: "Al principio me frustraba. Ahora elijo mis palabras como si fueran la ultima." },
  { user: "Valen", handle: "@valen", text: "Dejo de postear en otras redes. OnePost es lo unico que necesito." },
  { user: "Sofi", handle: "@sofi", text: "Cada dia elijo una idea. Una sola. Y la comparto con el mundo." },
]

const firstRow = posts.slice(0, 4)
const secondRow = posts.slice(4)

function PostCard({ user, handle, text }: { user: string; handle: string; text: string }) {
  return (
    <figure className="w-72 shrink-0 rounded-xl border bg-card/60 p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-full border bg-muted text-xs font-semibold text-muted-foreground">
          {user[0]}
        </div>
        <div>
          <p className="text-sm font-medium text-foreground">{user}</p>
          <p className="text-xs text-muted-foreground">{handle}</p>
        </div>
      </div>
      <blockquote className="mt-3 text-sm leading-relaxed text-muted-foreground">
        &ldquo;{text}&rdquo;
      </blockquote>
    </figure>
  )
}

export function SocialProofSection() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return

    const title = el.querySelector("[data-title]")
    const marquees = el.querySelectorAll("[data-marquee]")

    if (title) gsap.set(title, { opacity: 0, y: 30 })
    marquees.forEach((m) => gsap.set(m, { opacity: 0, scale: 0.95 }))

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          if (title) {
            gsap.to(title, { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" })
          }
          if (marquees.length) {
            gsap.to(marquees, {
              opacity: 1,
              scale: 1,
              duration: 0.5,
              stagger: 0.15,
              ease: "power2.out",
            })
          }
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )

    observer.observe(el)

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={root} className="py-24 sm:py-32" id="comunidad">
      <div className="mx-auto max-w-2xl px-4 text-center">
        <h2
          data-title
          className="text-balance text-3xl font-bold text-foreground sm:text-4xl"
        >
          Se unen cada día
        </h2>
        <p data-title className="mt-4 text-muted-foreground">
          Personas de todo el mundo están eligiendo publicar menos, pero decir más.
        </p>
      </div>

      <div className="relative mt-16 overflow-hidden" data-marquee>
        <Marquee pauseOnHover className="py-2 [--duration:50s]">
          {firstRow.map((post) => (
            <PostCard key={post.user} {...post} />
          ))}
        </Marquee>
        <Marquee reverse pauseOnHover className="py-2 [--duration:50s]">
          {secondRow.map((post) => (
            <PostCard key={post.user} {...post} />
          ))}
        </Marquee>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-background to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-background to-transparent"
        />
      </div>
    </section>
  )
}
