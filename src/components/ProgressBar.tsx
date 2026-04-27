export default function ProgressBar({
  current,
  total,
}: {
  current: number
  total: number
}) {
  const pct = total > 0 ? (current / total) * 100 : 0

  return (
    <div className="mb-3">
      <div className="bg-dark-800 rounded-full h-2 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-accent to-accent-purple transition-all duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="text-right text-xs text-dark-600 mt-1">
        {current} / {total}
      </div>
    </div>
  )
}
