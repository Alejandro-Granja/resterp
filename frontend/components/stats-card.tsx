import { cn } from "@/lib/utils"
import { LucideIcon } from "lucide-react"

interface StatsCardProps {
  title: string
  value: string | number
  description?: string
  icon: LucideIcon
  trend?: { value: number; isPositive: boolean }
  className?: string
}

export function StatsCard({ title, value, description, icon: Icon, trend, className }: StatsCardProps) {
  return (
    <div className={cn("resterp-card p-5", className)}>
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--gold-dark)' }}>{title}</p>
          <p className="text-2xl font-bold" style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold-light)' }}>{value}</p>
          {description && <p className="text-xs" style={{ color: '#6b6050' }}>{description}</p>}
          {trend && (
            <p className={cn("text-xs font-medium", trend.isPositive ? "text-emerald-400" : "text-red-400")}>
              {trend.isPositive ? "+" : "-"}{Math.abs(trend.value)}% vs mes anterior
            </p>
          )}
        </div>
        <div className="p-2 rounded" style={{ background: 'rgba(212,175,55,0.08)', border: '1px solid rgba(212,175,55,0.15)' }}>
          <Icon className="h-5 w-5" style={{ color: 'var(--gold)' }} />
        </div>
      </div>
    </div>
  )
}
