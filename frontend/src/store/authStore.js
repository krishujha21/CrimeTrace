// Owner: Frontend Lead | Last modified: 2026-08-22
import { create } from 'zustand'

const savedToken = localStorage.getItem('ct_token')
let savedUser = null
try {
  savedUser = JSON.parse(localStorage.getItem('ct_user'))
} catch {
  savedUser = null
}
const savedRole = localStorage.getItem('ct_role') || (savedUser?.role ?? null)

export const useAuthStore = create((set) => ({
  user: savedUser,
  token: savedToken,
  role: savedRole,
  isAuthenticated: Boolean(savedToken),

  login: (userData, token) => {
    localStorage.setItem('ct_token', token)
    localStorage.setItem('ct_user', JSON.stringify(userData))
    localStorage.setItem('ct_role', userData.role)
    set({
      user: userData,
      token,
      role: userData.role,
      isAuthenticated: true
    })
  },

  logout: () => {
    localStorage.removeItem('ct_token')
    localStorage.removeItem('ct_user')
    localStorage.removeItem('ct_role')
    set({
      user: null,
      token: null,
      role: null,
      isAuthenticated: false
    })
  }
}))
