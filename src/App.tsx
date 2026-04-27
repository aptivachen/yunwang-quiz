import { HashRouter, Routes, Route } from 'react-router-dom'
import { QuizProvider } from './context/QuizContext'
import HomePage from './pages/HomePage'
import QuizPage from './pages/QuizPage'
import ResultPage from './pages/ResultPage'
import ReviewPage from './pages/ReviewPage'

export default function App() {
  return (
    <QuizProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/result" element={<ResultPage />} />
          <Route path="/review" element={<ReviewPage />} />
        </Routes>
      </HashRouter>
    </QuizProvider>
  )
}
