import type { ReactNode } from 'react'

interface SectionCardProps {
  title: string
  subtitle: string
  count: number
  icon: string
  color: string
  onClick: () => void
}

export default function SectionCard({
  title,
  subtitle,
  count,
  icon,
  color,
  onClick,
}: SectionCardProps) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left bg-dark-800 border border-dark-700 rounded-2xl p-5 transition-all duration-200 active:scale-[0.98] hover:border-dark-600 hover:bg-dark-800/80"
    >
      <div className="flex items-start gap-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
          style={{ backgroundColor: `${color}20` }}
        >
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-slate-100 mb-1">
            {title}
          </h3>
          <p className="text-sm text-slate-400 line-clamp-1">{subtitle}</p>
        </div>
        <div className="flex-shrink-0 text-right">
          <div className="text-lg font-bold text-slate-300">{count}</div>
          <div className="text-xs text-dark-600">题</div>
        </div>
      </div>
    </button>
  )
}
