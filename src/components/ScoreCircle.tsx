import { useEffect, useState } from 'react'

export default function ScoreCircle({
  score,
  total,
}: {
  score: number
  total: number
}) {
  const pct = total > 0 ? Math.round((score / total) * 100) : 0
  const [animPct, setAnimPct] = useState(0)

  useEffect(() => {
    const t = setTimeout(() => setAnimPct(pct), 100)
    return () => clearTimeout(t)
  }, [pct])

  const circumference = 2 * Math.PI * 54
  const dashOffset = circumference * (1 - animPct / 100)

  const getColor = () => {
    if (pct >= 90) return '#22c55e'
    if (pct >= 70) return '#3b82f6'
    if (pct >= 50) return '#f59e0b'
    return '#ef4444'
  }

  const getMsg = () => {
    if (pct >= 90) return '太棒了'
    if (pct >= 70) return '很不错'
    if (pct >= 50) return '继续加油'
    return '还需努力'
  }

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-36 h-36 mb-4">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
          <circle
            cx="60" cy="60" r="54"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            className="text-dark-700"
          />
          <circle
            cx="60" cy="60" r="54"
            fill="none"
            stroke={getColor()}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-extrabold text-slate-100">
            {animPct}
          </span>
          <span className="text-xs text-slate-400">得分</span>
        </div>
      </div>
      <div className="text-lg font-semibold text-slate-200">{getMsg()}</div>
      <div className="text-sm text-slate-400 mt-1">
        {score} / {total} 题正确
      </div>
    </div>
  )
}
