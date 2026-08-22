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
import { DUMMY_STATE_BREAKDOWN } from '../../utils/dummyData'

export function HotspotBarChart({ data = DUMMY_STATE_BREAKDOWN }) {
  const chartData = data && data.length > 0 ? data : DUMMY_STATE_BREAKDOWN

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload
      return (
        <div className="bg-slate-900 border border-slate-700 p-3 rounded-xl shadow-xl text-xs space-y-1">
          <p className="font-bold text-white mb-1 border-b border-slate-700 pb-1">{item.state}</p>
          <p className="text-amber-400 flex justify-between gap-3">
            <span>Active Hotspots:</span>
            <span className="font-mono font-bold">{item.hotspots}</span>
          </p>
          <p className="text-red-400 flex justify-between gap-3">
            <span>Risk Index:</span>
            <span className="font-mono font-bold">{item.risk_index}/100</span>
          </p>
          <p className="text-indigo-400 flex justify-between gap-3">
            <span>Tracked Mule Accounts:</span>
            <span className="font-mono font-bold">{item.active_mules}</span>
          </p>
        </div>
      )
    }
    return null
  }

  const getBarColor = (index) => {
    const colors = ['#ef4444', '#f97316', '#f59e0b', '#6366f1', '#3b82f6', '#10b981', '#8b5cf6']
    return colors[index % colors.length]
  }

  return (
    <div className="bg-slate-850 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between">
      <div className="mb-4">
        <h3 className="text-sm font-bold text-white tracking-tight">
          Active Hotspots by Target State
        </h3>
        <p className="text-xs text-slate-400">
          Geographic concentration of predicted cashout syndicates
        </p>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 25 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis
              dataKey="state"
              stroke="#64748b"
              fontSize={10}
              angle={-25}
              textAnchor="end"
              interval={0}
              tickLine={false}
            />
            <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="hotspots" radius={[6, 6, 0, 0]}>
              {chartData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={getBarColor(index)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400 pt-3 border-t border-slate-800/80">
        <span>Highest Vulnerability: <strong className="text-red-400">Delhi & Jharkhand</strong></span>
        <span className="font-mono text-slate-500">I4C Hotspot Index</span>
      </div>
    </div>
  )
}
