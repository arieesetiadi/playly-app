import { describe, expect, it } from "vitest"
import { EVENTS, type Event } from "../events"
import { applyEventFilters, type EventFilters } from "./filter"

const baseFilters: EventFilters = {
  sport: "all",
  location: "San Francisco, CA",
  date: "any",
  level: "all",
  price: "any",
  onlyAvailable: false,
}

function titles(events: Event[]): string[] {
  return events.map((event) => event.title)
}

const fullEvent: Event = {
  id: "full-house-round-robin",
  title: "Full House Round Robin",
  sport: "tennis",
  skill: "intermediate",
  levelLabel: "Intermediate",
  venue: "Riverside Tennis Club",
  city: "San Francisco, CA",
  startsAt: "2026-01-03T09:00:00Z",
  endsAt: "2026-01-03T11:00:00Z",
  priceCents: 1800,
  spotsLeft: 0,
}

describe("applyEventFilters", () => {
  it("returns every event soonest first by default", () => {
    const result = applyEventFilters(EVENTS, baseFilters, "soonest")
    expect(result).toHaveLength(EVENTS.length)
    expect(titles(result)[0]).toBe("Saturday Morning Singles Matchplay")
  })

  it("filters by sport", () => {
    const result = applyEventFilters(
      EVENTS,
      { ...baseFilters, sport: "padel" },
      "soonest"
    )
    expect(result).toHaveLength(3)
    expect(result.every((event) => event.sport === "padel")).toBe(true)
  })

  it("treats all-levels events as matching any skill filter", () => {
    const result = applyEventFilters(
      EVENTS,
      { ...baseFilters, level: "beginner" },
      "soonest"
    )
    expect(titles(result)).toEqual([
      "Americano Padel Social Mix-In",
      "Sunday Cardio Tennis & Drills",
    ])
  })

  it("filters to free events", () => {
    const result = applyEventFilters(
      EVENTS,
      { ...baseFilters, price: "free" },
      "soonest"
    )
    expect(titles(result)).toEqual(["Lunchtime Doubles Practice"])
  })

  it("filters to the upcoming weekend", () => {
    const result = applyEventFilters(
      EVENTS,
      { ...baseFilters, date: "weekend" },
      "soonest"
    )
    expect(result).toHaveLength(3)
  })

  it("hides full events when only available spots are requested", () => {
    const result = applyEventFilters(
      [...EVENTS, fullEvent],
      { ...baseFilters, onlyAvailable: true },
      "soonest"
    )
    expect(titles(result)).not.toContain(fullEvent.title)
    expect(result).toHaveLength(EVENTS.length)
  })

  it("returns nothing when the location matches no event", () => {
    const result = applyEventFilters(
      EVENTS,
      { ...baseFilters, location: "Rotterdam" },
      "soonest"
    )
    expect(result).toEqual([])
  })

  it("sorts by price and by spots left", () => {
    const cheapest = applyEventFilters(EVENTS, baseFilters, "price")
    expect(titles(cheapest)[0]).toBe("Lunchtime Doubles Practice")
    const mostSpots = applyEventFilters(EVENTS, baseFilters, "spots")
    expect(titles(mostSpots)[0]).toBe("Lunchtime Doubles Practice")
  })
})
