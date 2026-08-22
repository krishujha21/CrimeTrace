// Owner: Frontend Lead | Last modified: 2026-08-22
import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
import { ROUTE_ACCESS } from '../../config/roles'
import toast from 'react-hot-toast'

export function ProtectedRoute({ children }) {
  const { isAuthenticated, role } = useAuthStore()
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // Check access permissions for the current path
  const currentPath = '/' + location.pathname.split('/')[1]
  const allowedRoles = ROUTE_ACCESS[currentPath]

  if (allowedRoles && !allowedRoles.includes(role)) {
    toast.error(`Access restricted for role '${role}' to ${currentPath}`)
    // Redirect to permitted default page
    if (role === 'lea' || role === 'bank') {
      return <Navigate to="/alerts" replace />
    }
    return <Navigate to="/login" replace />
  }

  return children
}
