import type { Question } from '../types'

interface Props {
  question: Question
  selected: number | null
  onSelect: (index: number) => void
  disabled: boolean
}

const letters = ['A', 'B', 'C', 'D', 'E', 'F']

export default function ChoiceQuestion({ question, selected, onSelect, disabled }: Props) {
  return (
    <div className="flex flex-col gap-3">
      {question.options?.map((opt, i) => {
        let cls = 'option border-dark-700 bg-dark-900'
        if (disabled && i === (question.answer as number)) cls = 'option is-correct'
        else if (disabled && i === selected && i !== (question.answer as number)) cls = 'option is-wrong'
        else if (selected === i) cls = 'option selected'

        return (
          <button
            key={i}
            onClick={() => onSelect(i)}
            disabled={disabled}
            className={`flex items-center gap-3 w-full text-left rounded-xl border px-4 py-3.5 transition-all duration-200 ${cls} ${disabled ? 'cursor-default opacity-60' : 'cursor-pointer active:scale-[0.98] hover:border-dark-600'}`}
          >
            <span className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border ${
              selected === i && !disabled
                ? 'bg-accent border-accent text-white'
                : disabled && i === (question.answer as number)
                  ? 'bg-success border-success text-white'
                  : disabled && i === selected
                    ? 'bg-danger border-danger text-white'
                    : 'border-dark-600 text-dark-600'
            }`}>
              {letters[i]}
            </span>
            <span className="text-sm leading-snug text-slate-200">{opt}</span>
          </button>
        )
      })}
    </div>
  )
}
