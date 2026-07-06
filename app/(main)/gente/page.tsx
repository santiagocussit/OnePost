import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Gente",
  description: "Descubrí personas en OnePost.",
}

export default function GentePage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 text-center">
      <h1 className="text-3xl font-bold text-foreground">Gente</h1>
      <p className="max-w-md text-muted-foreground">
        Acá vas a poder descubrir y seguir a otras personas en OnePost.
      </p>
      <Link href="/feed">
        <Button>Ir al feed</Button>
      </Link>
    </div>
  )
}
