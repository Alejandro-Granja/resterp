import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  size?: "default" | "sm" | "lg" | "icon"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const base = "inline-flex items-center justify-center rounded text-sm font-medium transition-all focus-visible:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
    const variants: Record<string, string> = {
      default: "btn-gold",
      destructive: "bg-red-900/40 text-red-300 border border-red-800/50 hover:bg-red-800/50",
      outline: "border text-gray-300 hover:bg-white/5",
      secondary: "bg-white/5 text-gray-300 border border-white/10 hover:bg-white/10",
      ghost: "hover:bg-white/5 text-gray-400 hover:text-gray-200",
      link: "underline-offset-4 hover:underline text-gold",
    }
    const sizes: Record<string, string> = {
      default: "h-9 px-4 py-2",
      sm: "h-8 px-3 text-xs",
      lg: "h-11 px-8",
      icon: "h-9 w-9",
    }
    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        style={variant === "outline" ? { borderColor: 'var(--dark-border)' } : undefined}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"
export { Button }
