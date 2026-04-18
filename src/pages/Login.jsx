import { auth, provider } from '../firebase/config'
import { signInWithPopup } from 'firebase/auth'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'

function Login() {
  const navigate = useNavigate()

  // If user is already logged in, skip login page
  useEffect(() => {
    const unsub = auth.onAuthStateChanged((user) => {
      if (user) navigate('/categories')
    })
    return () => unsub()
  }, [])

  const handleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider)
      if (result.user) {
        navigate('/categories')
      }
    } catch (err) {
      // Only show error for real failures, not popup closing
      if (err.code === 'auth/popup-closed-by-user') {
        // User just closed the popup — not a real error, do nothing
        return
      }
      if (err.code === 'auth/cancelled-popup-request') {
        // Multiple popups opened — not a real error, do nothing
        return
      }
      // Only alert for actual errors
      console.error(err)
      alert('Login failed: ' + err.message)
    }
  }

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      gap: '24px',
      background: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)'
    }}>
      <div style={{ fontSize: '72px' }}>🧠</div>
      <h1 style={{ fontSize: '48px', fontWeight: '800', letterSpacing: '2px' }}>
        Quiz<span style={{ color: '#7c3aed' }}>Verse</span>
      </h1>
      <p style={{ color: '#aaa', fontSize: '18px' }}>
        Test your knowledge. Beat the clock.
      </p>

      <div style={{
        background: '#1a1a2e',
        border: '1px solid #2a2a4a',
        borderRadius: '16px',
        padding: '40px',
        textAlign: 'center',
        width: '340px'
      }}>
        <p style={{ color: '#ccc', marginBottom: '24px', fontSize: '15px' }}>
          Sign in to track your scores and compete on the leaderboard
        </p>
        <button
          onClick={handleLogin}
          style={{
            background: 'white',
            color: '#333',
            fontSize: '15px',
            padding: '14px 28px',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            margin: '0 auto',
            fontWeight: '600',
            boxShadow: '0 2px 8px rgba(0,0,0,0.3)'
          }}>
          <img
            src="https://www.google.com/favicon.ico"
            width="20"
            height="20"
            alt="Google"
          />
          Sign in with Google
        </button>
      </div>

      <p style={{ color: '#555', fontSize: '13px' }}>
        Free to play · No credit card needed
      </p>
    </div>
  )
}

export default Login