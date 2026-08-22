// Owner: Frontend Lead | Last modified: 2026-08-22
import React from 'react'
import { Link } from 'react-router-dom'
import { ShieldAlert, ArrowLeft } from 'lucide-react'

export function NotFound() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
      <div className="w-16 h-16 rounded-2xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center mb-4">
        <ShieldAlert className="w-8 h-8 text-indigo-400" />
      </div>
      <h1 className="text-4xl font-extrabold text-white tracking-tight">404</h1>
      <h2 className="text-lg font-bold text-slate-300 mt-2">Tactical Sector Not Found</h2>
      <p className="text-xs text-slate-400 mt-1 max-w-sm">
        The requested routing endpoint does not exist or has been restricted under cyber operations protocol.
      </p>
      <Link
        to="/dashboard"
        className="mt-6 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors inline-flex items-center gap-2 shadow-lg shadow-indigo-600/30"
      >
        <ArrowLeft className="w-4 h-4" />
        Return to Command Dashboard
      </Link>
    </div>
  )
}
