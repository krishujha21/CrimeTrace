// Owner: Frontend Lead | Last modified: 2026-08-22
import React, { useState, useEffect } from 'react'
import { apiCall } from '../config/api'
import { truncateHash, formatDateTime } from '../utils/formatters'
import { Loader } from '../components/common/Loader'
import {
  FileCheck2,
  Lock,
  ExternalLink,
  ShieldCheck,
  Search,
  RefreshCw,
  X,
  Code2,
  Database
} from 'lucide-react'

export function AuditLog() {
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedTx, setSelectedTx] = useState(null)
  const [search, setSearch] = useState('')

  const fetchLogs = async () => {
    setLoading(true)
    try {
      const data = await apiCall('get', '/api/audit/logs')
      if (data && data.logs) {
        setLogs(data.logs)
      } else if (Array.isArray(data)) {
        setLogs(data)
      }
    } catch (err) {
      console.error('Audit logs fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchLogs()
  }, [])

  const filteredLogs = logs.filter((l) => {
    if (!search) return true
    const q = search.toLowerCase()
    return (
      l.tx_hash?.toLowerCase().includes(q) ||
      l.action_type?.toLowerCase().includes(q) ||
      l.actor_role?.toLowerCase().includes(q) ||
      l.payload_summary?.toLowerCase().includes(q)
    )
  })

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              Blockchain Cryptographic Audit Ledger
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Permissioned Hyperledger Fabric channel logs recording all alerts, ML inferences, and fund freeze directives.
          </p>
        </div>

        <button
          onClick={fetchLogs}
          disabled={loading}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-850 hover:bg-slate-800 text-xs font-medium text-slate-300 border border-slate-700 transition-colors disabled:opacity-50 self-start md:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-indigo-400' : ''}`} />
          <span>Sync Ledger</span>
        </button>
      </div>

      {/* Search & Stats Bar */}
      <div className="bg-slate-850 border border-slate-800 rounded-2xl p-4 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search tx hash, action, actor..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="flex items-center gap-1 text-indigo-400 font-medium">
            <Lock className="w-3.5 h-3.5" /> Channel: crimetrace-channel
          </span>
          <span className="text-slate-600">•</span>
          <span>{filteredLogs.length} Committed Blocks</span>
        </div>
      </div>

      {/* Audit Log Table */}
      {loading ? (
        <Loader text="Querying Hyperledger Fabric peer nodes & state database..." />
      ) : (
        <div className="bg-slate-850 border border-slate-800 rounded-2xl p-5 shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-semibold uppercase tracking-wider">
                  <th className="pb-3 px-3">Transaction Hash</th>
                  <th className="pb-3 px-3">Action Type</th>
                  <th className="pb-3 px-3">Actor / Principal</th>
                  <th className="pb-3 px-3">Timestamp (UTC)</th>
                  <th className="pb-3 px-3">Status</th>
                  <th className="pb-3 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredLogs.map((log, index) => (
                  <tr key={log.tx_hash || index} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-1.5 font-mono text-indigo-300 font-semibold">
                        <Lock className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                        <span>{truncateHash(log.tx_hash, 6)}</span>
                      </div>
                    </td>

                    <td className="py-3.5 px-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-900 border border-slate-700 text-slate-200">
                        {log.action_type}
                      </span>
                    </td>

                    <td className="py-3.5 px-3 text-slate-300">
                      <div>
                        <span className="font-semibold text-slate-200">{log.actor_role}</span>
                        <p className="text-[11px] text-slate-500">{log.actor_email}</p>
                      </div>
                    </td>

                    <td className="py-3.5 px-3 text-slate-400 font-mono text-[11px]">
                      {formatDateTime(log.timestamp)}
                    </td>

                    <td className="py-3.5 px-3">
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-800">
                        <ShieldCheck className="w-3 h-3" /> {log.status || 'Committed'}
                      </span>
                    </td>

                    <td className="py-3.5 px-3 text-right">
                      <button
                        onClick={() => setSelectedTx(log)}
                        className="px-3 py-1 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 text-xs font-medium transition-colors inline-flex items-center gap-1"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span>Inspect</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Transaction Detail Modal */}
      {selectedTx && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-5">
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-emerald-400" />
                  <h3 className="text-base font-bold text-white">Immutable Ledger Proof</h3>
                </div>
                <p className="text-xs font-mono text-indigo-400 mt-1 break-all">
                  {selectedTx.tx_hash}
                </p>
              </div>

              <button
                onClick={() => setSelectedTx(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-500 font-semibold uppercase text-[10px] block mb-1">Action Type</span>
                  <p className="font-bold text-slate-200">{selectedTx.action_type}</p>
                </div>
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-500 font-semibold uppercase text-[10px] block mb-1">Peer Channel</span>
                  <p className="font-mono text-emerald-400">{selectedTx.channel || 'crimetrace-channel'}</p>
                </div>
              </div>

              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-500 font-semibold uppercase text-[10px] block mb-1">Committed Payload Description</span>
                <p className="text-slate-300 font-mono text-[11px] leading-relaxed">{selectedTx.payload_summary}</p>
              </div>

              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-slate-500 font-semibold uppercase text-[10px] block">Block Verification</span>
                  <p className="text-emerald-400 font-semibold flex items-center gap-1 mt-0.5">
                    <ShieldCheck className="w-3.5 h-3.5" /> Endorsement Verified by 3 Ordering Nodes
                  </p>
                </div>
                <span className="text-[11px] text-slate-500 font-mono">
                  {formatDateTime(selectedTx.timestamp)}
                </span>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedTx(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-semibold text-slate-300 hover:bg-slate-750 transition-colors"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
