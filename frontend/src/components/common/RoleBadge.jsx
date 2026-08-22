// Owner: Frontend Lead | Last modified: 2026-08-22
import React from 'react'
import { ROLE_DETAILS } from '../../config/roles'
import { Shield, ShieldAlert, Building2 } from 'lucide-react'

export function RoleBadge({ role, showIcon = true, size = 'md' }) {
  const details = ROLE_DETAILS[role] || {
    label: role?.toUpperCase() || 'UNKNOWN',
    colorClass: 'bg-slate-700 text-slate-300 border-slate-600'
  }

  const getIcon = () => {
    if (role === 'admin') return <Shield className="w-3.5 h-3.5 text-indigo-400" />
    if (role === 'lea') return <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
    if (role === 'bank') return <Building2 className="w-3.5 h-3.5 text-emerald-400" />
    return null
  }

  const sizeClasses = size === 'sm' 
    ? 'text-xs px-2 py-0.5' 
    : 'text-xs font-semibold px-2.5 py-1'

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border ${details.colorClass} ${sizeClasses} shadow-sm backdrop-blur-sm`}>
      {showIcon && getIcon()}
      <span>{details.label}</span>
    </span>
  )
}
