import { createContext, useContext, useState, useEffect } from 'react'
import { login as loginApi, register as registerApi } from '../services/api'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    const data = await loginApi(email, password)
    localStorage.setItem('user', JSON.stringify(data))
    localStorage.setItem('token', data.token)
    setUser(data)
    return data
  }

  const register = async (name, email, password) => {
    const data = await registerApi(name, email, password)
    localStorage.setItem('user', JSON.stringify(data))
    localStorage.setItem('token', data.token)
    setUser(data)
    return data
  }

  const logout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    setUser(null)
  }

  const value = {
    user,
    login,
    register,
    logout,
    loading
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
