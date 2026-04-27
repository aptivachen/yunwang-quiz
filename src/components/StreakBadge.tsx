import { useEffect, useState } from 'react'

export default function StreakBadge({ streak }: { streak: number }) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (streak >= 3) {
      setShow(true)
      const t = setTimeout(() => setShow(false), 1500)
      return () => clearTimeout(t)
    }
  }, [streak])

  if (streak < 2) return null

  const milestones: Record<number, { text: string }> = {
    3: { text: '3连击' },
    5: { text: '5连击' },
    10: { text: '10连击' },
    20: { text: '20连击' },
  }

  const ms = milestones[streak]

  return (
    <div className="flex items-center gap-1.5 ml-2">
      <span className={`text-sm font-bold text-streak transition-opacity duration-300 ${streak >= 10 ? 'animate-pulse' : ''}`}>
        {streak}连击
      </span>
      {ms && (
        <span
          className={`text-xs bg-streak/20 text-streak px-2 py-0.5 rounded-full font-semibold transition-all duration-300 ${show ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}
        >
          {ms.text}
        </span>
      )}
    </div>
  )
}
