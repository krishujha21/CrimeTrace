// Owner: Frontend Lead | Last modified: 2026-08-22
import React, { useState } from 'react'
import { apiCall } from '../config/api'
import { truncateHash, formatDateTime, formatINR } from '../utils/formatters'
import { Loader } from '../components/common/Loader'
import toast from 'react-hot-toast'
import {
  FileText,
  MapPin,
  Calendar,
  ShieldCheck,
  Download,
  Printer,
  Sparkles,
  Lock,
  Layers,
  AlertOctagon,
  CheckCircle2
} from 'lucide-react'

const STATES = ['Uttar Pradesh', 'Delhi', 'Maharashtra', 'Jharkhand', 'Bihar', 'Rajasthan', 'Karnataka', 'West Bengal', 'Telangana']

export function IntelReport() {
  const [selectedState, setSelectedState] = useState('Uttar Pradesh')
  const [dateFrom, setDateFrom] = useState('2026-08-15')
  const [dateTo, setDateTo] = useState('2026-08-22')
  const [loading, setLoading] = useState(false)
  const [report, setReport] = useState(null)

  const handleGenerate = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const data = await apiCall('post', '/api/reports/generate', {
        state: selectedState,
        date_from: dateFrom,
        date_to: dateTo
      })
      setReport(data)
      toast.success('Intelligence report generated & anchored to Hyperledger ledger!')
    } catch (err) {
      toast.error('Failed to generate intel report')
    } finally {
      setLoading(false)
    }
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400">
              <FileText className="w-5 h-5" />
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              Tactical Cybercrime Intelligence Generator
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Generate state-level field deployment advisories and mule ring topology dossiers.
          </p>
        </div>
      </div>

      {/* Report Parameters Form */}
      <div className="bg-slate-850 border border-slate-800 rounded-2xl p-5 shadow-lg">
        <form onSubmit={handleGenerate} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Target State / Jurisdiction
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              >
                {STATES.map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Window Start Date
            </label>
            <div className="relative">
              <Calendar className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-100 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Window End Date
            </label>
            <div className="relative">
              <Calendar className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
              <input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-100 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Synthesizing...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-indigo-200" />
                  <span>Generate Report</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Generated Report Output */}
      {loading && <Loader text="Executing predictive aggregation & smart contract validation..." />}

      {report && !loading && (
        <div className="bg-slate-850 border border-indigo-500/30 rounded-2xl p-6 shadow-2xl space-y-6 animate-in fade-in duration-300">
          {/* Report Top Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold bg-indigo-950 text-indigo-300 px-2 py-0.5 rounded border border-indigo-800">
                  {report.report_id}
                </span>
                <span className="text-xs text-slate-400">
                  Jurisdiction: <strong className="text-white">{report.state}</strong>
                </span>
              </div>
              <h2 className="text-lg font-bold text-white mt-1">
                Predictive Threat & Withdrawal Intercept Dossier
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-xs font-medium text-slate-300 border border-slate-700 transition-colors flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print / PDF</span>
              </button>
            </div>
          </div>

          {/* Key Executive Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
              <span className="text-[11px] font-semibold text-slate-400 uppercase">Forecasted Cashouts</span>
              <p className="text-2xl font-extrabold text-white mt-1 font-mono">{report.total_predicted_withdrawals}</p>
              <span className="text-[11px] text-red-400 mt-0.5 block">Estimated high-risk attempts</span>
            </div>

            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
              <span className="text-[11px] font-semibold text-slate-400 uppercase">Estimated Funds at Risk</span>
              <p className="text-2xl font-extrabold text-amber-400 mt-1 font-mono">₹ {report.estimated_funds_at_risk_crores} Cr</p>
              <span className="text-[11px] text-slate-400 mt-0.5 block">Layer-2 UPI & AePS transit</span>
            </div>

            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
              <span className="text-[11px] font-semibold text-slate-400 uppercase">Top Hotspot Clusters</span>
              <p className="text-sm font-bold text-slate-200 mt-2 truncate">
                {report.top_hotspots?.join(', ')}
              </p>
              <span className="text-[11px] text-indigo-400 mt-0.5 block">Priority LEA sectors</span>
            </div>
          </div>

          {/* Deployment Recommendations */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <AlertOctagon className="w-4 h-4 text-indigo-400" />
              Recommended Field Deployment Zones (Cyber Commandos / Police)
            </h3>
            <div className="space-y-2">
              {report.recommended_deployment_zones?.map((zone, idx) => (
                <div
                  key={idx}
                  className="bg-slate-900/90 p-3 rounded-xl border border-slate-800 flex items-start gap-2.5 text-xs text-slate-200"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{zone}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Mule Modus Signatures */}
          {report.mule_ring_signatures && (
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-amber-400" />
                Identified Mule Account Behavioral Signatures
              </h3>
              <div className="space-y-2">
                {report.mule_ring_signatures.map((sig, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-900/90 p-3 rounded-xl border border-slate-800 text-xs text-slate-300 leading-relaxed font-mono"
                  >
                    • {sig}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Blockchain Audit Seal */}
          <div className="pt-4 border-t border-slate-800/80 bg-slate-900/50 p-3.5 rounded-xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-emerald-400 shrink-0" />
              <div>
                <span className="text-slate-300 font-semibold block">Hyperledger Fabric Verification Seal</span>
                <span className="font-mono text-[11px] text-slate-400 break-all">{report.blockchain_tx}</span>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded-full border border-emerald-800 shrink-0">
              <ShieldCheck className="w-3.5 h-3.5" /> Immutable On-Chain
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
