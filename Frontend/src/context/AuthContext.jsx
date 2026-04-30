import React, { createContext, useContext, useState, useEffect } from 'react'
import { useUsers } from '@/features/users/UserContext'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const { teachers, students } = useUsers()

  useEffect(() => {
    // Check if user is already logged in
    const storedUser = localStorage.getItem('classmate_user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const login = (idOrEmail, password) => {
    if (!idOrEmail || !password) {
      return { success: false, message: "Please provide both ID/Email and Password." };
    }

    const cleanInput = idOrEmail.trim().toLowerCase();

    // 1. Admin setup
    const adminUser = {
      id: 'ADMIN-01',
      studentId: 'admin',
      email: 'admin',
      name: 'Administrator',
      role: 'admin',
      password: 'admin',
    };

    // 2. Combine all users
    const allUsers = [adminUser, ...teachers, ...students];
    
    // Debug Logs
    console.log("=== LOGIN DEBUG ===");
    console.log("Input:", { cleanInput, password });
    console.log("Total Users Loaded:", allUsers.length);
    console.log("Students Count:", students.length);
    console.log("Teachers Count:", teachers.length);

    // 3. Find matched user
    const matchedUser = allUsers.find((u) => {
      // Safely lowercase all comparable fields
      const uId = (u.id || "").toLowerCase();
      const uStudentId = (u.studentId || "").toLowerCase();
      const uEmail = (u.email || "").toLowerCase();

      const isIdMatch = uId === cleanInput || uStudentId === cleanInput || uEmail === cleanInput;
      
      // Strict equality for password, allowing fallback for legacy students without password
      const isPasswordMatch = u.password === password || (u.role === "student" && !u.password && password === "stu@123");

      return isIdMatch && isPasswordMatch;
    });

    console.log("Matched User:", matchedUser);
    console.log("==================");

    // 4. Handle result
    if (matchedUser) {
      // Ensure role is consistently applied
      const userToSave = { ...matchedUser, loginTime: new Date() };
      
      // Fallback for role if it was somehow missing
      if (!userToSave.role) {
         if (teachers.some(t => t.id === userToSave.id)) userToSave.role = "teacher";
         else userToSave.role = "student";
      }

      localStorage.setItem('classmate_user', JSON.stringify(userToSave));
      setUser(userToSave);
      return { success: true, user: userToSave };
    }

    return { success: false, message: "Invalid credentials. Please check your ID/Email and Password." };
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
