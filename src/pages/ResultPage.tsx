import { useNavigate } from 'react-router-dom'
import { useQuizContext } from '../context/QuizContext'
import { type Question } from '../types'
import Header from '../components/Header'
import ScoreCircle from '../components/ScoreCircle'

export default function ResultPage() {
  const navigate = useNavigate()
  const { state, progress, restart, saveQuizResult } = useQuizContext()
  const { questions, answers, streak, xp } = state

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-400 mb-4">没有答题记录</p>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 rounded-xl bg-accent text-white font-semibold"
          >
            返回首页
          </button>
        </div>
      </div>
    )
  }

  const results = questions.map((q, i) => {
    const userAnswer = answers[i]
    // Determine if correct by checking against question's answer
    let correct = false
    if (userAnswer !== null && userAnswer !== undefined) {
      correct = checkResult(q, userAnswer)
    }
    return { question: q, userAnswer, correct }
  })

  const correctCount = results.filter(r => r.correct).length
  const wrongQuestions = results.filter(r => !r.correct)

  // Group by section
  const sectionResults: Record<number, { total: number; correct: number }> = {}
  results.forEach(r => {
    const s = r.question.section
    if (!sectionResults[s]) sectionResults[s] = { total: 0, correct: 0 }
    sectionResults[s].total++
    if (r.correct) sectionResults[s].correct++
  })

  return (
    <div className="min-h-screen bg-dark-900">
      <Header />
      <main className="max-w-lg mx-auto px-4 py-6">
        <ScoreCircle score={correctCount} total={questions.length} />

        {/* Quick stats */}
        <div className="grid grid-cols-3 gap-3 mt-6 mb-8">
          <div className="bg-dark-800 border border-dark-700 rounded-2xl p-4 text-center">
            <div className="text-xl font-extrabold text-streak">{state.maxStreak}</div>
            <div className="text-xs text-dark-500">最高连胜</div>
          </div>
          <div className="bg-dark-800 border border-dark-700 rounded-2xl p-4 text-center">
            <div className="text-xl font-extrabold text-warning">+{xp}</div>
            <div className="text-xs text-dark-500">本次 XP</div>
          </div>
          <div className="bg-dark-800 border border-dark-700 rounded-2xl p-4 text-center">
            <div className="text-xl font-extrabold text-warning">{progress.totalXP}</div>
            <div className="text-xs text-dark-500">累计 XP</div>
          </div>
        </div>

        {/* Section breakdown */}
        {Object.keys(sectionResults).length > 1 && (
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-slate-400 mb-3">章节分析</h3>
            <div className="flex flex-col gap-2">
              {Object.entries(sectionResults).map(([s, r]) => {
                const pct = Math.round((r.correct / r.total) * 100)
                return (
                  <div key={s} className="flex items-center gap-3 bg-dark-800 rounded-xl px-4 py-3">
                    <span className="text-sm text-slate-300">{['', '国资委', '中国移动', '咪咕公司', '云网技术中心'][Number(s)]}</span>
                    <div className="flex-1 bg-dark-700 rounded-full h-2">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${pct >= 70 ? 'bg-success' : pct >= 50 ? 'bg-warning' : 'bg-danger'}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="text-xs text-dark-500 w-16 text-right">{r.correct}/{r.total} ({pct}%)</span>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Wrong questions */}
        {wrongQuestions.length > 0 && (
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-slate-400 mb-3">
              错题回顾 ({wrongQuestions.length} 题)
            </h3>
            <div className="flex flex-col gap-2">
              {wrongQuestions.map((r, i) => (
                <div key={i} className="bg-dark-800 border border-danger/20 rounded-xl p-4">
                  <div className="text-sm text-slate-200 leading-relaxed mb-2">
                    {r.question.text}
                  </div>
                  <div className="text-xs text-danger/70">{r.question.explanation}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col gap-3">
          <button
            onClick={() => {
              restart()
              navigate('/quiz')
            }}
            className="w-full py-3.5 rounded-2xl bg-dark-700 text-slate-200 font-semibold text-sm active:scale-[0.98] transition-transform"
          >
            再来一次
          </button>
          {wrongQuestions.length > 0 && (
            <button
              onClick={() => {
                const wrongIds = wrongQuestions.map(r => r.question.id)
                // Navigate to review with wrong questions
                navigate('/review', { state: { wrongIds } })
              }}
              className="w-full py-3.5 rounded-2xl border-2 border-danger/30 text-danger font-semibold text-sm active:scale-[0.98] transition-transform"
            >
              错题专项复习
            </button>
          )}
          <button
            onClick={() => navigate('/')}
            className="w-full py-3.5 rounded-2xl text-dark-500 text-sm"
          >
            返回首页
          </button>
        </div>
      </main>
    </div>
  )
}

function checkResult(q: Question, userAnswer: number | number[] | string[] | boolean | string): boolean {
  switch (q.type) {
    case 'choice':
    case 'true-false':
      return userAnswer === q.answer
    case 'multi-select': {
      if (!Array.isArray(userAnswer)) return false
      const correct = q.answer as number[]
      const ans = userAnswer as number[]
      return correct.length === ans.length && correct.every(c => ans.includes(c))
    }
    case 'fill': {
      if (typeof userAnswer !== 'string') return false
      const keywords = q.keywords ?? []
      return keywords.every(k => userAnswer.includes(k))
    }
    case 'order': {
      if (!Array.isArray(userAnswer)) return false
      const correct = q.answer as number[]
      return JSON.stringify(userAnswer) === JSON.stringify(correct)
    }
    case 'matching': {
      if (!Array.isArray(userAnswer)) return false
      const correct = q.answer as number[]
      return JSON.stringify(userAnswer) === JSON.stringify(correct)
    }
    default:
      return false
  }
}
