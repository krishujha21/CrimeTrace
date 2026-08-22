// Owner: Frontend Lead | Last modified: 2026-08-22
import React from 'react'
import {
  Users2,
  Award,
  Shield,
  Layers,
  Sparkles,
  ExternalLink,
  Code2,
  Cpu,
  Lock,
  GitBranch
} from 'lucide-react'

export function TeamView() {
  const governmentAlignments = [
    { initiative: 'CFCFRMS (I4C)', role: 'Adds predictive layer for faster fund freeze before withdrawal' },
    { initiative: 'Samanvaya Platform', role: 'Blockchain-verified intel sharing across state LEAs' },
    { initiative: 'Suspect Registry (I4C)', role: 'ML risk scores directly feed into Suspect Registry' },
    { initiative: 'CFMC', role: 'Automated alert system plugs into bank-police coordination' },
    { initiative: 'S4C Dashboard (Feb 2026)', role: 'Our heatmap is the predictive layer S4C needs' },
    { initiative: 'Cyber Commandos Program', role: 'LEA interface gives Commandos physical field deployment zones' },
    { initiative: 'Digital India & NCSF', role: 'Strengthens digital financial trust with prevention-first architecture' }
  ]

  const techStack = [
    { category: 'Frontend', items: ['React 18 + Vite', 'Tailwind CSS', 'Leaflet.js + leaflet.heat', 'Zustand', 'Recharts', 'Lucide React'] },
    { category: 'Backend API', items: ['Python 3.11', 'FastAPI', 'PostgreSQL + TimescaleDB', 'SQLAlchemy 2.0', 'Celery + Redis'] },
    { category: 'Machine Learning', items: ['DBSCAN (Geospatial Clustering)', 'XGBoost Classifier', 'GeoPandas', 'Scikit-Learn'] },
    { category: 'Blockchain & Trust', items: ['Hyperledger Fabric', 'MockBlockchain (Dev)', 'SHA-256 Audit Trail', 'Smart Contracts'] }
  ]

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-indigo-950 via-slate-850 to-slate-900 border border-indigo-500/20 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono uppercase bg-indigo-900 text-indigo-300 px-2 py-0.5 rounded border border-indigo-700 font-bold">
              Smart India Hackathon 2026
            </span>
            <span className="text-xs font-mono uppercase bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700">
              PS ID: 26184
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            CrimeTrace AI — Project Master Dossier
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-3xl leading-relaxed">
            Development of a Predictive Analytics Framework for Cybercrime Complaints to Forecast Likely Cash Withdrawal Locations in Advance.
          </p>
        </div>

        <div className="shrink-0 bg-slate-900/90 p-4 rounded-xl border border-slate-800 text-center">
          <Award className="w-6 h-6 text-amber-400 mx-auto mb-1" />
          <span className="text-xs font-bold text-slate-200 block">MHA / I4C Theme</span>
          <span className="text-[11px] text-indigo-400 font-mono">Blockchain & Cybersecurity</span>
        </div>
      </div>

      {/* Team Roster Card */}
      <div className="bg-slate-850 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
          <Users2 className="w-5 h-5 text-indigo-400" />
          <h2 className="text-base font-bold text-white tracking-tight">
            Core Development Team
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-slate-900 p-4 rounded-xl border border-indigo-500/30 flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-bold text-sm border border-indigo-500/30 shrink-0">
              DJ
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-white">Deshik Jha</span>
                <span className="text-[10px] bg-indigo-950 text-indigo-300 px-1.5 py-0.2 rounded font-bold border border-indigo-800">
                  Team Leader
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5 font-mono">RA2511056010371</p>
              <p className="text-[11px] text-slate-400">CSE (Data Science), Year II</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tech Stack Breakdown */}
      <div className="bg-slate-850 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
          <Code2 className="w-5 h-5 text-indigo-400" />
          <h2 className="text-base font-bold text-white tracking-tight">
            Technical Architecture Stack
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {techStack.map((stack, idx) => (
            <div key={idx} className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2">
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider block">
                {stack.category}
              </span>
              <ul className="space-y-1 text-xs text-slate-300">
                {stack.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-center gap-1.5 font-mono text-[11px]">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Government Agenda Alignment Table */}
      <div className="bg-slate-850 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
          <Shield className="w-5 h-5 text-emerald-400" />
          <h2 className="text-base font-bold text-white tracking-tight">
            National Strategic Agenda Alignment (MHA & I4C)
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider font-semibold">
                <th className="pb-3 px-3 w-1/3">Government Initiative</th>
                <th className="pb-3 px-3">CrimeTrace AI Integration & Impact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {governmentAlignments.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-3 font-bold text-indigo-300 font-mono">
                    {item.initiative}
                  </td>
                  <td className="py-3 px-3 text-slate-300">
                    {item.role}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
