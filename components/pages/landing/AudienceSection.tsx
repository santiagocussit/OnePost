"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"

const audiences = [
  {
    title: "Escritores",
    desc: "Que quieren compartir una idea por día sin la presión de publicar constantemente.",
  },
  {
    title: "Lectores",
    desc: "Cansados del ruido digital. Un feed donde cada post vale la pena leer.",
  },
  {
    title: "Creadores",
    desc: "Que buscan una audiencia atenta, no masiva. Calidad sobre cantidad.",
  },
  {
    title: "Pensadores",
    desc: "Gente que reflexiona antes de escribir y valora la comunicación consciente.",
  },
  {
    title: "Curiosos",
    desc: "De todo el mundo, explorando formas más humanas de conectarse en línea.",
  },
  {
    title: "Minimalistas",
    desc: "Que reducen lo superfluo para enfocarse en lo que realmente importa.",
  },
]

export function AudienceSection() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return

    const cards = el.querySelectorAll("[data-card]")
    if (!cards.length) return

    gsap.set(cards, { opacity: 0, y: 40 })

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          gsap.to(cards, {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out",
          })
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )

    observer.observe(el)

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={root}
      className="mx-auto max-w-6xl px-4 py-24 sm:py-32"
      id="audiencia"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-balance text-3xl font-bold text-foreground sm:text-4xl">
          Hecho para personas de todo el mundo
        </h2>
        <p className="mt-4 text-muted-foreground">
          OnePost no es para todos. Es para cualquiera que quiera decir algo — y decirlo bien.
        </p>
      </div>

      <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {audiences.map((item) => (
          <article
            key={item.title}
            data-card
            className="group rounded-xl border bg-card/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border hover:bg-accent hover:shadow-lg"
          >
            <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
