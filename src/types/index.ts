export type QuestionType = 'choice' | 'multi-select' | 'fill' | 'order' | 'matching' | 'true-false'

export interface MatchPair {
  left: string
  right: string
}

export interface Question {
  id: string
  type: QuestionType
  section: 1 | 2 | 3 | 4
  sectionName: string
  difficulty: 'easy' | 'medium' | 'hard'
  text: string
  options?: string[]
  pairs?: MatchPair[]
  answer: number | number[] | string[] | boolean | string
  explanation: string
  source: string
  keywords?: string[]
}

export interface QuizProgress {
  totalXP: number
  highestStreak: number
  wrongIds: string[]
  sectionCompletions: Record<string, number>
  lastQuizDate: string | null
}
