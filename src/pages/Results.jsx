import { useLocation, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { db, auth } from '../firebase/config'
import { doc, setDoc, getDoc } from 'firebase/firestore'

function Results() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const { score, total, category } = state || { score: 0, total: 10, category: 'Quiz' }
  const pct = Math.round((score / total) * 100)

  useEffect(() => {
    const saveScore = async () => {
      const user = auth.currentUser
      if (!user) return
      const ref = doc(db, 'scores', user.uid)
      const snap = await getDoc(ref)
      const prev = snap.exists() ? snap.data().score : 0
      if (score > prev) {
        await setDoc(ref, { name: user.displayName, score, category, uid: user.uid, updatedAt: new Date() })
      }
    }
    saveScore()
  }, [])

  const msg = pct === 100 ? '🎉 Perfect score!' : pct >= 70 ? '🔥 Great job!' : pct >= 40 ? '👍 Not bad!' : '😅 Keep practicing!'

  return (
    <div style={{ textAlign:'center', padding:'60px 24px' }}>
      <div style={{ fontSize:'80px', marginBottom:'16px' }}>{msg.split(' ')[0]}</div>
      <h2 style={{ fontSize:'32px', marginBottom:'8px' }}>{score} / {total}</h2>
      <p style={{ fontSize:'20px', color:'#aaa', marginBottom:'40px' }}>{msg.split(' ').slice(1).join(' ')}</p>
      <div style={{ display:'flex', gap:'16px', justifyContent:'center', flexWrap:'wrap' }}>
        <button onClick={() => navigate('/categories')} style={{ background:'#7c3aed', color:'white' }}>Play Again</button>
        <button onClick={() => navigate('/leaderboard')} style={{ background:'transparent', border:'2px solid #7c3aed', color:'white' }}>Leaderboard 🏆</button>
      </div>
    </div>
  )
}

export default Results