import React, { createContext, useCallback, useContext, useMemo, useState } from 'react'

const AuthContext = createContext({
  isAuthenticated: false,
  user: null,
  login: async () => {},
  logout: () => {},
})

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = sessionStorage.getItem('user')
    return raw ? JSON.parse(raw) : null
  })

  const login = useCallback(async (email, password) => {
    await new Promise(r => setTimeout(r, 900))
    const isValid = /.+@.+\..+/.test(email) && password.length >= 6
    if (!isValid || email !== 'test@example.com' || password !== 'password123') {
      const error = new Error('Invalid email or password')
      error.code = 'AUTH_FAILED'
      throw error
    }
    const nextUser = { id: '1', email, name: 'Test User' }
    setUser(nextUser)
    sessionStorage.setItem('user', JSON.stringify(nextUser))
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    sessionStorage.removeItem('user')
  }, [])

  const value = useMemo(() => ({ isAuthenticated: !!user, user, login, logout }), [user, login, logout])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}


