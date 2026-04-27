import type { Question } from '../types'

interface FeedbackPanelProps {
  correct: boolean
  question: Question
}

export default function FeedbackPanel({ correct, question }: FeedbackPanelProps) {
  return (
    <div
      className={`mt-5 p-5 rounded-2xl border text-sm leading-relaxed transition-all duration-300 ${
        correct
          ? 'bg-success/10 border-success/30 text-success/90'
          : 'bg-danger/10 border-danger/30 text-danger/90'
      }`}
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="text-lg">{correct ? '✓' : '✗'}</span>
        <span className="font-semibold text-slate-200">
          {correct ? '回答正确' : '回答错误'}
        </span>
        {correct && (
          <span className="text-xs bg-success/20 text-success px-2 py-0.5 rounded-full ml-auto">
            +XP
          </span>
        )}
      </div>

      {!correct && (
        <div className="mb-3 p-3 bg-dark-700/50 rounded-xl text-slate-300">
          <span className="text-xs text-dark-500 uppercase tracking-wide">正确答案</span>
          <div className="mt-1 text-sm font-medium text-slate-100">
            {renderCorrectAnswer(question)}
          </div>
        </div>
      )}

      <div className="text-slate-300">{question.explanation}</div>

      <div className="mt-3 pt-3 border-t border-dark-700/50 flex items-center gap-1.5 text-xs text-dark-500">
        <span>📖</span>
        <span>{question.source}</span>
      </div>
    </div>
  )
}

function renderCorrectAnswer(q: Question): string {
  switch (q.type) {
    case 'choice':
    case 'true-false': {
      const idx = q.answer as number
      if (q.options && idx < q.options.length) return q.options[idx]
      return String(q.answer)
    }
    case 'multi-select': {
      const indices = q.answer as number[]
      if (q.options) return indices.map(i => q.options![i]).join('、')
      return indices.join(', ')
    }
    case 'fill':
      return (q.keywords ?? []).join('、')
    case 'order': {
      const order = q.answer as number[]
      if (q.options) return order.map(i => q.options![i]).join(' → ')
      return order.join(' → ')
    }
    case 'matching':
      return '见解释'
    default:
      return ''
  }
}
