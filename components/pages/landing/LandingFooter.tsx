export function LandingFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} OnePost. Todos los derechos reservados.
        </p>
        <p className="text-xs text-muted-foreground/60">
          Construido con la idea de que menos es más.
        </p>
      </div>
    </footer>
  )
}
