// Owner: Frontend Lead | Last modified: 2026-08-22
import React from 'react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts'
import { DUMMY_TREND_DATA } from '../../utils/dummyData'

export function ComplaintTrendChart({ data = DUMMY_TREND_DATA }) {
  const chartData = data && data.length > 0 ? data : DUMMY_TREND_DATA

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 border border-slate-700 p-3 rounded-xl shadow-xl text-xs space-y-1">
          <p className="font-bold text-white mb-1 border-b border-slate-700 pb-1">{label}</p>
          <p className="text-indigo-400 flex items-center justify-between gap-3">
            <span>Daily Complaints:</span>
            <span className="font-mono font-bold">{payload[0]?.value?.toLocaleString()}</span>
          </p>
          <p className="text-red-400 flex items-center justify-between gap-3">
            <span>Predicted Withdrawals:</span>
            <span className="font-mono font-bold">{payload[1]?.value?.toLocaleString()}</span>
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
          7-Day Complaint Influx vs Predicted Withdrawal Surge
        </h3>
        <p className="text-xs text-slate-400">
          Comparing NCRP complaints with predictive model forecast
        </p>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="complaintGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="withdrawalGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis dataKey="day" stroke="#64748b" fontSize={11} tickLine={false} />
            <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="complaints"
              name="Complaints"
              stroke="#6366f1"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#complaintGrad)"
            />
            <Area
              type="monotone"
              dataKey="predicted_withdrawals"
              name="Predicted Withdrawals"
              stroke="#ef4444"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#withdrawalGrad)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center justify-center gap-6 mt-3 text-xs text-slate-400 pt-3 border-t border-slate-800/80">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-indigo-500 inline-block" />
          <span>Complaints Filed</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
          <span>Predicted Cashout Attempts</span>
        </div>
      </div>
    </div>
  )
}
