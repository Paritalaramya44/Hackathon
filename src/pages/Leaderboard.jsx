import { useEffect, useState } from 'react'
import { db } from '../firebase/config'
import { collection, onSnapshot, orderBy, query, limit } from 'firebase/firestore'
import { useNavigate } from 'react-router-dom'

function Leaderboard() {
  const [scores, setScores] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const q = query(collection(db, 'scores'), orderBy('score', 'desc'), limit(10))
    const unsub = onSnapshot(q, snap => {
      setScores(snap.docs.map(d => d.data()))
    })
    return () => unsub()
  }, [])

  const medals = ['🥇','🥈','🥉']

  return (
    <div style={{ maxWidth:'560px', margin:'40px auto', padding:'24px' }}>
      <button onClick={() => navigate('/categories')} style={{ background:'transparent', border:'none', color:'#aaa', marginBottom:'24px', padding:'0' }}>← Back</button>
      <h2 style={{ fontSize:'32px', marginBottom:'8px', textAlign:'center' }}>🏆 Leaderboard</h2>
      <p style={{ textAlign:'center', color:'#aaa', marginBottom:'32px' }}>Updates live in real time</p>
      {scores.length === 0 && <p style={{ textAlign:'center', color:'#aaa' }}>No scores yet. Be the first!</p>}
      {scores.map((s, i) => (
        <div key={s.uid} style={{ display:'flex', alignItems:'center', gap:'16px', background:'#1a1a2e', borderRadius:'12px', padding:'16px 20px', marginBottom:'12px', border: i===0 ? '2px solid gold' : '1px solid #333' }}>
          <span style={{ fontSize:'28px', minWidth:'36px' }}>{medals[i] || `#${i+1}`}</span>
          <div style={{ flex:1 }}>
            <p style={{ fontWeight:'bold', fontSize:'16px' }}>{s.name}</p>
            <p style={{ color:'#aaa', fontSize:'13px' }}>{s.category}</p>
          </div>
          <span style={{ fontSize:'24px', fontWeight:'bold', color:'#7c3aed' }}>{s.score}/10</span>
        </div>
      ))}
    </div>
  )
}

export default Leaderboard