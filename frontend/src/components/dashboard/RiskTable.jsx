// Owner: Frontend Lead | Last modified: 2026-08-22
import React from 'react'
import { getRiskProperties } from '../../utils/riskColor'
import { MapPin, ArrowUpRight, ShieldCheck, Activity } from 'lucide-react'

export function RiskTable({ hotspots = [] }) {
  const topHotspots = [...hotspots]
    .sort((a, b) => (b.risk_score || 0) - (a.risk_score || 0))
    .slice(0, 10)

  return (
    <div className="bg-slate-850 border border-slate-800 rounded-2xl p-5 shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white tracking-tight">
              Top 10 High-Risk Withdrawal Hotspot Forecast
            </h3>
            <p className="text-xs text-slate-400">
              Ranked by XGBoost withdrawal probability and density clustering
            </p>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 font-semibold uppercase tracking-wider">
              <th className="pb-3 px-3">Rank</th>
              <th className="pb-3 px-3">District & State</th>
              <th className="pb-3 px-3">Risk Probability</th>
              <th className="pb-3 px-3">Predicted Modus Operandi</th>
              <th className="pb-3 px-3">Forecasted Cashout Window</th>
              <th className="pb-3 px-3 text-right">Defense Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {topHotspots.map((spot, index) => {
              const risk = getRiskProperties(spot.risk_score)
              return (
                <tr key={spot.id || index} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-3 font-mono font-bold text-slate-400">
                    #{index + 1}
                  </td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                      <div>
                        <span className="font-bold text-slate-200">{spot.district}</span>
                        <span className="text-slate-400 ml-1.5 text-[11px]">({spot.state})</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-slate-800 rounded-full h-1.5 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            spot.risk_score >= 0.8 ? 'bg-red-500' : spot.risk_score >= 0.6 ? 'bg-orange-500' : 'bg-emerald-500'
                          }`}
                          style={{ width: `${(spot.risk_score * 100)}%` }}
                        />
                      </div>
                      <span className={`font-mono font-bold ${risk.textColor}`}>
                        {(spot.risk_score * 100).toFixed(0)}%
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-amber-300/90 font-medium">
                    {spot.crime_type || 'Digital Arrest Syndicate'}
                  </td>
                  <td className="py-3 px-3 font-medium text-red-400 font-mono">
                    {spot.predicted_window || 'Next 2-4 hrs'}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                      <ShieldCheck className="w-3 h-3" /> Nodal Alert Sent
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
