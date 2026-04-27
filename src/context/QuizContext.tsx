import { createContext, useContext, useReducer, useEffect, useCallback, useState, type ReactNode } from 'react'
import type { Question, QuizProgress } from '../types'

const PROGRESS_KEY = 'quiz-progress'

const defaultProgress: QuizProgress = {
  totalXP: 0,
  highestStreak: 0,
  wrongIds: [],
  sectionCompletions: {},
  lastQuizDate: null,
}

function loadProgress(): QuizProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY)
    if (raw) return { ...defaultProgress, ...JSON.parse(raw) }
  } catch { /* ignore */ }
  return { ...defaultProgress }
}

function saveProgress(p: QuizProgress) {
  try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(p)) } catch { /* ignore */ }
}

interface QuizState {
  questions: Question[]
  currentIndex: number
  answers: (number | number[] | string[] | boolean | string | null)[]
  streak: number
  maxStreak: number
  xp: number
  phase: 'idle' | 'answering' | 'feedback' | 'done'
}

type Action =
  | { type: 'START_QUIZ'; questions: Question[] }
  | { type: 'ANSWER'; answer: number | number[] | string[] | boolean | string }
  | { type: 'NEXT' }
  | { type: 'RESTART' }

function reducer(state: QuizState, action: Action): QuizState {
  switch (action.type) {
    case 'START_QUIZ':
      return {
        questions: action.questions,
        currentIndex: 0,
        answers: [],
        streak: 0,
        maxStreak: 0,
        xp: 0,
        phase: 'answering',
      }
    case 'ANSWER': {
      const q = state.questions[state.currentIndex]
      if (!q) return state
      const correct = checkAnswer(q, action.answer)
      const newStreak = correct ? state.streak + 1 : 0
      const newXp = correct ? state.xp + calcXP(state.streak + 1) : state.xp
      return {
        ...state,
        answers: [...state.answers, action.answer],
        streak: newStreak,
        maxStreak: Math.max(state.maxStreak, newStreak),
        xp: newXp,
        phase: 'feedback',
      }
    }
    case 'NEXT': {
      const nextIndex = state.currentIndex + 1
      if (nextIndex >= state.questions.length) {
        return { ...state, phase: 'done' }
      }
      return { ...state, currentIndex: nextIndex, phase: 'answering' }
    }
    case 'RESTART':
      return { ...state, currentIndex: 0, answers: [], streak: 0, xp: 0, phase: 'answering' }
    default:
      return state
  }
}

function checkAnswer(q: Question, userAnswer: unknown): boolean {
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
      const ans = userAnswer as number[]
      return JSON.stringify(ans) === JSON.stringify(correct)
    }
    case 'matching': {
      if (!Array.isArray(userAnswer)) return false
      const correct = q.answer as number[]
      const ans = userAnswer as number[]
      return JSON.stringify(ans) === JSON.stringify(correct)
    }
    default:
      return false
  }
}

function calcXP(streak: number): number {
  const base = 10
  if (streak >= 20) return base * 3
  if (streak >= 10) return Math.floor(base * 2.5)
  if (streak >= 5) return base * 2
  if (streak >= 3) return Math.floor(base * 1.5)
  return base
}

interface QuizContextValue {
  state: QuizState
  progress: QuizProgress
  startQuiz: (questions: Question[]) => void
  submitAnswer: (answer: number | number[] | string[] | boolean | string) => void
  nextQuestion: () => void
  restart: () => void
  saveQuizResult: () => void
  clearWrongId: (id: string) => void
  clearAllWrongIds: () => void
}

const QuizContext = createContext<QuizContextValue | null>(null)

export function QuizProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, {
    questions: [],
    currentIndex: 0,
    answers: [],
    streak: 0,
    maxStreak: 0,
    xp: 0,
    phase: 'idle',
  })
  const [progress, setProgress] = useState<QuizProgress>(loadProgress)

  useEffect(() => { saveProgress(progress) }, [progress])

  const startQuiz = useCallback((questions: Question[]) => {
    dispatch({ type: 'START_QUIZ', questions })
  }, [])

  const submitAnswer = useCallback((answer: number | number[] | string[] | boolean | string) => {
    dispatch({ type: 'ANSWER', answer })
  }, [])

  const nextQuestion = useCallback(() => {
    dispatch({ type: 'NEXT' })
  }, [])

  const restart = useCallback(() => {
    dispatch({ type: 'RESTART' })
  }, [])

  const saveQuizResult = useCallback(() => {
    const wrongIds = state.questions
      .filter((q, i) => {
        const a = state.answers[i]
        return a !== null && a !== undefined && !checkAnswer(q, a)
      })
      .map(q => q.id)

    setProgress(prev => {
      const newWrongIds = [...new Set([...prev.wrongIds, ...wrongIds])]
      const completions = { ...prev.sectionCompletions }
      const section = state.questions[0]?.section
      if (section) {
        completions[section] = (completions[section] ?? 0) + 1
      }
      return {
        ...prev,
        totalXP: prev.totalXP + state.xp,
        highestStreak: Math.max(prev.highestStreak, state.maxStreak),
        wrongIds: newWrongIds,
        sectionCompletions: completions,
        lastQuizDate: new Date().toISOString().slice(0, 10),
      }
    })
  }, [state.questions, state.answers, state.xp, state.maxStreak])

  const clearWrongId = useCallback((id: string) => {
    setProgress(prev => ({ ...prev, wrongIds: prev.wrongIds.filter(w => w !== id) }))
  }, [])

  const clearAllWrongIds = useCallback(() => {
    setProgress(prev => ({ ...prev, wrongIds: [] }))
  }, [])

  return (
    <QuizContext.Provider value={{
      state, progress,
      startQuiz, submitAnswer, nextQuestion, restart,
      saveQuizResult, clearWrongId, clearAllWrongIds,
    }}>
      {children}
    </QuizContext.Provider>
  )
}

export function useQuizContext() {
  const ctx = useContext(QuizContext)
  if (!ctx) throw new Error('useQuizContext must be used within QuizProvider')
  return ctx
}
