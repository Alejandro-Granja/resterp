import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "destructive" | "outline" | "success" | "warning"
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const variants: Record<string, string> = {
    default: "bg-white/10 text-gray-300 border border-white/15",
    secondary: "bg-white/5 text-gray-400 border border-white/10",
    destructive: "badge-inactive",
    outline: "border text-gray-300",
    success: "badge-active",
    warning: "bg-amber-900/30 text-amber-400 border border-amber-700/40 rounded text-xs px-2 py-0.5 font-bold",
  }
  return (
    <div className={cn("inline-flex items-center rounded text-xs font-semibold px-2 py-0.5", variants[variant], className)} {...props} />
  )
}
export { Badge }
