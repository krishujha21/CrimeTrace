// Owner: Frontend Lead | Last modified: 2026-08-22
import React from 'react'
import { NavLink } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
import { ROUTE_ACCESS } from '../../config/roles'
import {
  LayoutDashboard,
  Bell,
  FileText,
  FileCheck2,
  Users2,
  ExternalLink,
  ShieldAlert
} from 'lucide-react'

export function Sidebar() {
  const { role } = useAuthStore()

  const navItems = [
    {
      to: '/dashboard',
      label: 'Live Dashboard',
      icon: LayoutDashboard,
      roles: ROUTE_ACCESS['/dashboard']
    },
    {
      to: '/alerts',
      label: 'Hotspot Alerts',
      icon: ShieldAlert,
      roles: ROUTE_ACCESS['/alerts']
    },
    {
      to: '/intel',
      label: 'Intel Report',
      icon: FileText,
      roles: ROUTE_ACCESS['/intel']
    },
    {
      to: '/audit',
      label: 'Blockchain Audit',
      icon: FileCheck2,
      roles: ROUTE_ACCESS['/audit']
    },
    {
      to: '/team',
      label: 'SIH Project Info',
      icon: Users2,
      roles: ROUTE_ACCESS['/team']
    }
  ]

  const accessibleItems = navItems.filter((item) => item.roles.includes(role))

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between p-4 shrink-0 min-h-[calc(100vh-4rem)]">
      {/* Navigation list */}
      <div className="space-y-6">
        <div className="px-3">
          <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
            Operations Console
          </p>
        </div>

        <nav className="space-y-1.5">
          {accessibleItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-indigo-600/15 text-indigo-400 border border-indigo-500/30 shadow-sm shadow-indigo-950/40'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            )
          })}
        </nav>
      </div>

      {/* Footer Info Box */}
      <div className="space-y-3 pt-4 border-t border-slate-800/80">
        <div className="bg-slate-800/40 rounded-xl p-3 border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="font-semibold text-slate-300">I4C / CFCFRMS</span>
            <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-1.5 py-0.2 rounded">v1.0.0</span>
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Predictive framework active for 795 integrated financial institutions.
          </p>
        </div>

        <div className="px-3 flex items-center justify-between text-[11px] text-slate-500">
          <span>Smart India Hackathon 2026</span>
          <span className="text-indigo-400 font-mono">PS 26184</span>
        </div>
      </div>
    </aside>
  )
}
