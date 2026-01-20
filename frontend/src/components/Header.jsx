import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import './Header.css'

function Header() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <h1>📋 Task Dashboard</h1>
        </div>
        <div className="header-right">
          <span className="user-name">👤 {user?.name}</span>
          <button onClick={handleLogout} className="btn-logout">
            Logout
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
