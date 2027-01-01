import type { Metadata } from "next"
import { MapPin, Plus, Search, SlidersHorizontal } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Chip, ChipRemovable } from "@/components/ui/chip"
import { Input } from "@/components/ui/input"

export const metadata: Metadata = {
  title: "Style guide — Playly",
  description: "Playly design system reference: tokens, type scale, components.",
}

type Swatch = { token: string; className: string }

const COLOR_GROUPS: { title: string; swatches: Swatch[] }[] = [
  {
    title: "Primary",
    swatches: [
      { token: "primary", className: "bg-primary" },
      { token: "on-primary", className: "bg-on-primary" },
      { token: "primary-container", className: "bg-primary-container" },
      {
        token: "on-primary-container",
        className: "bg-on-primary-container",
      },
    ],
  },
  {
    title: "Secondary",
    swatches: [
      { token: "secondary", className: "bg-secondary" },
      { token: "on-secondary", className: "bg-on-secondary" },
      { token: "secondary-container", className: "bg-secondary-container" },
      {
        token: "on-secondary-container",
        className: "bg-on-secondary-container",
      },
    ],
  },
  {
    title: "Tertiary",
    swatches: [
      { token: "tertiary", className: "bg-tertiary" },
      { token: "on-tertiary", className: "bg-on-tertiary" },
      { token: "tertiary-container", className: "bg-tertiary-container" },
      {
        token: "on-tertiary-container",
        className: "bg-on-tertiary-container",
      },
    ],
  },
  {
    title: "Surfaces",
    swatches: [
      { token: "background", className: "bg-background" },
      { token: "on-background", className: "bg-on-background" },
      { token: "surface", className: "bg-surface" },
      { token: "surface-dim", className: "bg-surface-dim" },
      { token: "surface-bright", className: "bg-surface-bright" },
      {
        token: "surface-container-lowest",
        className: "bg-surface-container-lowest",
      },
      {
        token: "surface-container-low",
        className: "bg-surface-container-low",
      },
      { token: "surface-container", className: "bg-surface-container" },
      {
        token: "surface-container-high",
        className: "bg-surface-container-high",
      },
      {
        token: "surface-container-highest",
        className: "bg-surface-container-highest",
      },
      { token: "on-surface", className: "bg-on-surface" },
      { token: "surface-variant", className: "bg-surface-variant" },
      { token: "on-surface-variant", className: "bg-on-surface-variant" },
    ],
  },
  {
    title: "Lines",
    swatches: [
      { token: "outline", className: "bg-outline" },
      { token: "outline-variant", className: "bg-outline-variant" },
    ],
  },
  {
    title: "Status",
    swatches: [
      { token: "error", className: "bg-error" },
      { token: "on-error", className: "bg-on-error" },
      { token: "error-container", className: "bg-error-container" },
      { token: "on-error-container", className: "bg-on-error-container" },
      { token: "warning", className: "bg-warning" },
      { token: "on-warning", className: "bg-on-warning" },
      { token: "warning-container", className: "bg-warning-container" },
      { token: "on-warning-container", className: "bg-on-warning-container" },
      { token: "info", className: "bg-info" },
      { token: "on-info", className: "bg-on-info" },
      { token: "info-container", className: "bg-info-container" },
      { token: "on-info-container", className: "bg-on-info-container" },
    ],
  },
]

const TYPE_SCALE: { name: string; sample: string; className: string }[] = [
  {
    name: "type-display-lg",
    sample: "Find a court this weekend",
    className: "type-display-lg",
  },
  {
    name: "type-headline-lg",
    sample: "Events near Amsterdam",
    className: "type-headline-lg",
  },
  {
    name: "type-headline-md",
    sample: "Sunday morning padel",
    className: "type-headline-md",
  },
  {
    name: "type-headline-sm",
    sample: "Club session details",
    className: "type-headline-sm",
  },
  {
    name: "type-title-lg",
    sample: "Vondelpark Tennis Club",
    className: "type-title-lg",
  },
  {
    name: "type-title-md",
    sample: "Skill level",
    className: "type-title-md",
  },
  {
    name: "type-body-lg",
    sample: "Six clay courts, two minutes from the tram stop.",
    className: "type-body-lg",
  },
  {
    name: "type-body-md",
    sample: "Registration closes two hours before the first serve.",
    className: "type-body-md",
  },
  {
    name: "type-body-sm",
    sample: "Bring your own racket and a bottle of water.",
    className: "type-body-sm",
  },
  { name: "type-label-lg", sample: "Register", className: "type-label-lg" },
  {
    name: "type-label-md",
    sample: "All levels",
    className: "type-label-md",
  },
  {
    name: "type-label-sm",
    sample: "NTRP 3.5+",
    className: "type-label-sm",
  },
]

