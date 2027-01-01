import * as React from "react"
import { cn } from "cn"

/**
 * Playly input field: 8px corners, hairline `outline-variant` border on the
 * lightest surface, primary border + 2px ring on focus. 40px tall so it lines
 * up with the default button height.
 */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "type-body-md h-10 w-full min-w-0 rounded border border-outline-variant bg-surface-container-lowest px-3 py-2 text-on-surface transition-[color,background-color,border-color,opacity] duration-100 ease-out outline-none placeholder:text-on-surface-variant focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-error aria-invalid:ring-2 aria-invalid:ring-error/30 file:type-label-md file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-on-surface dark:bg-surface-container-low",
        className
      )}
      {...props}
    />
  )
}

export { Input }
