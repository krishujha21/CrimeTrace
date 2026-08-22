// Owner: Frontend Lead | Last modified: 2026-08-22
import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useAuthStore } from './store/authStore'
import { Navbar } from './components/common/Navbar'
import { Sidebar } from './components/common/Sidebar'
import { ProtectedRoute } from './components/common/ProtectedRoute'
import { Login } from './pages/Login'
import { Dashboard } from './pages/Dashboard'
import { Alerts } from './pages/Alerts'
import { IntelReport } from './pages/IntelReport'
import { AuditLog } from './pages/AuditLog'
import { TeamView } from './pages/TeamView'
import { NotFound } from './pages/NotFound'

function AppLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  )
}

export function App() {
  const { isAuthenticated, role } = useAuthStore()

  // Determine default entry path for authenticated user
  const getDefaultRoute = () => {
    if (!isAuthenticated) return <Navigate to="/login" replace />
    if (role === 'admin') return <Navigate to="/dashboard" replace />
    return <Navigate to="/alerts" replace />
  }

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          className: 'bg-slate-900 text-slate-100 border border-slate-700 shadow-2xl text-xs rounded-xl font-sans',
          duration: 3500,
          style: {
            background: '#0f172a',
            color: '#f8fafc',
            border: '1px solid #334155'
          }
        }}
      />

      <Routes>
        {/* Public Route */}
        <Route path="/login" element={<Login />} />

        {/* Root Redirect */}
        <Route path="/" element={getDefaultRoute()} />

        {/* Protected Dashboard Route (Admin) */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <AppLayout>
                <Dashboard />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        {/* Protected Alerts Route (Admin, LEA, Bank) */}
        <Route
          path="/alerts"
          element={
            <ProtectedRoute>
              <AppLayout>
                <Alerts />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        {/* Protected Intel Report Route (Admin, LEA) */}
        <Route
          path="/intel"
          element={
            <ProtectedRoute>
              <AppLayout>
                <IntelReport />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        {/* Protected Audit Log Route (Admin) */}
        <Route
          path="/audit"
          element={
            <ProtectedRoute>
              <AppLayout>
                <AuditLog />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        {/* Protected Team View Route (Admin) */}
        <Route
          path="/team"
          element={
            <ProtectedRoute>
              <AppLayout>
                <TeamView />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        {/* 404 Catch All */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App
