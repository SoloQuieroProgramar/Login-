import { useNavigate } from 'react-router-dom'
import './NotFound.css'

function NotFound() {

  const navigate = useNavigate()

  return(
    <div className='container'>
      <div className='notfound-box'>
        <h1>404</h1>
        <p>Page not found</p>
        <button onClick={() => navigate('/login')}>Go to Login</button>
      </div>
    </div>
  )
}

export default NotFound
