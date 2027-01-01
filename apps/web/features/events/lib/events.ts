export type Sport = "tennis" | "padel"

export type SkillLevel = "all" | "beginner" | "intermediate" | "advanced"

export type Event = {
  id: string
  title: string
  sport: Sport
  skill: SkillLevel
  /** Label shown in the skill badge, e.g. "Intermediate (3.5+)". */
  levelLabel: string
  venue: string
  /** Matched against the location filter, e.g. "San Francisco, CA". */
  city: string
  startsAt: string
  endsAt: string
  priceCents: number
  spotsLeft: number
}

const SPORT_LABELS: Record<Sport, string> = {
  tennis: "Tennis",
  padel: "Padel",
}

export function formatSport(sport: Sport): string {
  return SPORT_LABELS[sport]
}

const DATE_FORMAT = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
})

const TIME_FORMAT = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  timeZone: "UTC",
})

/** "Sat, Jan 3 · 9:00 AM – 11:00 AM" (UTC so server and client agree). */
export function formatEventTime(event: Event): string {
  const startsAt = new Date(event.startsAt)
  const endsAt = new Date(event.endsAt)
  return `${DATE_FORMAT.format(startsAt)} · ${TIME_FORMAT.format(startsAt)} – ${TIME_FORMAT.format(endsAt)}`
}

export function formatPrice(priceCents: number): string {
  return priceCents === 0 ? "Free" : `$${priceCents / 100}`
}

/** Placeholder fixtures — replace with the events API response. */
export const EVENTS: Event[] = [
  {
    id: "saturday-singles-matchplay",
    title: "Saturday Morning Singles Matchplay",
    sport: "tennis",
    skill: "intermediate",
    levelLabel: "Intermediate (3.5+)",
    venue: "Riverside Tennis Club · Courts 1–4",
    city: "San Francisco, CA",
    startsAt: "2026-01-03T09:00:00Z",
    endsAt: "2026-01-03T11:00:00Z",
    priceCents: 1800,
    spotsLeft: 3,
  },
  {
    id: "americano-padel-social-mix-in",
    title: "Americano Padel Social Mix-In",
    sport: "padel",
    skill: "all",
    levelLabel: "All levels",
    venue: "Bay Padel · Embarcadero",
    city: "San Francisco, CA",
    startsAt: "2026-01-03T11:30:00Z",
    endsAt: "2026-01-03T13:00:00Z",
    priceCents: 2400,
    spotsLeft: 2,
  },
  {
    id: "sunday-cardio-tennis-drills",
    title: "Sunday Cardio Tennis & Drills",
    sport: "tennis",
    skill: "beginner",
    levelLabel: "Beginner (2.5–3.0)",
    venue: "Golden Gate Park Tennis Center",
    city: "San Francisco, CA",
    startsAt: "2026-01-04T10:00:00Z",
    endsAt: "2026-01-04T11:30:00Z",
    priceCents: 2200,
    spotsLeft: 6,
  },
  {
    id: "evening-padel-king-of-the-court",
    title: "Evening Padel King of the Court",
    sport: "padel",
    skill: "intermediate",
    levelLabel: "Intermediate",
    venue: "Presidio Padel Club · Indoor 2",
    city: "San Francisco, CA",
    startsAt: "2026-01-05T18:30:00Z",
    endsAt: "2026-01-05T20:00:00Z",
    priceCents: 2800,
    spotsLeft: 4,
  },
  {
    id: "lunchtime-doubles-practice",
    title: "Lunchtime Doubles Practice",
    sport: "tennis",
    skill: "intermediate",
    levelLabel: "Intermediate (3.5+)",
    venue: "Mission Bay Public Courts",
    city: "San Francisco, CA",
    startsAt: "2026-01-06T12:00:00Z",
    endsAt: "2026-01-06T13:15:00Z",
    priceCents: 0,
    spotsLeft: 8,
  },
  {
    id: "wednesday-night-padel-ladder",
    title: "Wednesday Night Padel Ladder",
    sport: "padel",
    skill: "advanced",
    levelLabel: "Advanced (4.0+)",
    venue: "Bay Padel · Embarcadero",
    city: "San Francisco, CA",
    startsAt: "2026-01-07T19:00:00Z",
    endsAt: "2026-01-07T21:00:00Z",
    priceCents: 3000,
    spotsLeft: 5,
  },
]
