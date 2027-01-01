import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

/**
 * Playly status badges: 6px corners, tonal (container + on-container) pairs.
 * Semantic variants are reserved for availability, capacity, and booking state.
 * `numeric` switches to the tabular monospace face for counts like "3 spots left".
 * `dot` prefixes a status dot for availability.
 */
const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-sm px-2 py-0.5 whitespace-nowrap transition-[color,background-color,border-color,opacity] duration-100 ease-out outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        default: "bg-primary-container text-on-primary-container",
        neutral: "bg-secondary-container text-on-secondary-container",
        outline: "border border-outline-variant text-on-surface-variant",
        tertiary: "bg-tertiary-container text-on-tertiary-container",
        warning: "bg-warning-container text-on-warning-container",
        error: "bg-error-container text-on-error-container",
        info: "bg-info-container text-on-info-container",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  numeric = false,
  dot = false,
  children,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    numeric?: boolean
    dot?: boolean
  }) {
  return (
    <span
      data-slot="badge"
      data-variant={variant}
      className={cn(
        badgeVariants({ variant }),
        numeric ? "type-mono-sm" : "type-label-md",
        className
      )}
      {...props}
    >
      {dot && (
        <span
          aria-hidden
          className="size-1.5 shrink-0 rounded-full bg-current"
        />
      )}
      {children}
    </span>
  )
}

export { Badge, badgeVariants }
