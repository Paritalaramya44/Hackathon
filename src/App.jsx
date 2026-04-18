import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Categories from './pages/Categories'
import Quiz from './pages/Quiz'
import Results from './pages/Results'
import Leaderboard from './pages/Leaderboard'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/results" element={<Results />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App