import type { Metadata } from "next"
import { SiteHeader } from "@/components/layout/site-header"
import { DiscoveryView } from "@/components/events/discovery-view"
import { EVENTS } from "@/lib/events"

export const metadata: Metadata = {
  title: "Discover — Playly",
  description:
    "Browse local tennis, padel, and recreational sports events with live court availability.",
}

export default function DiscoverPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <SiteHeader />
      <main className="page-shell flex-1 py-8">
        <DiscoveryView events={EVENTS} />
      </main>
      <footer className="border-t border-outline-variant">
        <div className="page-shell flex flex-col items-center justify-between gap-2 py-6 text-center sm:flex-row sm:text-left">
          <span className="type-body-sm text-on-surface-variant">
            Playly · Sports event discovery &amp; booking
          </span>
          <div className="type-label-md flex items-center gap-4 text-on-surface-variant">
            <span>Privacy</span>
            <span>Terms</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
