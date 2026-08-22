// Owner: Frontend Lead | Last modified: 2026-08-22
import React from 'react'
import { formatINR } from '../../utils/formatters'
import { FileWarning, MapPin, Flame, ShieldCheck, TrendingUp, AlertTriangle } from 'lucide-react'

export function StatCards({ stats }) {
  const data = stats || {
    total_complaints_today: 8247,
    active_hotspots: 34,
    alerts_fired_today: 12,
    funds_frozen_crores: 47.3
  }

  const cards = [
    {
      title: 'Total Complaints Today',
      value: (data.total_complaints_today || 8247).toLocaleString(),
      subtext: '+14% vs yesterday avg',
      icon: FileWarning,
      color: 'text-indigo-400',
      bgGlow: 'bg-indigo-500/10 border-indigo-500/20'
    },
    {
      title: 'Active Hotspots',
      value: data.active_hotspots || 34,
      subtext: 'Across 7 high-risk states',
      icon: MapPin,
      color: 'text-amber-400',
      bgGlow: 'bg-amber-500/10 border-amber-500/20'
    },
    {
      title: 'Hotspot Alerts Fired',
      value: data.alerts_fired_today || 12,
      subtext: 'High-risk LEA & Bank triggers',
      icon: Flame,
      color: 'text-red-400',
      bgGlow: 'bg-red-500/10 border-red-500/20'
    },
    {
      title: 'Funds Frozen / Protected',
      value: `₹ ${(data.funds_frozen_crores || 47.3).toFixed(1)} Cr`,
      subtext: '70–75% blocked within 6h',
      icon: ShieldCheck,
      color: 'text-emerald-400',
      bgGlow: 'bg-emerald-500/10 border-emerald-500/20'
    }
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card, idx) => {
        const Icon = card.icon
        return (
          <div
            key={idx}
            className={`p-5 rounded-2xl bg-slate-850 border ${card.bgGlow} transition-all hover:border-opacity-50 hover:shadow-lg hover:shadow-slate-950/50 flex flex-col justify-between`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400 tracking-wide uppercase">
                {card.title}
              </span>
              <div className={`p-2 rounded-xl bg-slate-900 border border-slate-700/50 ${card.color}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>

            <div className="mt-4">
              <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {card.value}
              </div>
              <div className="flex items-center gap-1.5 mt-1 text-xs text-slate-400">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                <span>{card.subtext}</span>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
