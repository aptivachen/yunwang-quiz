import { useNavigate } from 'react-router-dom'
import { useQuizContext } from '../context/QuizContext'
import Header from '../components/Header'
import SectionCard from '../components/SectionCard'
import { questions, getQuestionsBySection, sectionNames, sectionCounts } from '../data/questions'
import { shuffle } from '../utils/shuffle'

const sectionMeta: Record<number, { icon: string; color: string; subtitle: string }> = {
  1: { icon: '🏛️', color: '#3b82f6', subtitle: '中国式现代化·三个总·两个途径' },
  2: { icon: '📡', color: '#8b5cf6', subtitle: '一二二五·力量大厦·BASIC6' },
  3: { icon: '🎯', color: '#22c55e', subtitle: '四四二三·十五五·互联网化转型' },
  4: { icon: '☁️', color: '#f59e0b', subtitle: '部门职责·网信安·智算运营' },
}

export default function HomePage() {
  const navigate = useNavigate()
  const { progress, startQuiz } = useQuizContext()

  const handleStart = (section?: number) => {
    const pool = section != null ? getQuestionsBySection(section) : questions
    startQuiz(shuffle(pool))
    navigate('/quiz')
  }

  const handleReviewWrong = () => {
    if (progress.wrongIds.length === 0) return
    const wrongQs = questions.filter(q => progress.wrongIds.includes(q.id))
    startQuiz(shuffle(wrongQs))
    navigate('/review')
  }

  return (
    <div className="min-h-screen bg-dark-900">
      <Header />
      <main className="max-w-lg mx-auto px-4 py-6">
        {/* Hero */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-extrabold text-slate-100 mb-2">
            云网技术中心
          </h2>
          <p className="text-base font-semibold text-slate-200">应知应会知识答题</p>
          <p className="text-sm text-slate-400 mt-2">
            融合 NotebookLM 学习模式 · 掌握核心知识点
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="bg-dark-800 border border-dark-700 rounded-2xl p-4 text-center">
            <div className="text-2xl font-extrabold text-warning">{progress.totalXP}</div>
            <div className="text-xs text-dark-500 mt-1">总 XP</div>
          </div>
          <div className="bg-dark-800 border border-dark-700 rounded-2xl p-4 text-center">
            <div className="text-2xl font-extrabold text-streak">{progress.highestStreak}</div>
            <div className="text-xs text-dark-500 mt-1">最高连胜</div>
          </div>
          <div className="bg-dark-800 border border-dark-700 rounded-2xl p-4 text-center">
            <div className="text-2xl font-extrabold text-accent">{progress.wrongIds.length}</div>
            <div className="text-xs text-dark-500 mt-1">错题本</div>
          </div>
        </div>

        {/* Full quiz button */}
        <button
          onClick={() => handleStart()}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-accent to-accent-purple text-white font-bold text-base active:scale-[0.98] transition-transform mb-8 shadow-lg shadow-accent/20"
        >
          全部题库 ({questions.length} 题)
        </button>

        {/* Section cards */}
        <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">
          分章节练习
        </h3>
        <div className="flex flex-col gap-3 mb-8">
          {[1, 2, 3, 4].map(s => (
            <SectionCard
              key={s}
              title={sectionNames[s]}
              subtitle={sectionMeta[s].subtitle}
              count={sectionCounts[s]}
              icon={sectionMeta[s].icon}
              color={sectionMeta[s].color}
              onClick={() => handleStart(s)}
            />
          ))}
        </div>

        {/* Wrong-answer review */}
        <button
          onClick={handleReviewWrong}
          disabled={progress.wrongIds.length === 0}
          className="w-full py-3.5 rounded-2xl border-2 border-danger/30 text-danger font-semibold text-sm active:scale-[0.98] transition-transform disabled:opacity-30 disabled:cursor-not-allowed"
        >
          {progress.wrongIds.length > 0
            ? `错题复习 (${progress.wrongIds.length} 题待复习)`
            : '暂无错题'}
        </button>
      </main>
    </div>
  )
}
