import { useState } from 'react'
import type { Question } from '../types'
import { shuffle } from '../utils/shuffle'

interface Props {
  question: Question
  onSubmit: (order: number[]) => void
  disabled: boolean
}

export default function OrderQuestion({ question, onSubmit, disabled }: Props) {
  const [items, setItems] = useState(() => {
    const indexed = (question.options ?? []).map((text, i) => ({ text, origIdx: i }))
    return shuffle(indexed)
  })

  const move = (idx: number, dir: number) => {
    if (disabled) return
    const newItems = [...items]
    const target = idx + dir
    if (target < 0 || target >= newItems.length) return
    ;[newItems[idx], newItems[target]] = [newItems[target], newItems[idx]]
    setItems(newItems)
  }

  const handleSubmit = () => {
    onSubmit(items.map(item => item.origIdx))
  }

  return (
    <div className="flex flex-col gap-2">
      {items.map((item, i) => (
        <div
          key={item.origIdx}
          className="flex items-center gap-3 bg-dark-900 border border-dark-700 rounded-xl px-4 py-3.5"
        >
          <span className="flex-shrink-0 w-7 h-7 rounded-full bg-dark-700 flex items-center justify-center text-xs font-bold text-dark-500">
            {i + 1}
          </span>
          <span className="flex-1 text-sm text-slate-200">{item.text}</span>
          {!disabled && (
            <div className="flex flex-col gap-0.5">
              <button
                onClick={() => move(i, -1)}
                disabled={i === 0}
                className="w-7 h-6 rounded bg-dark-700 flex items-center justify-center text-xs text-dark-400 hover:bg-dark-600 hover:text-slate-200 disabled:opacity-30 transition-colors"
              >
                ▲
              </button>
              <button
                onClick={() => move(i, 1)}
                disabled={i === items.length - 1}
                className="w-7 h-6 rounded bg-dark-700 flex items-center justify-center text-xs text-dark-400 hover:bg-dark-600 hover:text-slate-200 disabled:opacity-30 transition-colors"
              >
                ▼
              </button>
            </div>
          )}
        </div>
      ))}

      {!disabled && (
        <button
          onClick={handleSubmit}
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-accent to-accent-purple text-white font-semibold text-sm active:scale-[0.98] transition-transform mt-2"
        >
          确认排序
        </button>
      )}
    </div>
  )
}
