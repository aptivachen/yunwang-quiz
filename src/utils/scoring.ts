export function calcXP(streak: number): number {
  const base = 10
  if (streak >= 20) return base * 3
  if (streak >= 10) return Math.floor(base * 2.5)
  if (streak >= 5) return base * 2
  if (streak >= 3) return Math.floor(base * 1.5)
  return base
}

export function getStreakMilestone(streak: number): string | null {
  if (streak === 3) return '3连击！'
  if (streak === 5) return '5连击！'
  if (streak === 10) return '10连击！🔥'
  if (streak === 20) return '20连击！🚀'
  return null
}
