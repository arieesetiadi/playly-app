import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <main className="min-h-dvh bg-background">
      <div className="page-shell flex min-h-dvh flex-col justify-center gap-4 py-16">
        <h1 className="type-display-lg">Playly</h1>
        <p className="type-body-lg max-w-xl text-on-surface-variant">
          Find and book recreational sports events — tennis, padel, and local
          club play.
        </p>
        <div>
          <Button asChild>
            <Link href="/styleguide">Open style guide</Link>
          </Button>
        </div>
      </div>
    </main>
  )
}
