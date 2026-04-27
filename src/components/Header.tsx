import { useQuizContext } from '../context/QuizContext'
import StreakBadge from './StreakBadge'

interface HeaderProps {
  showStreak?: boolean
  streak?: number
}

export default function Header({ showStreak, streak = 0 }: HeaderProps) {
  const { progress } = useQuizContext()

  return (
    <header className="flex items-center justify-between py-3 px-4 border-b border-dark-700 bg-dark-900/80 backdrop-blur sticky top-0 z-10">
      <h1 className="text-base font-semibold text-slate-100 tracking-wide">
        应知应会答题
      </h1>
      <div className="flex items-center gap-4">
        {showStreak && streak > 0 ? (
          <div className="flex items-center gap-1">
            <span className="text-xs">🔥</span>
            <span className="text-sm font-bold text-streak">{streak}</span>
            <StreakBadge streak={streak} />
          </div>
        ) : (
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-slate-400">🔥</span>
            <span className="text-sm font-semibold text-streak">
              {progress.highestStreak}
            </span>
          </div>
        )}
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-slate-400">⭐</span>
          <span className="text-sm font-semibold text-warning">
            {progress.totalXP}XP
          </span>
        </div>
      </div>
    </header>
  )
}
