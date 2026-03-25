import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import './Dashboard.css'

function Dashboard() {

  const {user, logout} = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return(
    <div className='container'>
      <div className='dashboard-box'>
        <h1>Welcome, {user?.name}! 👋</h1>
        <p className='email'>{user?.email}</p>
        <div className='badges'>
          <span className='badge'>✅ Context API</span>
          <span className='badge'>✅ Custom Hooks</span>
          <span className='badge'>✅ React Router</span>
          <span className='badge'>✅ Protected Route</span>
        </div>
        <button onClick={handleLogout}>Log Out</button>
      </div>
    </div>
  )
}

export default Dashboard
