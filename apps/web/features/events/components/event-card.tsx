import { Calendar, MapPin } from "lucide-react"
import { cn } from "cn"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  formatEventTime,
  formatPrice,
  formatSport,
  type Event,
} from "../lib/events"

const SPORT_VARIANT = {
  tennis: "default",
  padel: "tertiary",
} as const

function spotsBadge(event: Event): {
  variant: "default" | "warning" | "error"
  label: string
} {
  if (event.spotsLeft === 0) return { variant: "error", label: "Full" }
  if (event.spotsLeft <= 2) {
    return { variant: "warning", label: `${event.spotsLeft} spots left` }
  }
  return { variant: "default", label: `${event.spotsLeft} spots left` }
}

function EventCard({ event }: { event: Event }) {
  const spots = spotsBadge(event)

  return (
    <article className="flex flex-col gap-4 rounded-lg border border-outline-variant bg-surface-container-lowest p-4">
      <header className="flex items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={SPORT_VARIANT[event.sport]}>
            {formatSport(event.sport)}
          </Badge>
          <Badge variant="neutral">{event.levelLabel}</Badge>
        </div>
        <span
          className={cn(
            "type-label-lg tabular-nums shrink-0",
            event.priceCents === 0 ? "text-primary" : "text-on-surface"
          )}
        >
          {formatPrice(event.priceCents)}
        </span>
      </header>

      <div className="flex flex-col gap-2">
        <h3 className="type-headline-sm text-on-surface">{event.title}</h3>
        <p className="type-body-md flex items-start gap-2 text-on-surface-variant">
          <MapPin aria-hidden className="mt-0.5 size-4 shrink-0" />
          <span>{event.venue}</span>
        </p>
        <p className="type-mono-sm flex items-start gap-2 text-on-surface-variant">
          <Calendar aria-hidden className="mt-0.5 size-4 shrink-0" />
          <span>{formatEventTime(event)}</span>
        </p>
      </div>

      <footer className="mt-auto flex items-center justify-between gap-3 border-t border-outline-variant pt-3">
        <Badge variant={spots.variant} numeric>
          {spots.label}
        </Badge>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            View details
          </Button>
          <Button size="sm" disabled={event.spotsLeft === 0}>
            Register
          </Button>
        </div>
      </footer>
    </article>
  )
}

export { EventCard }
