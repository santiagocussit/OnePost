"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { signOut } from "@/lib/data"
import { Button } from "@/components/ui/button"
import type { User } from "@/types/database.types"

interface NavbarProps {
  user: User | null
}

export function Navbar({ user }: NavbarProps) {
  const router = useRouter()

  function handleSignOut() {
    signOut()
    router.push("/")
    router.refresh()
  }

  if (!user) {
    return (
      <header className="border-b bg-background">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-xl font-bold text-foreground">
            OnePost
          </Link>
          <div className="flex items-center gap-2">
            <Link href="/login">
              <Button variant="ghost" size="sm">
                Entrar
              </Button>
            </Link>
            <Link href="/register">
              <Button size="sm">Registrarse</Button>
            </Link>
          </div>
        </nav>
      </header>
    )
  }

  return (
    <header className="border-b bg-background">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-xl font-bold text-foreground">
            OnePost
          </Link>
          <div className="hidden items-center gap-4 sm:flex">
            <Link href="/feed" className="text-sm text-muted-foreground transition hover:text-foreground">
              Feed
            </Link>
            <Link href={`/profile/${user.username}`} className="text-sm text-muted-foreground transition hover:text-foreground">
              Perfil
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link href={`/profile/${user.username}`} className="text-sm text-muted-foreground hover:text-foreground">
            {user.displayName}
          </Link>
          <Button variant="ghost" size="sm" onClick={handleSignOut}>
            Salir
          </Button>
        </div>
      </nav>
    </header>
  )
}
