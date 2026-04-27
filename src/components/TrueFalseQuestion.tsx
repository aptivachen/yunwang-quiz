interface Props {
  onSelect: (val: boolean) => void
  selected: boolean | null
  disabled: boolean
  correctAnswer: boolean
}

export default function TrueFalseQuestion({ onSelect, selected, disabled, correctAnswer }: Props) {
  return (
    <div className="flex gap-4">
      {[true, false].map(val => {
        const isSelected = selected === val
        const isCorrect = disabled && val === correctAnswer
        const isWrong = disabled && isSelected && val !== correctAnswer

        let cls = 'bg-dark-900 border-dark-700'
        if (isCorrect) cls = 'is-correct'
        else if (isWrong) cls = 'is-wrong'
        else if (isSelected) cls = 'selected'

        return (
          <button
            key={String(val)}
            onClick={() => onSelect(val)}
            disabled={disabled}
            className={`flex-1 py-5 rounded-xl border-2 text-lg font-semibold transition-all duration-200 ${cls} ${disabled ? 'cursor-default opacity-60' : 'cursor-pointer active:scale-[0.98] hover:border-dark-600'}`}
          >
            <span className={`${isCorrect ? 'text-success' : isWrong ? 'text-danger' : isSelected ? 'text-accent' : 'text-slate-400'}`}>
              {val ? '✓ 正确' : '✗ 错误'}
            </span>
          </button>
        )
      })}
    </div>
  )
}
