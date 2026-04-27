import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuizContext } from '../context/QuizContext'
import Header from '../components/Header'
import ProgressBar from '../components/ProgressBar'
import QuestionCard from '../components/QuestionCard'
import ChoiceQuestion from '../components/ChoiceQuestion'
import MultiSelectQuestion from '../components/MultiSelectQuestion'
import FillQuestion from '../components/FillQuestion'
import OrderQuestion from '../components/OrderQuestion'
import MatchingQuestion from '../components/MatchingQuestion'
import TrueFalseQuestion from '../components/TrueFalseQuestion'
import FeedbackPanel from '../components/FeedbackPanel'
import StreakBadge from '../components/StreakBadge'

export function QuizRunner() {
  const navigate = useNavigate()
  const { state, submitAnswer, nextQuestion, saveQuizResult } = useQuizContext()
  const { questions, currentIndex, answers, streak, phase } = state

  const question = questions[currentIndex] ?? null

  // Local state for multi-step questions (multi-select, order, etc.)
  const [localAnswer, setLocalAnswer] = useState<number | number[] | boolean | null>(null)
  const [fillVal, setFillVal] = useState('')
  const [multiSelectSubmitted, setMultiSelectSubmitted] = useState(false)

  useEffect(() => {
    setLocalAnswer(null)
    setFillVal('')
    setMultiSelectSubmitted(false)
  }, [currentIndex])

  useEffect(() => {
    if (phase === 'idle') navigate('/', { replace: true })
    if (phase === 'done') {
      saveQuizResult()
      navigate('/result', { replace: true })
    }
  }, [phase, navigate, saveQuizResult])

  if (!question) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <p className="text-slate-400">加载中...</p>
      </div>
    )
  }

  const answered = phase === 'feedback' || multiSelectSubmitted

  const handleSubmit = (answer: number | number[] | string | boolean) => {
    submitAnswer(answer)
  }

  return (
    <div className="min-h-screen bg-dark-900 flex flex-col">
      <Header showStreak streak={streak} />
      <main className="max-w-lg mx-auto w-full px-4 py-4 flex-1 flex flex-col">
        {/* Progress + Streak */}
        <div className="flex items-center gap-3 mb-1">
          <div className="flex-1">
            <ProgressBar current={currentIndex + 1} total={questions.length} />
          </div>
          <StreakBadge streak={streak} />
        </div>

        {/* Question card */}
        <QuestionCard question={question} index={currentIndex} total={questions.length}>
          {question.type === 'choice' && (
            <ChoiceQuestion
              question={question}
              selected={typeof localAnswer === 'number' ? localAnswer : null}
              onSelect={(i) => {
                setLocalAnswer(i)
                handleSubmit(i)
              }}
              disabled={answered}
            />
          )}

          {question.type === 'multi-select' && (
            <MultiSelectQuestion
              question={question}
              selected={Array.isArray(localAnswer) ? localAnswer : []}
              onToggle={(i) => {
                const cur = Array.isArray(localAnswer) ? [...localAnswer] : []
                const idx = cur.indexOf(i)
                if (idx >= 0) cur.splice(idx, 1)
                else cur.push(i)
                setLocalAnswer(cur)
              }}
              onSubmit={() => {
                setMultiSelectSubmitted(true)
                handleSubmit(Array.isArray(localAnswer) ? localAnswer : [])
              }}
              disabled={answered}
              submitted={multiSelectSubmitted}
            />
          )}

          {question.type === 'fill' && (
            <FillQuestion
              question={question}
              onSubmit={(val) => handleSubmit(val)}
              disabled={answered}
            />
          )}

          {question.type === 'order' && (
            <OrderQuestion
              question={question}
              onSubmit={(order) => handleSubmit(order)}
              disabled={answered}
            />
          )}

          {question.type === 'matching' && (
            <MatchingQuestion
              question={question}
              onSubmit={(pairs) => handleSubmit(pairs)}
              disabled={answered}
            />
          )}

          {question.type === 'true-false' && (
            <TrueFalseQuestion
              selected={typeof localAnswer === 'boolean' ? localAnswer : null}
              onSelect={(val) => {
                setLocalAnswer(val)
                handleSubmit(val)
              }}
              disabled={answered}
              correctAnswer={question.answer as boolean}
            />
          )}
        </QuestionCard>

        {/* Feedback */}
        {phase === 'feedback' && (
          <FeedbackPanel
            correct={streak > 0}
            question={question}
          />
        )}

        {/* Next button */}
        {phase === 'feedback' && (
          <button
            onClick={nextQuestion}
            className="w-full mt-4 py-3.5 rounded-2xl bg-dark-700 text-slate-200 font-semibold text-sm active:scale-[0.98] transition-transform hover:bg-dark-600"
          >
            {currentIndex + 1 >= questions.length ? '查看成绩' : '下一题'}
          </button>
        )}
      </main>
    </div>
  )
}

export default function QuizPage() {
  return <QuizRunner />
}
