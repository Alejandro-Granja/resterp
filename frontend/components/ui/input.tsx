import * as React from "react"
import { cn } from "@/lib/utils"

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      className={cn("flex h-9 w-full rounded px-3 py-1 text-sm outline-none transition-all input-dark disabled:opacity-50", className)}
      ref={ref}
      {...props}
    />
  )
)
Input.displayName = "Input"
export { Input }
