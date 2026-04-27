import type { Question } from '../types'

interface Props {
  question: Question
  selected: number[]
  onToggle: (index: number) => void
  onSubmit: () => void
  disabled: boolean
  submitted: boolean
}

export default function MultiSelectQuestion({ question, selected, onToggle, onSubmit, disabled, submitted }: Props) {
  const correct = question.answer as number[]
  const isCorrect = selected.length === correct.length && correct.every(c => selected.includes(c))

  return (
    <div className="flex flex-col gap-3">
      {question.options?.map((opt, i) => {
        const sel = selected.includes(i)
        let cls = 'border-dark-700 bg-dark-900'
        if (submitted && correct.includes(i)) cls = 'is-correct'
        else if (submitted && sel && !correct.includes(i)) cls = 'is-wrong'
        else if (sel) cls = 'selected'

        return (
          <button
            key={i}
            onClick={() => !submitted && onToggle(i)}
            disabled={submitted}
            className={`flex items-center gap-3 w-full text-left rounded-xl border px-4 py-3.5 transition-all duration-200 ${cls} ${submitted ? 'cursor-default opacity-60' : 'cursor-pointer active:scale-[0.98] hover:border-dark-600'}`}
          >
            <div className={`flex-shrink-0 w-6 h-6 rounded-md flex items-center justify-center text-xs border-2 transition-colors ${
              submitted && correct.includes(i)
                ? 'bg-success border-success'
                : submitted && sel && !correct.includes(i)
                  ? 'bg-danger border-danger'
                  : sel
                    ? 'bg-accent border-accent'
                    : 'border-dark-600'
            }`}>
              {((submitted && correct.includes(i)) || sel) && (
                <span className="text-white text-xs">{submitted && correct.includes(i) ? '✓' : ''}</span>
              )}
            </div>
            <span className="text-sm leading-snug text-slate-200">{opt}</span>
          </button>
        )
      })}

      {!submitted && selected.length > 0 && (
        <button
          onClick={onSubmit}
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-accent to-accent-purple text-white font-semibold text-sm active:scale-[0.98] transition-transform mt-2"
        >
          确认选择 ({selected.length}项)
        </button>
      )}
    </div>
  )
}
