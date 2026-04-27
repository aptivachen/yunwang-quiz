import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuizContext } from '../context/QuizContext'
import { questions } from '../data/questions'
import { QuizRunner } from './QuizPage'

export default function ReviewPage() {
  const navigate = useNavigate()
  const { progress, state, startQuiz } = useQuizContext()

  useEffect(() => {
    if (state.phase === 'idle') {
      if (progress.wrongIds.length === 0) {
        navigate('/', { replace: true })
        return
      }
      const wrongQs = questions.filter(q => progress.wrongIds.includes(q.id))
      if (wrongQs.length === 0) {
        navigate('/', { replace: true })
        return
      }
      startQuiz(wrongQs)
    }
  }, [state.phase, progress.wrongIds, startQuiz, navigate])

  if (state.phase === 'idle') {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <p className="text-slate-400">加载错题...</p>
      </div>
    )
  }

  return <QuizRunner />
}
