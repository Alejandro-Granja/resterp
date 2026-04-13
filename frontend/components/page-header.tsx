import { ReactNode } from "react"

interface PageHeaderProps {
  title: string
  description?: string
  action?: ReactNode
}

export function PageHeader({ title, description, action }: PageHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold-light)' }}>
          {title}
        </h1>
        {description && (
          <p className="text-sm mt-1" style={{ color: 'var(--gold-dark)' }}>{description}</p>
        )}
        <div className="gold-divider mt-2" style={{ width: '60px' }} />
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}
