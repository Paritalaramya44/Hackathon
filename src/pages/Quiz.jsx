import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import Timer from '../components/Timer'
import { auth } from '../firebase/config'

function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5) }

function Quiz() {
  const [questions, setQuestions] = useState([])
  const [current, setCurrent] = useState(0)
  const [score, setScore] = useState(0)
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  const category = JSON.parse(localStorage.getItem('category') || '{"id":18,"name":"Computers"}')

  useEffect(() => {
    axios.get(`https://opentdb.com/api.php?amount=10&category=${category.id}&difficulty=medium&type=multiple`)
      .then(res => {
        const qs = res.data.results.map(q => ({
          ...q,
          answers: shuffle([...q.incorrect_answers, q.correct_answer])
        }))
        setQuestions(qs)
        setLoading(false)
      })
  }, [])

  const handleAnswer = (answer) => {
    if (selected) return
    setSelected(answer)
    if (answer === questions[current].correct_answer) {
      setScore(s => s + 1)
    }
    setTimeout(() => nextQuestion(), 1000)
  }

  const nextQuestion = () => {
    if (current + 1 >= questions.length) {
      navigate('/results', { state: { score, total: questions.length, category: category.name } })
    } else {
      setCurrent(c => c + 1)
      setSelected(null)
    }
  }

  if (loading) return <div style={{ textAlign:'center', padding:'80px', fontSize:'24px' }}>Loading questions...</div>

  const q = questions[current]

  return (
    <div style={{ maxWidth:'680px', margin:'40px auto', padding:'24px' }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'8px', color:'#aaa' }}>
        <span>{category.name}</span>
        <span>Question {current + 1} / {questions.length}</span>
      </div>
      <div style={{ background:'#333', borderRadius:'8px', height:'6px', marginBottom:'24px' }}>
        <div style={{ width:`${((current+1)/questions.length)*100}%`, height:'100%', background:'#7c3aed', borderRadius:'8px', transition:'width 0.3s' }} />
      </div>
      <Timer key={current} seconds={15} onTimeout={nextQuestion} />
      <div style={{ background:'#1a1a2e', borderRadius:'16px', padding:'28px', marginBottom:'24px', fontSize:'20px', lineHeight:1.5 }}
        dangerouslySetInnerHTML={{ __html: q.question }} />
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' }}>
        {q.answers.map((ans, i) => {
          let bg = '#1a1a2e'
          if (selected) bg = ans === q.correct_answer ? '#166534' : ans === selected ? '#7f1d1d' : '#1a1a2e'
          return (
            <button key={i} onClick={() => handleAnswer(ans)}
              style={{ background:bg, border:'2px solid #7c3aed', color:'white', padding:'16px', borderRadius:'12px', fontSize:'15px', textAlign:'left', transition:'background 0.3s' }}
              dangerouslySetInnerHTML={{ __html: ans }} />
          )
        })}
      </div>
      <p style={{ textAlign:'center', marginTop:'16px', color:'#aaa' }}>Score: {score}</p>
    </div>
  )
}

export default Quiz