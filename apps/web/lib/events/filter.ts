import type { Event } from "../events"

export type SortKey = "soonest" | "price" | "spots"

export type EventFilters = {
  sport: "all" | Event["sport"]
  location: string
  date: "any" | "weekend" | "next-7-days"
  level: "all" | "beginner" | "intermediate" | "advanced"
  price: "any" | "free" | "under-25"
  onlyAvailable: boolean
}

const DAY_MS = 86_400_000

/**
 * The fixtures are dated January 2026. Date filters resolve against this fixed
 * reference day instead of the viewer's clock, so the UI stays deterministic
 * and hydration-safe until the API supplies real dates.
 */
const REFERENCE_DATE = Date.parse("2026-01-01T00:00:00Z")

/** Sat Jan 3 up to (not including) Mon Jan 5. */
const WEEKEND_WINDOW = {
  start: REFERENCE_DATE + 2 * DAY_MS,
  end: REFERENCE_DATE + 4 * DAY_MS,
}

const NEXT_SEVEN_DAYS_WINDOW = {
  start: REFERENCE_DATE,
  end: REFERENCE_DATE + 7 * DAY_MS,
}

const UNDER_25_CENTS = 2500

function matchesSport(event: Event, sport: EventFilters["sport"]): boolean {
  return sport === "all" || event.sport === sport
}

function matchesLocation(event: Event, location: string): boolean {
  const query = location.trim().toLowerCase()
  if (query === "") return true
  return (
    event.city.toLowerCase().includes(query) ||
    event.venue.toLowerCase().includes(query)
  )
}

function matchesDate(event: Event, date: EventFilters["date"]): boolean {
  const startsAt = Date.parse(event.startsAt)
  if (date === "weekend") {
    return startsAt >= WEEKEND_WINDOW.start && startsAt < WEEKEND_WINDOW.end
  }
  if (date === "next-7-days") {
    return (
      startsAt >= NEXT_SEVEN_DAYS_WINDOW.start &&
      startsAt < NEXT_SEVEN_DAYS_WINDOW.end
    )
  }
  return true
}

function matchesLevel(event: Event, level: EventFilters["level"]): boolean {
  if (level === "all") return true
  // "All levels" sessions accept everyone, so they show under any skill filter.
  return event.skill === level || event.skill === "all"
}

function matchesPrice(event: Event, price: EventFilters["price"]): boolean {
  if (price === "free") return event.priceCents === 0
  if (price === "under-25") return event.priceCents < UNDER_25_CENTS
  return true
}

export function filterEvents(events: Event[], filters: EventFilters): Event[] {
  return events.filter(
    (event) =>
      matchesSport(event, filters.sport) &&
      matchesLocation(event, filters.location) &&
      matchesDate(event, filters.date) &&
      matchesLevel(event, filters.level) &&
      matchesPrice(event, filters.price) &&
      (!filters.onlyAvailable || event.spotsLeft > 0)
  )
}

export function sortEvents(events: Event[], sort: SortKey): Event[] {
  const sorted = [...events]
  if (sort === "price") {
    sorted.sort(
      (a, b) =>
        a.priceCents - b.priceCents ||
        Date.parse(a.startsAt) - Date.parse(b.startsAt)
    )
  } else if (sort === "spots") {
    sorted.sort(
      (a, b) =>
        b.spotsLeft - a.spotsLeft ||
        Date.parse(a.startsAt) - Date.parse(b.startsAt)
    )
  } else {
    sorted.sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt))
  }
  return sorted
}

export function applyEventFilters(
  events: Event[],
  filters: EventFilters,
  sort: SortKey
): Event[] {
  return sortEvents(filterEvents(events, filters), sort)
}
