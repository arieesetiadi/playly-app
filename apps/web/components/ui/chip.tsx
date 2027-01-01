import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { X } from "lucide-react"

/**
 * Playly filter chips: full-width radius, 100ms ease-out state changes.
 * `Chip` is a toggle button (`aria-pressed`); `ChipRemove` is the compact
 * affordance for a removable filter chip ("chip-input" in the design doc).
 */
const chipVariants = cva(
  "inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full border px-2.5 type-label-md whitespace-nowrap transition-[color,background-color,border-color,opacity] duration-100 ease-out outline-none select-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-3.5",
  {
    variants: {
      selected: {
        true: "border-primary bg-primary-container text-on-primary-container hover:bg-primary-container/80",
        false:
          "border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:border-outline hover:bg-surface-container-low hover:text-on-surface",
      },
    },
    defaultVariants: {
      selected: false,
    },
  }
)

function Chip({
  className,
  selected = false,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof chipVariants>) {
  const isSelected = selected ?? false

  return (
    <button
      type="button"
      data-slot="chip"
      aria-pressed={isSelected}
      className={cn(chipVariants({ selected: isSelected }), className)}
      {...props}
    />
  )
}

function ChipRemove({
  className,
  ...props
}: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      data-slot="chip-remove"
      className={cn(
        "inline-flex size-4 shrink-0 items-center justify-center rounded-full opacity-70 transition-opacity duration-100 ease-out outline-none hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring/40",
        className
      )}
      {...props}
    >
      <X className="size-3" aria-hidden />
    </button>
  )
}

/**
 * Removable filter chip (the design doc's "chip-input"). Rendered as a container
 * rather than a button so the remove affordance is not a button nested in a
 * button.
 */
function ChipRemovable({
  className,
  children,
  removeLabel,
  onRemove,
  ...props
}: React.ComponentProps<"span"> & {
  removeLabel: string
  onRemove?: () => void
}) {
  return (
    <span
      data-slot="chip"
      data-selected="true"
      className={cn(
        chipVariants({ selected: true }),
        "gap-0.5 pr-1.5",
        className
      )}
      {...props}
    >
      {children}
      <ChipRemove aria-label={removeLabel} onClick={onRemove} />
    </span>
  )
}

export { Chip, ChipRemove, ChipRemovable, chipVariants }
