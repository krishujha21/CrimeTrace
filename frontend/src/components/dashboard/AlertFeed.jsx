// Owner: Frontend Lead | Last modified: 2026-08-22
import React from 'react'
import { getRiskProperties } from '../../utils/riskColor'
import { formatINR } from '../../utils/formatters'
import { Link } from 'react-router-dom'
import { ShieldAlert, ArrowRight, Clock, AlertTriangle, CheckCircle2 } from 'lucide-react'

export function AlertFeed({ alerts = [] }) {
  const displayAlerts = alerts.slice(0, 10)

  return (
    <div className="bg-slate-850 border border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col h-[560px] shadow-xl">
      {/* Feed Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400">
            <ShieldAlert className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-white tracking-tight">
            Live Alert Feed
          </h3>
        </div>
        <Link
          to="/alerts"
          className="text-xs text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1 transition-colors"
        >
          View All <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      {/* Alerts Stream List */}
      <div className="flex-1 overflow-y-auto space-y-2.5 pr-1 mt-3">
        {displayAlerts.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-500 text-xs text-center p-4">
            <CheckCircle2 className="w-8 h-8 text-emerald-500/40 mb-2" />
            No active threat alerts in queue
          </div>
        ) : (
          displayAlerts.map((alert) => {
            const risk = getRiskProperties(alert.risk_score)
            return (
              <div
                key={alert.id}
                className={`p-3 rounded-xl bg-slate-900/80 border ${risk.borderColor} hover:bg-slate-900 transition-all space-y-2 group`}
              >
                {/* Top row: ID + Status + Risk Score */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-white group-hover:text-indigo-400 transition-colors">
                      {alert.id}
                    </span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold uppercase ${
                      alert.status === 'Resolved'
                        ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                        : 'bg-red-500/15 text-red-400 border border-red-500/30'
                    }`}>
                      {alert.status}
                    </span>
                  </div>

                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${risk.badgeClass}`}>
                    {(alert.risk_score * 100).toFixed(0)}% Risk
                  </span>
                </div>

                {/* Mid row: Location & Crime Type */}
                <div>
                  <p className="text-xs font-semibold text-slate-200">
                    {alert.district}, <span className="text-slate-400 font-normal">{alert.state}</span>
                  </p>
                  <p className="text-[11px] text-amber-300/90 truncate font-medium">
                    {alert.crime_type}
                  </p>
                </div>

                {/* Bottom row: Amount & Time Window */}
                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-800/80">
                  <span className="font-mono text-slate-300 font-semibold">
                    {formatINR(alert.amount_at_risk, true)} at risk
                  </span>
                  <span className="flex items-center gap-1 text-red-400 font-medium">
                    <Clock className="w-3 h-3" />
                    {alert.predicted_window}
                  </span>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
