import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
<Navbar />
const categories = [
  { name: 'Science', id: 17, emoji: '🔬' },
  { name: 'Computers', id: 18, emoji: '💻' },
  { name: 'History', id: 23, emoji: '📜' },
  { name: 'Sports', id: 21, emoji: '⚽' },
  { name: 'Geography', id: 22, emoji: '🌍' },
  { name: 'Music', id: 12, emoji: '🎵' },
]

function Categories() {
  const navigate = useNavigate()

  const startQuiz = (category) => {
    localStorage.setItem('category', JSON.stringify(category))
    navigate('/quiz')
  }

  return (
     <div>
    <Navbar />
    <div style={{ padding:'40px', textAlign:'center' }}></div>
    <div style={{ padding:'40px', textAlign:'center' }}>
      <h2 style={{ fontSize:'32px', marginBottom:'8px' }}>Pick a Topic</h2>
      <p style={{ color:'#aaa', marginBottom:'40px' }}>10 questions · 15 seconds each</p>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(160px, 1fr))', gap:'20px', maxWidth:'700px', margin:'0 auto' }}>
        {categories.map(cat => (
          <button key={cat.id} onClick={() => startQuiz(cat)}
            style={{ background:'#1a1a2e', border:'2px solid #7c3aed', borderRadius:'16px', padding:'32px 16px', fontSize:'16px', color:'white', display:'flex', flexDirection:'column', alignItems:'center', gap:'12px' }}>
            <span style={{ fontSize:'40px' }}>{cat.emoji}</span>
            {cat.name}
          </button>
        ))}
      </div>
      <button onClick={() => navigate('/leaderboard')} style={{ marginTop:'40px', background:'transparent', border:'2px solid #7c3aed', color:'white' }}>
        View Leaderboard 🏆
      </button>
    </div></div>
)
}

export default Categories