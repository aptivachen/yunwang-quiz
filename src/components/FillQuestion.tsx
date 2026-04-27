import { useState } from 'react'
import type { Question } from '../types'

interface Props {
  question: Question
  onSubmit: (val: string) => void
  disabled: boolean
}

export default function FillQuestion({ question, onSubmit, disabled }: Props) {
  const [val, setVal] = useState('')

  return (
    <div className="flex flex-col gap-3">
      <input
        type="text"
        value={val}
        onChange={e => setVal(e.target.value)}
        disabled={disabled}
        placeholder="输入你的答案..."
        className="w-full bg-dark-900 border border-dark-700 rounded-xl px-4 py-3.5 text-sm text-slate-200 placeholder:text-dark-600 outline-none focus:border-accent transition-colors"
        onKeyDown={e => {
          if (e.key === 'Enter' && val.trim() && !disabled) {
            onSubmit(val.trim())
          }
        }}
      />
      <p className="text-xs text-dark-500">
        提示：需包含 {question.keywords?.length ?? 0} 个关键信息
      </p>
      {!disabled && (
        <button
          onClick={() => val.trim() && onSubmit(val.trim())}
          disabled={!val.trim()}
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-accent to-accent-purple text-white font-semibold text-sm active:scale-[0.98] transition-transform disabled:opacity-40"
        >
          提交答案
        </button>
      )}
    </div>
  )
}
