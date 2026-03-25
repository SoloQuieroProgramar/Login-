import { createContext, useState } from 'react'

export const AuthContext = createContext()

export function AuthProvider({children}) {

  const [user, setUser] = useState(null)

  const login = (email, password) => {
    // hardcoded user for now
    if(email === 'user@example.com' && password === '1234'){
      setUser({email, name:'John Doe'})
      localStorage.setItem('user', email)
      return true
    }
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  return(
    <AuthContext.Provider value={{user, login, logout}}>
      {children}
    </AuthContext.Provider>
  )
}
