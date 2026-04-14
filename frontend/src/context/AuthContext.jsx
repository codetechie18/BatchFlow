import React, { createContext, useContext, useState, useEffect } from 'react'
import { useUsers } from '@/features/users/UserContext'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const { teachers } = useUsers()

  useEffect(() => {
    // Check if user is already logged in
    const storedUser = localStorage.getItem('classmate_user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const login = (idOrEmail, password) => {
    // Admin bypass explicitly
    if (idOrEmail === 'admin' && password === 'admin') {
      const adminUser = {
        id: 'ADMIN-01',
        name: 'Administrator',
        role: 'admin',
        loginTime: new Date()
      }
      localStorage.setItem('classmate_user', JSON.stringify(adminUser))
      setUser(adminUser)
      return { success: true, user: adminUser }
    }

    // Check Teachers specifically
    const foundTeacher = teachers.find(
      (t) => (t.id === idOrEmail || t.email === idOrEmail) && t.password === password
    )

    if (foundTeacher) {
      const teacherUser = { ...foundTeacher, role: 'teacher', loginTime: new Date() }
      localStorage.setItem('classmate_user', JSON.stringify(teacherUser))
      setUser(teacherUser)
      return { success: true, user: teacherUser }
    }

    return { success: false, message: "Invalid credentials." }
  }

  const logout = () => {
    localStorage.removeItem('classmate_user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
