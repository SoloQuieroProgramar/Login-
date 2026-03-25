import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaGoogle } from 'react-icons/fa'
import { FaApple } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'
import { RiLockPasswordFill } from 'react-icons/ri'
import { useAuth } from '../hooks/useAuth'
import { useForm } from '../hooks/useForm'
import './Login.css'

function Login() {

  const {login} = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')

  const {values, errors, handleChange, validate} = useForm({
    email:'',
    password:''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if(!validate()) return

    const ok = login(values.email, values.password)
    if(ok){
      navigate('/dashboard')
    } else {
      setError('Invalid email or password')
    }
  }

  return(
    <div className='container'>
      <form onSubmit={handleSubmit}>
        <h1>Log in with</h1>
        <div className='card-main'>
          <div className='card'><FaGoogle /> Google</div>
          <div className='card'><FaApple /> Apple</div>
        </div>
        <h1>--------------or--------------</h1>

        <div className='input-box'>
          <div className='icon'><MdEmail /></div>
          <input
            type='email'
            name='email'
            placeholder='Email'
            value={values.email}
            onChange={handleChange}
          />
          {errors.email && <p className='error'>{errors.email}</p>}
        </div>

        <div className='input-box'>
          <div className='icon'><RiLockPasswordFill /></div>
          <input
            type='password'
            name='password'
            placeholder='Password'
            value={values.password}
            onChange={handleChange}
          />
          {errors.password && <p className='error'>{errors.password}</p>}
        </div>

        <div className='fbbtn'>
          <a href='#'>Forgot Password?</a>
        </div>

        {error && <p className='error'>{error}</p>}

        <button type='submit'>Log In</button>
        <p>Don't have an account? <a href='#'>SignUp</a></p>
        <p className='hint'>💡 user@example.com / 1234</p>
      </form>
    </div>
  )
}

export default Login
