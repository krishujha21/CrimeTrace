// Owner: Frontend Lead | Last modified: 2026-08-22
import React from 'react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell
} from 'recharts'

export function RecoveryRateChart() {
  const comparisonData = [
    { model: 'Conventional System (Reactive)', recovery_rate: 4.2, label: '4.2% Actual' },
    { model: 'Reporting < 6 Hours Window', recovery_rate: 72.5, label: '72.5% Potential' },
    { model: 'CrimeTrace AI (Predictive Freeze)', recovery_rate: 25.0, label: '25% SIH Target' }
  ]

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload
      return (
        <div className="bg-slate-900 border border-slate-700 p-3 rounded-xl shadow-xl text-xs space-y-1">
          <p className="font-bold text-white mb-1 border-b border-slate-700 pb-1">{item.model}</p>
          <p className="text-emerald-400 flex justify-between gap-3">
            <span>Recovery Rate:</span>
            <span className="font-mono font-bold">{item.recovery_rate}%</span>
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="bg-slate-850 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between">
      <div className="mb-4">
        <h3 className="text-sm font-bold text-white tracking-tight">
          Recovery Impact: Reactive vs CrimeTrace Predictive Layer
        </h3>
        <p className="text-xs text-slate-400">
          Targeting ₹2,500+ Crore annual recovery via 6-hour proactive freeze
        </p>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={comparisonData} layout="vertical" margin={{ top: 10, right: 30, left: 30, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
            <XAxis type="number" stroke="#64748b" fontSize={11} domain={[0, 80]} tickLine={false} unit="%" />
            <YAxis
              type="category"
              dataKey="model"
              stroke="#cbd5e1"
              fontSize={11}
              tickLine={false}
              width={160}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="recovery_rate" radius={[0, 6, 6, 0]}>
              <Cell fill="#ef4444" />
              <Cell fill="#3b82f6" />
              <Cell fill="#10b981" />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400 pt-3 border-t border-slate-800/80">
        <span>Bengaluru Baseline: <strong className="text-red-400">4% Recovery</strong></span>
        <span>CrimeTrace Target: <strong className="text-emerald-400">25% (₹2,500 Cr Saved)</strong></span>
      </div>
    </div>
  )
}
