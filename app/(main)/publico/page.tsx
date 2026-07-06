import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Feed Público",
  description: "Explorá los mensajes públicos de OnePost.",
}

export default function PublicoPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 text-center">
      <h1 className="text-3xl font-bold text-foreground">Feed Público</h1>
      <p className="max-w-md text-muted-foreground">
        Acá vas a poder explorar todos los mensajes públicos de la comunidad OnePost.
      </p>
      <Link href="/feed">
        <Button>Ir al feed</Button>
      </Link>
    </div>
  )
}
