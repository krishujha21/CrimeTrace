// Owner: Frontend Lead | Last modified: 2026-08-22
import React, { useState } from 'react'
import { useAlerts } from '../hooks/useAlerts'
import { useAuthStore } from '../store/authStore'
import { getRiskProperties, getSeverityBadge } from '../utils/riskColor'
import { formatINR, formatDateTime, truncateHash } from '../utils/formatters'
import { Loader } from '../components/common/Loader'
import {
  ShieldAlert,
  Search,
  Filter,
  CheckCircle,
  Clock,
  Building2,
  Users,
  MapPin,
  ExternalLink,
  Lock,
  Flame,
  X,
  AlertTriangle
} from 'lucide-react'

const STATES = ['All', 'Delhi', 'Uttar Pradesh', 'Bihar', 'Jharkhand', 'Maharashtra', 'Karnataka', 'Rajasthan', 'West Bengal', 'Telangana']
const SEVERITIES = ['All', 'High', 'Medium', 'Low']
const STATUSES = ['All', 'Active', 'Resolved']

export function Alerts() {
  const { role } = useAuthStore()
  const {
    alerts,
    loading,
    resolveAlert,
    filters,
    setFilters,
    stats,
    selectedAlert,
    setSelectedAlert
  } = useAlerts()

  const [resolvingId, setResolvingId] = useState(null)
  const canResolve = role === 'admin' || role === 'lea'

  const handleResolve = async (e, alertId) => {
    e.stopPropagation()
    setResolvingId(alertId)
    await resolveAlert(alertId)
    setResolvingId(null)
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-red-500/10 text-red-400">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              Predictive Cashout Hotspot Alerts
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Real-time triggers generated for proactive LEA field intercept and bank nodal freeze.
          </p>
        </div>

        {/* Quick Stats Pill */}
        <div className="flex items-center gap-3">
          <div className="bg-slate-850 px-3 py-1.5 rounded-xl border border-slate-800 text-xs">
            <span className="text-slate-400">Showing: </span>
            <span className="font-bold text-white font-mono">{alerts.length}</span>
            <span className="text-slate-500"> alerts</span>
          </div>
          {stats && (
            <div className="bg-emerald-950/40 border border-emerald-800/40 px-3 py-1.5 rounded-xl text-xs text-emerald-300">
              <span className="font-bold font-mono">₹ {(stats.funds_frozen_lakh / 100).toFixed(1)} Cr</span> Frozen
            </div>
          )}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-slate-850 border border-slate-800 rounded-2xl p-4 shadow-lg space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search alert ID, district, modus..."
              value={filters.search}
              onChange={(e) => setFilters({ search: e.target.value })}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          {/* State Filter */}
          <div className="flex items-center gap-2">
            <label className="text-xs text-slate-400 font-medium shrink-0">State:</label>
            <select
              value={filters.state}
              onChange={(e) => setFilters({ state: e.target.value })}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            >
              {STATES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Severity Filter */}
          <div className="flex items-center gap-2">
            <label className="text-xs text-slate-400 font-medium shrink-0">Severity:</label>
            <select
              value={filters.severity}
              onChange={(e) => setFilters({ severity: e.target.value })}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            >
              {SEVERITIES.map((sev) => (
                <option key={sev} value={sev}>{sev}</option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <label className="text-xs text-slate-400 font-medium shrink-0">Status:</label>
            <select
              value={filters.status}
              onChange={(e) => setFilters({ status: e.target.value })}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            >
              {STATUSES.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Alerts Grid */}
      {loading ? (
        <Loader text="Fetching threat alerts from live neural queue..." />
      ) : alerts.length === 0 ? (
        <div className="bg-slate-850 border border-slate-800 rounded-2xl p-12 text-center">
          <CheckCircle className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-base font-bold text-white">No alerts match current filter criteria</h3>
          <p className="text-xs text-slate-400 mt-1">Adjust filters or search keywords to view other records</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {alerts.map((alert) => {
            const risk = getRiskProperties(alert.risk_score)
            const isResolved = alert.status === 'Resolved'

            return (
              <div
                key={alert.id}
                onClick={() => setSelectedAlert(alert)}
                className={`bg-slate-850 border ${risk.borderColor} hover:border-opacity-100 rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between space-y-4 group`}
              >
                {/* Top Row: Alert ID, Severity, Status */}
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-extrabold text-sm text-white group-hover:text-indigo-400 transition-colors">
                        {alert.id}
                      </span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${getSeverityBadge(alert.severity)}`}>
                        {alert.severity}
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-500 font-mono mt-0.5 block">
                      {formatDateTime(alert.timestamp)}
                    </span>
                  </div>

                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${risk.badgeClass}`}>
                    {(alert.risk_score * 100).toFixed(0)}% Risk
                  </span>
                </div>

                {/* Location & Modus */}
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-slate-200">
                    <MapPin className="w-4 h-4 text-indigo-400 shrink-0" />
                    <span className="font-bold text-sm">{alert.district}</span>
                    <span className="text-slate-400 text-xs">({alert.state})</span>
                  </div>

                  <div className="bg-slate-900/80 rounded-xl p-2.5 border border-slate-800 text-xs space-y-1">
                    <div className="text-amber-300 font-medium truncate">
                      {alert.crime_type}
                    </div>
                    <div className="flex items-center justify-between text-slate-400 text-[11px]">
                      <span>Funds at Risk:</span>
                      <span className="font-mono font-bold text-white">{formatINR(alert.amount_at_risk)}</span>
                    </div>
                  </div>
                </div>

                {/* Tactical Parameters */}
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div className="bg-slate-900/50 p-2 rounded-lg border border-slate-800 flex items-center gap-1.5 text-slate-300">
                    <Clock className="w-3.5 h-3.5 text-red-400 shrink-0" />
                    <span className="truncate font-medium">{alert.predicted_window}</span>
                  </div>
                  <div className="bg-slate-900/50 p-2 rounded-lg border border-slate-800 flex items-center gap-1.5 text-slate-300">
                    <Users className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span className="truncate font-medium">{alert.mule_accounts} Mules Mapped</span>
                  </div>
                </div>

                {/* Footer: Target Banks + Action */}
                <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 text-[11px] text-slate-400 truncate max-w-[170px]">
                    <Building2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                    <span className="truncate">{alert.target_banks?.join(', ') || 'Nodal Banks'}</span>
                  </div>

                  {canResolve && !isResolved && (
                    <button
                      onClick={(e) => handleResolve(e, alert.id)}
                      disabled={resolvingId === alert.id}
                      className="px-3 py-1 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/30 text-xs font-semibold transition-all disabled:opacity-50 flex items-center gap-1 shrink-0"
                    >
                      {resolvingId === alert.id ? (
                        <span className="w-3 h-3 border-2 border-emerald-400/30 border-t-emerald-400 rounded-full animate-spin" />
                      ) : (
                        <CheckCircle className="w-3 h-3" />
                      )}
                      <span>Resolve</span>
                    </button>
                  )}

                  {isResolved && (
                    <span className="text-[11px] font-bold text-emerald-400 flex items-center gap-1">
                      <CheckCircle className="w-3.5 h-3.5" /> Resolved
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Alert Detail Modal */}
      {selectedAlert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in duration-200">
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-white font-mono">{selectedAlert.id}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-bold uppercase ${getSeverityBadge(selectedAlert.severity)}`}>
                    {selectedAlert.severity}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Reported on {formatDateTime(selectedAlert.timestamp)}
                </p>
              </div>

              <button
                onClick={() => setSelectedAlert(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Tactical Grid */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
                <span className="text-slate-500 font-semibold uppercase text-[10px]">Hotspot Location</span>
                <p className="font-bold text-slate-200">{selectedAlert.district}, {selectedAlert.state}</p>
                <p className="text-[11px] font-mono text-indigo-400">Lat: {selectedAlert.lat}, Lng: {selectedAlert.lng}</p>
              </div>

              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
                <span className="text-slate-500 font-semibold uppercase text-[10px]">Predicted Risk</span>
                <p className="font-extrabold text-red-400 text-base font-mono">
                  {(selectedAlert.risk_score * 100).toFixed(1)}%
                </p>
                <p className="text-[11px] text-slate-400">Window: {selectedAlert.predicted_window}</p>
              </div>
            </div>

            {/* Modus & Banks */}
            <div className="space-y-3 text-xs">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-500 font-semibold uppercase text-[10px] block mb-1">Crime Modus Operandi</span>
                <p className="text-amber-300 font-semibold">{selectedAlert.crime_type}</p>
                <p className="text-slate-400 mt-1">Amount at Risk: <strong className="text-white font-mono">{formatINR(selectedAlert.amount_at_risk)}</strong></p>
              </div>

              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-500 font-semibold uppercase text-[10px] block mb-1">Recommended LEA & Bank Action</span>
                <p className="text-slate-300 leading-relaxed">{selectedAlert.recommendation}</p>
              </div>

              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
                <span className="text-slate-500 font-semibold uppercase text-[10px] flex items-center gap-1">
                  <Lock className="w-3 h-3 text-indigo-400" /> Blockchain Audit Hash
                </span>
                <p className="font-mono text-[11px] text-indigo-300 break-all">
                  {selectedAlert.blockchain_tx}
                </p>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                onClick={() => setSelectedAlert(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-semibold text-slate-300 hover:bg-slate-750 transition-colors"
              >
                Close
              </button>

              {canResolve && selectedAlert.status !== 'Resolved' && (
                <button
                  onClick={(e) => {
                    handleResolve(e, selectedAlert.id)
                    setSelectedAlert(null)
                  }}
                  className="px-4 py-2 rounded-xl bg-emerald-600 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors flex items-center gap-1.5 shadow-lg shadow-emerald-600/30"
                >
                  <CheckCircle className="w-4 h-4" />
                  Mark Alert Resolved
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
