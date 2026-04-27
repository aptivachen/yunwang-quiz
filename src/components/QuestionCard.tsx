import type { Question } from '../types'

const typeLabels: Record<string, string> = {
  'choice': '单选题',
  'multi-select': '多选题',
  'fill': '填空题',
  'order': '排序题',
  'matching': '配对题',
  'true-false': '判断题',
}

const typeColors: Record<string, string> = {
  'choice': 'bg-blue-900/40 text-blue-300',
  'multi-select': 'bg-purple-900/40 text-purple-300',
  'fill': 'bg-emerald-900/40 text-emerald-300',
  'order': 'bg-orange-900/40 text-orange-300',
  'matching': 'bg-pink-900/40 text-pink-300',
  'true-false': 'bg-cyan-900/40 text-cyan-300',
}

const diffLabels: Record<string, string> = {
  'easy': '简单',
  'medium': '中等',
  'hard': '困难',
}

export default function QuestionCard({
  question,
  index,
  total,
  children,
}: {
  question: Question
  index: number
  total: number
  children: React.ReactNode
}) {
  return (
    <div className="bg-dark-800 border border-dark-700 rounded-2xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${typeColors[question.type]}`}>
          {typeLabels[question.type]}
        </span>
        <span className="text-xs text-dark-500 bg-dark-700 px-2 py-1 rounded-full">
          {diffLabels[question.difficulty]}
        </span>
        <span className="text-xs text-dark-500 ml-auto">
          {index + 1}/{total}
        </span>
      </div>

      <h2 className="text-base font-semibold text-slate-100 leading-relaxed mb-5">
        {question.text}
      </h2>

      {children}
    </div>
  )
}
