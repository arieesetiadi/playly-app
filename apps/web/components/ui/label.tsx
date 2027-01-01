import * as React from "react"
import { cn } from "cn"

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={cn("type-label-md text-on-surface", className)}
      {...props}
    />
  )
}

export { Label }
