import { auth, provider } from '../firebase/config'
import { signInWithPopup } from 'firebase/auth'
import { useNavigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate()

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, provider)
      navigate('/categories')
    } catch (err) {
      alert('Login failed. Try again.')
    }
  }

  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', minHeight:'100vh', gap:'24px' }}>
      <h1 style={{ fontSize:'48px' }}>🧠 QuizVerse</h1>
      <p style={{ color:'#aaa', fontSize:'18px' }}>Test your knowledge. Beat the clock.</p>
      <button onClick={handleLogin} style={{ background:'#4285F4', color:'white', fontSize:'18px', padding:'14px 32px' }}>
        Sign in with Google
      </button>
    </div>
  )
}

export default Login