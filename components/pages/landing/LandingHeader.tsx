"use client"

import { useRef, useState } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { Dock, DockIcon } from "@/components/ui/dock"
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import Link from "next/link"

gsap.registerPlugin(useGSAP)

export function LandingHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navRef = useRef<HTMLDivElement>(null)
  const linksRef = useRef<HTMLAnchorElement[]>([])

  useGSAP(
    () => {
      linksRef.current.forEach((link) => {
        const line = link.querySelector("[data-line]")
        if (!line) return

        link.addEventListener("mouseenter", () => {
          gsap.to(line, { scaleX: 1, duration: 0.3, ease: "power2.out" })
        })
        link.addEventListener("mouseleave", () => {
          gsap.to(line, { scaleX: 0, duration: 0.3, ease: "power2.out" })
        })
      })
    },
    { scope: navRef },
  )

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <div className="relative w-full max-w-6xl">
        <Dock
          direction="middle"
          fullWidth
          disableMagnification
          className="w-full rounded-2xl border bg-background/80"
        >
          <div className="flex items-center gap-6 px-4">
            <Link href="/" className="flex shrink-0 items-center gap-2">
              <span className="text-lg font-bold text-foreground">OnePost</span>
            </Link>

            <nav ref={navRef} className="hidden items-center gap-4 sm:flex">
              <Link
                ref={(el) => { if (el) linksRef.current[0] = el }}
                href="/"
                className="group relative text-sm text-muted-foreground transition hover:text-foreground"
              >
                Inicio
                <span
                  data-line
                  className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-foreground transition-transform"
                />
              </Link>
              <Link
                ref={(el) => { if (el) linksRef.current[1] = el }}
                href="/feed"
                className="group relative text-sm text-muted-foreground transition hover:text-foreground"
              >
                Feed
                <span
                  data-line
                  className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-foreground transition-transform"
                />
              </Link>
              <Link
                ref={(el) => { if (el) linksRef.current[2] = el }}
                href="/publico"
                className="group relative text-sm text-muted-foreground transition hover:text-foreground"
              >
                Público
                <span
                  data-line
                  className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-foreground transition-transform"
                />
              </Link>
              <Link
                ref={(el) => { if (el) linksRef.current[3] = el }}
                href="/gente"
                className="group relative text-sm text-muted-foreground transition hover:text-foreground"
              >
                Gente
                <span
                  data-line
                  className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-foreground transition-transform"
                />
              </Link>
            </nav>
          </div>

          <div className="flex-1" />

          <div className="flex items-center gap-2 px-4">
            <DockIcon className="hidden rounded-full sm:flex hover:bg-accent">
              <AnimatedThemeToggler
                variant="circle"
                className="flex items-center justify-center text-muted-foreground transition hover:text-foreground"
              />
            </DockIcon>

            <div className="hidden items-center gap-2 sm:flex">
              <Link href="/login">
                <Button
                  variant="ghost"
                  size="sm"
                  className="relative text-muted-foreground after:absolute after:inset-0 after:rounded-md after:transition-all after:duration-300 hover:text-foreground hover:after:shadow-[inset_0_0_20px_rgba(255,255,255,0.05)]"
                >
                  Entrar
                </Button>
              </Link>
              <Link href="/register">
                <Button size="sm">Registrarse</Button>
              </Link>
            </div>

            <button
              type="button"
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
              className="flex size-9 items-center justify-center rounded-full text-muted-foreground transition hover:bg-accent hover:text-foreground sm:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </Dock>

        {menuOpen && (
          <nav className="absolute inset-x-0 top-full mt-2 rounded-2xl border bg-background/80 p-4 backdrop-blur-xl sm:hidden">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 px-3 py-2">
                <img
                  src="/icon.svg"
                  alt="OnePost"
                  className="size-6 rounded-md"
                />
                <span className="text-base font-bold text-foreground">OnePost</span>
              </div>
              <hr className="border" />
              <Link
                href="/"
                className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition hover:bg-accent hover:text-foreground"
                onClick={() => setMenuOpen(false)}
              >
                Inicio
              </Link>
              <Link
                href="/feed"
                className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition hover:bg-accent hover:text-foreground"
                onClick={() => setMenuOpen(false)}
              >
                Feed
              </Link>
              <Link
                href="/publico"
                className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition hover:bg-accent hover:text-foreground"
                onClick={() => setMenuOpen(false)}
              >
                Público
              </Link>
              <Link
                href="/gente"
                className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition hover:bg-accent hover:text-foreground"
                onClick={() => setMenuOpen(false)}
              >
                Gente
              </Link>
              <hr className="border" />
              <div className="flex items-center gap-2">
                <DockIcon className="rounded-full hover:bg-accent">
                  <AnimatedThemeToggler
                    variant="circle"
                    className="flex items-center justify-center text-muted-foreground transition hover:text-foreground"
                  />
                </DockIcon>
                <span className="text-sm text-muted-foreground">Tema</span>
              </div>
              <hr className="border" />
              <Link
                href="/login"
                className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition hover:bg-accent hover:text-foreground"
                onClick={() => setMenuOpen(false)}
              >
                Entrar
              </Link>
              <Link
                href="/register"
                onClick={() => setMenuOpen(false)}
              >
                <Button className="w-full">Registrarse</Button>
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
