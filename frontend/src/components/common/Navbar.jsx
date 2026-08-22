// Owner: Frontend Lead | Last modified: 2026-08-22
import React from 'react'
import { useAuth } from '../../hooks/useAuth'
import { RoleBadge } from './RoleBadge'
import { Shield, Bell, LogOut, Activity, Database, Lock } from 'lucide-react'

export function Navbar() {
  const { user, role, logout } = useAuth()

  return (
    <header className="h-16 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 sticky top-0 z-40 px-4 sm:px-6 flex items-center justify-between">
      {/* Left: Branding */}
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 p-0.5 shadow-lg shadow-indigo-500/20">
          <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
            <Shield className="w-5 h-5 text-indigo-400" />
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg text-white tracking-tight">CrimeTrace <span className="text-indigo-400">AI</span></span>
            <span className="text-[10px] font-mono uppercase bg-indigo-950/80 text-indigo-300 px-1.5 py-0.5 rounded border border-indigo-800/60 font-semibold">PS 26184</span>
          </div>
          <p className="text-[11px] text-slate-400 font-medium">I4C / Ministry of Home Affairs • Predictive Hotspot Engine</p>
        </div>
      </div>

      {/* Center: Live Status Indicators */}
      <div className="hidden lg:flex items-center gap-6 px-4 py-1.5 rounded-full bg-slate-800/60 border border-slate-700/50 text-xs">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-slate-300 font-medium flex items-center gap-1">
            <Activity className="w-3.5 h-3.5 text-emerald-400" /> ML Hotspot Stream: <span className="text-emerald-400 font-semibold">Active</span>
          </span>
        </div>
        <div className="h-3 w-px bg-slate-700" />
        <div className="flex items-center gap-1.5 text-slate-300">
          <Lock className="w-3.5 h-3.5 text-indigo-400" />
          <span>Audit Ledger: <span className="text-indigo-400 font-semibold">Verified</span></span>
        </div>
      </div>

      {/* Right: User actions & Role */}
      <div className="flex items-center gap-3 sm:gap-4">
        {role && <RoleBadge role={role} />}

        <div className="hidden sm:flex flex-col text-right">
          <span className="text-xs font-semibold text-slate-200">{user?.name || user?.email}</span>
          <span className="text-[11px] text-slate-400 truncate max-w-[160px]">{user?.department || 'Authorized User'}</span>
        </div>

        <div className="h-6 w-px bg-slate-800 hidden sm:block" />

        <button
          onClick={logout}
          title="Sign out"
          className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors border border-transparent hover:border-red-500/20"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  )
}
