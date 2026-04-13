import * as React from "react"
import { cn } from "@/lib/utils"

const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, ...props }, ref) => (
    <select
      ref={ref}
      className={cn("flex h-9 w-full rounded px-3 py-1 text-sm outline-none transition-all input-dark disabled:opacity-50", className)}
      {...props}
    />
  )
)
Select.displayName = "Select"
export { Select }
