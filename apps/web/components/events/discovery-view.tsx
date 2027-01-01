"use client"

import { useMemo, useState } from "react"
import { Calendar, Check, MapPin, Search, SearchX, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Chip } from "@/components/ui/chip"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select } from "@/components/ui/select"
import { EventCard } from "@/components/events/event-card"
import {
  applyEventFilters,
  type EventFilters,
  type SortKey,
} from "@/lib/events/filter"
import type { Event } from "@/lib/events"

const DEFAULT_LOCATION = "San Francisco, CA"

const PILL_SELECT =
  "type-label-md h-8 w-auto rounded-full border-outline-variant py-0 pl-3 pr-8"

const SPORT_OPTIONS = ["all", "tennis", "padel"] as const
const DATE_OPTIONS = ["any", "weekend", "next-7-days"] as const
const LEVEL_OPTIONS = ["all", "beginner", "intermediate", "advanced"] as const
const PRICE_OPTIONS = ["any", "free", "under-25"] as const
const SORT_OPTIONS = ["soonest", "price", "spots"] as const

function parseOption<T extends string>(
  options: readonly T[],
  value: string,
  fallback: T
): T {
  return options.find((option) => option === value) ?? fallback
}

function DiscoveryView({ events }: { events: Event[] }) {
  const [sport, setSport] = useState<EventFilters["sport"]>("all")
  const [location, setLocation] = useState(DEFAULT_LOCATION)
  const [date, setDate] = useState<EventFilters["date"]>("any")
  const [level, setLevel] = useState<EventFilters["level"]>("all")
  const [price, setPrice] = useState<EventFilters["price"]>("any")
  const [onlyAvailable, setOnlyAvailable] = useState(false)
  const [sort, setSort] = useState<SortKey>("soonest")

  const visibleEvents = useMemo(
    () =>
      applyEventFilters(
        events,
        { sport, location, date, level, price, onlyAvailable },
        sort
      ),
    [events, sport, location, date, level, price, onlyAvailable, sort]
  )

  function resetFilters() {
    setSport("all")
    setLocation(DEFAULT_LOCATION)
    setDate("any")
    setLevel("all")
    setPrice("any")
    setOnlyAvailable(false)
  }

  return (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col gap-6 rounded-lg border border-outline-variant bg-surface-container-lowest p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="type-headline-lg text-on-surface">
              Find your next match
            </h1>
            <p className="type-body-md text-on-surface-variant">
              Browse local tennis, padel, and recreational sports sessions with
              live court availability.
            </p>
          </div>
          {/* Concierge is not built yet. */}
          <Button variant="outline" disabled>
            <Sparkles data-icon="inline-start" />
            Ask AI Concierge
          </Button>
        </div>

        <form
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,1fr)_auto] lg:items-end"
          onSubmit={(event) => {
            // Filters apply as they change, so submit only avoids a reload.
            event.preventDefault()
          }}
        >
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="filter-sport">Sport</Label>
            <Select
              id="filter-sport"
              value={sport}
              onChange={(event) =>
                setSport(parseOption(SPORT_OPTIONS, event.target.value, "all"))
              }
            >
              <option value="all">All sports</option>
              <option value="tennis">Tennis</option>
              <option value="padel">Padel</option>
            </Select>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="filter-location">Location</Label>
            <div className="relative">
              <MapPin
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-on-surface-variant"
              />
              <Input
                id="filter-location"
                className="pl-9"
                value={location}
                placeholder="City or venue"
                onChange={(event) => setLocation(event.target.value)}
              />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="filter-date">Date</Label>
            <Select
              id="filter-date"
              icon={<Calendar />}
              value={date}
              onChange={(event) =>
                setDate(parseOption(DATE_OPTIONS, event.target.value, "any"))
              }
            >
              <option value="any">Any upcoming date</option>
              <option value="weekend">This weekend</option>
              <option value="next-7-days">Next 7 days</option>
            </Select>
          </div>
          <Button type="submit" className="w-full lg:w-auto">
            <Search data-icon="inline-start" />
            Search
          </Button>
        </form>

        <div className="flex flex-wrap items-center gap-3 border-t border-outline-variant pt-4">
          <span className="type-label-md text-on-surface-variant">Filters:</span>
          <Select
            aria-label="Skill level"
            className={PILL_SELECT}
            value={level}
            onChange={(event) =>
              setLevel(parseOption(LEVEL_OPTIONS, event.target.value, "all"))
            }
          >
            <option value="all">Skill: All levels</option>
            <option value="beginner">Skill: Beginner</option>
            <option value="intermediate">Skill: Intermediate</option>
            <option value="advanced">Skill: Advanced</option>
          </Select>
          <Select
            aria-label="Price"
            className={PILL_SELECT}
            value={price}
            onChange={(event) =>
              setPrice(parseOption(PRICE_OPTIONS, event.target.value, "any"))
            }
          >
            <option value="any">Price: Any</option>
            <option value="free">Price: Free</option>
            <option value="under-25">Price: Under $25</option>
          </Select>
          <Chip
            selected={onlyAvailable}
            className="h-8"
            onClick={() => setOnlyAvailable((current) => !current)}
          >
            {onlyAvailable ? <Check aria-hidden /> : null}
            Spots available
          </Chip>
          <Button
            variant="ghost"
            size="sm"
            className="ml-auto"
            onClick={resetFilters}
          >
            Reset filters
          </Button>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-baseline gap-2">
            <h2 className="type-headline-md text-on-surface">
              Upcoming &amp; recommended events
            </h2>
            <span
              aria-live="polite"
              className="type-body-sm shrink-0 whitespace-nowrap text-on-surface-variant"
            >
              {visibleEvents.length}{" "}
              {visibleEvents.length === 1 ? "event" : "events"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Label
              htmlFor="sort-events"
              className="type-label-md text-on-surface-variant"
            >
              Sort:
            </Label>
            <Select
              id="sort-events"
              className={PILL_SELECT}
              value={sort}
              onChange={(event) =>
                setSort(parseOption(SORT_OPTIONS, event.target.value, "soonest"))
              }
            >
              <option value="soonest">Soonest first</option>
              <option value="price">Price: low to high</option>
              <option value="spots">Most spots left</option>
            </Select>
          </div>
        </div>

        {visibleEvents.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {visibleEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-outline-variant bg-surface-container-lowest px-6 py-12 text-center">
            <SearchX aria-hidden className="size-8 text-on-surface-variant" />
            <h3 className="type-headline-sm text-on-surface">
              No events match these filters
            </h3>
            <p className="type-body-md max-w-sm text-on-surface-variant">
              Try a different sport, skill level, or date — or reset the filters
              to see everything coming up.
            </p>
            <Button variant="outline" size="sm" onClick={resetFilters}>
              Reset filters
            </Button>
          </div>
        )}
      </section>
    </div>
  )
}

export { DiscoveryView }
