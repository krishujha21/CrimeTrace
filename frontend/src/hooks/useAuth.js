// Owner: Frontend Lead | Last modified: 2026-08-22
import { useAuthStore } from '../store/authStore'
import { apiCall } from '../config/api'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

export function useAuth() {
  const { user, token, role, isAuthenticated, login, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogin = async (email, password) => {
    try {
      const data = await apiCall('post', '/api/auth/login', { email, password })
      if (data && data.access_token) {
        login(data.user || { email, role: data.role }, data.access_token)
        toast.success(`Welcome back, ${data.user?.name || email}`)
        
        // Redirect according to role permissions
        if (data.role === 'admin') {
          navigate('/dashboard')
        } else if (data.role === 'lea') {
          navigate('/alerts')
        } else {
          navigate('/alerts')
        }
        return true
      }
      return false
    } catch (err) {
      toast.error('Authentication failed. Check credentials.')
      return false
    }
  }

  const handleLogout = () => {
    logout()
    toast('Logged out successfully', { icon: '🔒' })
    navigate('/login')
  }

  return {
    user,
    token,
    role,
    isAuthenticated,
    login: handleLogin,
    logout: handleLogout
  }
}
