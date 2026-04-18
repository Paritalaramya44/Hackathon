import { useNavigate } from 'react-router-dom'
import { auth } from '../firebase/config'
import { signOut } from 'firebase/auth'

function Navbar() {
  const navigate = useNavigate()
  const user = auth.currentUser

  const handleLogout = async () => {
    await signOut(auth)
    navigate('/')
  }

  return (
    <nav style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '14px 32px',
      background: '#12102b',
      borderBottom: '1px solid #2a2a4a',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      {/* Left — Logo */}
      <div
        onClick={() => navigate('/categories')}
        style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}
      >
        <span style={{ fontSize: '24px' }}>🧠</span>
        <span style={{ fontSize: '20px', fontWeight: '700', color: 'white', letterSpacing: '1px' }}>
          Quiz<span style={{ color: '#7c3aed' }}>Verse</span>
        </span>
      </div>

      {/* Middle — Nav Links */}
      <div style={{ display: 'flex', gap: '8px' }}>
        <button
          onClick={() => navigate('/categories')}
          style={{
            background: 'transparent',
            border: '1px solid #2a2a4a',
            color: '#ccc',
            padding: '8px 18px',
            borderRadius: '8px',
            fontSize: '14px'
          }}>
          🏠 Home
        </button>
        <button
          onClick={() => navigate('/leaderboard')}
          style={{
            background: 'transparent',
            border: '1px solid #2a2a4a',
            color: '#ccc',
            padding: '8px 18px',
            borderRadius: '8px',
            fontSize: '14px'
          }}>
          🏆 Leaderboard
        </button>
      </div>

      {/* Right — User info + Logout */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {user && (
          <>
            <img
              src={user.photoURL}
              alt="avatar"
              style={{ width: '34px', height: '34px', borderRadius: '50%', border: '2px solid #7c3aed' }}
            />
            <span style={{ fontSize: '13px', color: '#aaa', maxWidth: '120px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {user.displayName}
            </span>
          </>
        )}
        <button
          onClick={handleLogout}
          style={{
            background: '#7c3aed',
            color: 'white',
            padding: '8px 16px',
            borderRadius: '8px',
            fontSize: '13px'
          }}>
          Logout
        </button>
      </div>
    </nav>
  )
}

export default Navbar