const RADII: { token: string; className: string; use: string }[] = [
  { token: "rounded-sm", className: "rounded-sm", use: "Badges" },
  { token: "rounded", className: "rounded", use: "Buttons, inputs" },
  { token: "rounded-md", className: "rounded-md", use: "Nested surfaces" },
  { token: "rounded-lg", className: "rounded-lg", use: "Cards, search" },
  { token: "rounded-xl", className: "rounded-xl", use: "Sheets" },
  { token: "rounded-full", className: "rounded-full", use: "Chips" },
]

const SPACING: { token: string; className: string; px: number }[] = [
  { token: "gutter-xs", className: "w-1", px: 4 },
  { token: "gutter-sm", className: "w-2", px: 8 },
  { token: "gutter-md", className: "w-4", px: 16 },
  { token: "gutter-lg", className: "w-6", px: 24 },
  { token: "gutter-xl", className: "w-8", px: 32 },
  { token: "section", className: "w-10", px: 40 },
]

function Section({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h2 className="type-headline-md">{title}</h2>
        {description ? (
          <p className="type-body-md max-w-2xl text-on-surface-variant">
            {description}
          </p>
        ) : null}
      </div>
      {children}
    </section>
  )
}

function SwatchGrid() {
  return (
    <div className="flex flex-col gap-6">
      {COLOR_GROUPS.map((group) => (
        <div key={group.title} className="flex flex-col gap-2">
          <h3 className="type-title-md text-on-surface-variant">
            {group.title}
          </h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {group.swatches.map((swatch) => (
              <div
                key={swatch.token}
                className="overflow-hidden rounded border border-outline-variant bg-surface-container-lowest"
              >
                <div className={`h-12 ${swatch.className}`} />
                <div className="border-t border-outline-variant px-2 py-1.5">
                  <span className="type-mono-sm text-on-surface">
                    {swatch.token}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function TypeScale() {
  return (
    <div className="flex flex-col gap-4">
      {TYPE_SCALE.map((step) => (
        <div
          key={step.name}
          className="flex flex-col gap-1 border-b border-outline-variant pb-3 last:border-b-0"
        >
          <span className="type-mono-sm text-on-surface-variant">
            {step.name}
          </span>
          <span className={step.className}>{step.sample}</span>
        </div>
      ))}
      <div className="flex flex-col gap-1">
        <span className="type-mono-sm text-on-surface-variant">
          type-mono-sm · tabular figures
        </span>
        <span className="type-mono-sm">
          Sat, Jan 3 · 9:00 AM · $18 · 3 spots left
        </span>
      </div>
    </div>
  )
}

function RadiiAndSpacing() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-4">
        {RADII.map((radius) => (
          <div key={radius.token} className="flex flex-col gap-2">
            <div
              className={`size-16 border border-outline-variant bg-surface-container-low ${radius.className}`}
            />
            <div className="flex flex-col">
              <span className="type-mono-sm">{radius.token}</span>
              <span className="type-body-sm text-on-surface-variant">
                {radius.use}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-end gap-6">
        {SPACING.map((space) => (
          <div key={space.token} className="flex flex-col gap-2">
            <div className={`h-8 ${space.className} bg-primary-container`} />
            <div className="flex flex-col">
              <span className="type-mono-sm">{space.token}</span>
              <span className="type-body-sm text-on-surface-variant">
                {space.px}px
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Components() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <h3 className="type-title-md text-on-surface-variant">Button</h3>
        <div className="flex flex-wrap items-center gap-3">
          <Button>Register</Button>
          <Button variant="outline">View details</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Cancel booking</Button>
          <Button variant="link">View details</Button>
          <Button size="icon" aria-label="Add event">
            <Plus />
          </Button>
          <Button variant="outline" size="sm">
            <SlidersHorizontal data-icon="inline-start" />
            Filters
          </Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="lg">Register</Button>
          <Button size="sm">Register</Button>
          <Button size="xs">Register</Button>
          <Button variant="outline" disabled>
            Sold out
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="type-title-md text-on-surface-variant">Badge</h3>
        <div className="flex flex-wrap items-center gap-3">
          <Badge>Open</Badge>
          <Badge variant="neutral">All levels</Badge>
          <Badge variant="outline">NTRP 3.5+</Badge>
          <Badge variant="warning">2 spots left</Badge>
          <Badge variant="error">Full</Badge>
          <Badge variant="info">Beginner</Badge>
          <Badge variant="warning" numeric>
            3 spots left
          </Badge>
          <Badge variant="neutral" dot>
            In progress
          </Badge>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="type-title-md text-on-surface-variant">Chip</h3>
        <div className="flex flex-wrap items-center gap-3">
          <Chip>Tennis</Chip>
          <Chip selected>Padel</Chip>
          <Chip>
            <MapPin />
            Amsterdam
          </Chip>
          <Chip selected>
            <MapPin />
            This week
          </Chip>
          <ChipRemovable removeLabel="Remove filter: Beginner">
            Beginner
          </ChipRemovable>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="type-title-md text-on-surface-variant">Input field</h3>
        <div className="grid max-w-md gap-3">
          <Input placeholder="Search events or clubs" />
          <div className="relative">
            <Search
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-on-surface-variant"
            />
            <Input className="pl-8" placeholder="Search events or clubs" />
          </div>
          <Input aria-invalid defaultValue="not-an-email" />
          <Input disabled placeholder="Registration closed" />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="type-title-md text-on-surface-variant">Card</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Sunday morning padel</CardTitle>
              <CardDescription>
                Vondelpark Padel · Amsterdam Oud-West
              </CardDescription>
              <CardAction>
                <Badge variant="warning" numeric>
                  3 spots left
                </Badge>
              </CardAction>
            </CardHeader>
            <CardContent className="flex flex-col gap-1">
              <span className="type-mono-sm">Sat, Jan 3 · 9:00 AM</span>
              <span className="type-mono-sm">$18 · Intermediate</span>
            </CardContent>
            <CardFooter className="justify-between gap-3">
              <span className="type-body-sm text-on-surface-variant">
                Hosted by Club padel Zuid
              </span>
              <Button size="sm">Register</Button>
            </CardFooter>
          </Card>

          <Card interactive tabIndex={0}>
            <CardHeader>
              <CardTitle>Evening tennis drill</CardTitle>
              <CardDescription>
                Clay courts · 90 minutes · All levels
              </CardDescription>
              <CardAction>
                <Badge>Open</Badge>
              </CardAction>
            </CardHeader>
            <CardContent className="flex flex-col gap-1">
              <span className="type-mono-sm">Sun, Jan 4 · 6:30 PM</span>
              <span className="type-mono-sm">Free</span>
            </CardContent>
            <CardFooter>
              <span className="type-body-sm text-on-surface-variant">
                Interactive card — hover or focus to see the state change
              </span>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}

function Motion() {
  return (
    <div className="flex flex-col gap-3">
      <div className="group flex flex-wrap items-center gap-4">
        <div className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 type-label-lg text-on-surface transition-[color,background-color,border-color] duration-100 ease-out group-hover:border-outline group-hover:bg-surface-container-low">
          Hover: 100ms ease-out
        </div>
        <Button className="group-hover:ring-2 group-hover:ring-ring/40">
          Same timing on controls
        </Button>
      </div>
      <p className="type-body-sm max-w-2xl text-on-surface-variant">
        State changes use 100ms ease-out on color, border, and opacity only.
        Surfaces enter with 200ms and exit with 150ms, using the
        <span className="type-mono-sm"> ease-surface-enter</span> and
        <span className="type-mono-sm"> ease-surface-exit</span> curves. No
        decorative loops, bounces, or blur.
      </p>
    </div>
  )
}

function StyleSheet() {
  return (
    <div className="flex flex-col gap-10">
      <Section
        title="Colors"
        description="Neutral zinc surfaces with one court-green primary. Semantic colors are reserved for availability, capacity, and booking state."
      >
        <SwatchGrid />
      </Section>

      <Section
        title="Typography"
        description="Mulish for headings, Radio Canada Big for UI and body, Source Code Pro for tabular timestamps, prices, and booking codes."
      >
        <TypeScale />
      </Section>

      <Section
        title="Radii and spacing"
        description="6/8/10/12/16px corners on a strict 4px/8px grid."
      >
        <RadiiAndSpacing />
      </Section>

      <Section
        title="Motion"
        description="Restrained and fast: motion confirms state, never decorates."
      >
        <Motion />
      </Section>

      <Section
        title="Components"
        description="Hairline borders and tonal layering instead of shadows. One primary action per view."
      >
        <Components />
      </Section>
    </div>
  )
}

export default function StyleguidePage() {
  return (
    <main className="min-h-dvh bg-background">
      <div className="page-shell flex flex-col gap-10 py-10">
        <header className="flex flex-col gap-2">
          <h1 className="type-display-lg">Playly style guide</h1>
          <p className="type-body-lg max-w-2xl text-on-surface-variant">
            Modern SaaS minimalism: neutral surfaces, hairline borders, one
            court-green accent. Everything below renders live tokens — edit
            <span className="type-mono-sm"> app/globals.css</span> and this page
            follows.
          </p>
        </header>

        <StyleSheet />

        {/* `text-foreground` is required: the subtree would otherwise inherit the
            light color computed on <body>. */}
        <div className="dark flex flex-col gap-8 rounded-lg border border-outline-variant bg-background p-6 text-foreground">
          <h2 className="type-headline-md">Dark theme</h2>
          <StyleSheet />
        </div>
      </div>
    </main>
  )
}
