"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { signUp } from "@/lib/data"
import { Button } from "@/components/ui/button"

export default function RegisterPage() {
  const router = useRouter()
  const [username, setUsername] = useState("")
  const [displayName, setDisplayName] = useState("")
  const [bio, setBio] = useState("")
  const [error, setError] = useState("")

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")

    const result = signUp(username.trim(), displayName.trim(), bio.trim())
    if (result.error) {
      setError(result.error)
      return
    }

    router.push("/feed")
    router.refresh()
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-xl border bg-card p-8">
        <h1 className="text-2xl font-bold text-foreground">Crear cuenta</h1>
        <p className="mt-1 text-sm text-muted-foreground">Unite a OnePost.</p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <div>
            <label htmlFor="username" className="text-sm font-medium text-foreground">
              Usuario
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-1 w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground outline-none transition focus:border-ring"
              placeholder="ej: tusnombre"
              autoComplete="username"
              required
            />
          </div>

          <div>
            <label htmlFor="displayName" className="text-sm font-medium text-foreground">
              Nombre
            </label>
            <input
              id="displayName"
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="mt-1 w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground outline-none transition focus:border-ring"
              placeholder="Tu nombre público"
              required
            />
          </div>

          <div>
            <label htmlFor="bio" className="text-sm font-medium text-foreground">
              Bio <span className="text-muted-foreground">(opcional)</span>
            </label>
            <textarea
              id="bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="mt-1 w-full resize-none rounded-lg border bg-background px-3 py-2 text-sm text-foreground outline-none transition focus:border-ring"
              placeholder="Contá algo sobre vos"
              rows={3}
            />
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <Button type="submit" className="w-full">
            Crear cuenta
          </Button>
        </form>
      </div>
    </div>
  )
}
