import { useState } from 'react'
import type { Question } from '../types'

interface Props {
  question: Question
  onSubmit: (pairs: number[]) => void
  disabled: boolean
}

export default function MatchingQuestion({ question, onSubmit, disabled }: Props) {
  const leftItems = (question.options ?? []).map((text, i) => ({ text, idx: i }))
  const rightItems = (question.options ?? []).map((text, i) => ({ text, idx: i }))

  // Simplified matching: user selects order of right items to match left items
  const [selectedLeft, setSelectedLeft] = useState<number | null>(null)
  const [pairs, setPairs] = useState<Record<number, number>>({})
  const [usedRight, setUsedRight] = useState<Set<number>>(new Set())

  const handleLeftClick = (idx: number) => {
    if (disabled || pairs[idx] !== undefined) return
    setSelectedLeft(idx)
  }

  const handleRightClick = (idx: number) => {
    if (disabled || selectedLeft === null || usedRight.has(idx)) return
    const newPairs = { ...pairs, [selectedLeft]: idx }
    setPairs(newPairs)
    setUsedRight(new Set([...usedRight, idx]))
    setSelectedLeft(null)
  }

  const allPaired = Object.keys(pairs).length === leftItems.length

  return (
    <div className="flex gap-4">
      <div className="flex-1 flex flex-col gap-2">
        <div className="text-xs text-dark-500 mb-1 font-semibold">左栏</div>
        {leftItems.map(item => (
          <button
            key={item.idx}
            onClick={() => handleLeftClick(item.idx)}
            disabled={disabled || pairs[item.idx] !== undefined}
            className={`w-full text-left rounded-xl border px-4 py-3 text-sm transition-all ${
              pairs[item.idx] !== undefined
                ? 'bg-success/10 border-success/40 text-slate-300'
                : selectedLeft === item.idx
                  ? 'bg-accent/10 border-accent text-slate-200'
                  : 'bg-dark-900 border-dark-700 text-slate-400 hover:border-dark-600'
            } ${disabled ? 'cursor-default' : 'cursor-pointer'}`}
          >
            <span className="text-xs text-dark-500">{item.idx + 1}.</span> {item.text}
          </button>
        ))}
      </div>
      <div className="flex-1 flex flex-col gap-2">
        <div className="text-xs text-dark-500 mb-1 font-semibold">右栏</div>
        {rightItems.map(item => (
          <button
            key={item.idx}
            onClick={() => handleRightClick(item.idx)}
            disabled={disabled || usedRight.has(item.idx) || selectedLeft === null}
            className={`w-full text-left rounded-xl border px-4 py-3 text-sm transition-all ${
              usedRight.has(item.idx)
                ? 'bg-success/10 border-success/40 text-slate-300'
                : selectedLeft !== null
                  ? 'bg-dark-900 border-dark-600 text-slate-200 hover:border-accent cursor-pointer'
                  : 'bg-dark-900 border-dark-700 text-slate-400'
            } ${disabled || selectedLeft === null ? 'cursor-default' : 'cursor-pointer'}`}
          >
            <span className="text-xs text-dark-500">{item.idx + 1}.</span> {item.text}
          </button>
        ))}
      </div>

      {allPaired && !disabled && (
        <button
          onClick={() => {
            const result = leftItems.map(l => pairs[l.idx])
            onSubmit(result)
          }}
          className="w-full mt-4 py-3.5 rounded-xl bg-gradient-to-r from-accent to-accent-purple text-white font-semibold text-sm active:scale-[0.98] transition-transform"
        >
          确认配对
        </button>
      )}
    </div>
  )
}
