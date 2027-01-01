import * as React from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "cn"

type SelectProps = React.ComponentProps<"select"> & {
  icon?: React.ReactNode
}

/**
 * Native select styled with Playly tokens: native keeps mobile pickers and
 * keyboard behaviour, the wrapper only adds the chevron and an optional icon.
 */
function Select({ className, children, icon, ...props }: SelectProps) {
  return (
    <div className="relative">
      {icon ? (
        <span
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-on-surface-variant [&_svg]:size-4"
        >
          {icon}
        </span>
      ) : null}
      <select
        data-slot="select"
        className={cn(
          "type-body-md h-10 w-full appearance-none rounded border border-outline-variant bg-surface-container-lowest pr-9 text-on-surface transition-[color,background-color,border-color,opacity] duration-100 ease-out outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-error",
          icon ? "pl-9" : "pl-3",
          className
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-on-surface-variant"
      />
    </div>
  )
}

export { Select }
