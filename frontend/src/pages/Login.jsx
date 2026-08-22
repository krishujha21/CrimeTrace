// Owner: Frontend Lead | Last modified: 2026-08-22
import React, { useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { RoleBadge } from '../components/common/RoleBadge'
import { Shield, Lock, Mail, ArrowRight, ShieldCheck, Database, KeyRound } from 'lucide-react'

const DEMO_CREDENTIALS = [
  {
    role: 'admin',
    title: 'I4C Central Admin',
    desc: 'National Command Level (All Pages)',
    email: 'admin@i4c.gov.in',
    password: 'admin123',
    badge: 'I4C / MHA'
  },
  {
    role: 'lea',
    title: 'State LEA Officer',
    desc: 'Police & Cyber Commandos (Alerts & Intel)',
    email: 'officer@up.police.gov.in',
    password: 'lea123',
    badge: 'UP Police'
  },
  {
    role: 'bank',
    title: 'Bank Nodal Officer',
    desc: 'Financial Institutions (Alerts Only)',
    email: 'nodal@sbi.co.in',
    password: 'bank123',
    badge: 'SBI Nodal'
  }
]

export function Login() {
  const [email, setEmail] = useState('admin@i4c.gov.in')
  const [password, setPassword] = useState('admin123')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { login } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    await login(email, password)
    setIsSubmitting(false)
  }

  const selectDemoRole = (cred) => {
    setEmail(cred.email)
    setPassword(cred.password)
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background cyber grid & gradient glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        {/* Brand header */}
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 p-0.5 shadow-xl shadow-indigo-500/25 mb-4">
            <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center">
              <Shield className="w-8 h-8 text-indigo-400" />
            </div>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            CrimeTrace <span className="text-indigo-400">AI</span>
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-slate-400 max-w-sm">
            Predictive Cybercrime Cash Withdrawal Forecasting System
          </p>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-[11px] font-mono bg-indigo-950/80 text-indigo-300 px-2.5 py-0.5 rounded-full border border-indigo-800/80">
              SIH 2026 • PS ID: 26184
            </span>
            <span className="text-[11px] font-mono bg-slate-800 text-slate-300 px-2.5 py-0.5 rounded-full border border-slate-700">
              I4C / MHA
            </span>
          </div>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4 sm:px-0">
        <div className="bg-slate-900/90 backdrop-blur-xl py-8 px-6 sm:px-10 shadow-2xl rounded-2xl border border-slate-800">
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Official Email Address
              </label>
              <div className="relative rounded-xl shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@gov.in or nodal@bank.co.in"
                  className="block w-full pl-10 pr-4 py-2.5 bg-slate-950/80 border border-slate-800 rounded-xl text-slate-100 text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Security Passcode
              </label>
              <div className="relative rounded-xl shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="block w-full pl-10 pr-4 py-2.5 bg-slate-950/80 border border-slate-800 rounded-xl text-slate-100 text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl shadow-lg shadow-indigo-600/30 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all disabled:opacity-50"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  Authenticating...
                </span>
              ) : (
                <>
                  <span>Sign In to Terminal</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Access Switcher for SIH Evaluators */}
          <div className="mt-6 pt-6 border-t border-slate-800">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5 text-indigo-400" />
                SIH 2026 Demo Fast-Access
              </span>
              <span className="text-[10px] text-slate-500">Click to autofill</span>
            </div>

            <div className="space-y-2">
              {DEMO_CREDENTIALS.map((cred) => {
                const isSelected = email === cred.email
                return (
                  <button
                    key={cred.role}
                    type="button"
                    onClick={() => selectDemoRole(cred)}
                    className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-indigo-950/60 border-indigo-500/50 shadow-sm'
                        : 'bg-slate-950/50 border-slate-800/80 hover:bg-slate-800/60'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-200">{cred.title}</span>
                        <span className="text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.2 rounded font-mono">
                          {cred.badge}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400">{cred.email}</p>
                    </div>
                    <span className="text-[11px] font-mono text-indigo-400 font-semibold">
                      {cred.password}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Security Footer */}
        <div className="mt-4 text-center">
          <p className="text-[11px] text-slate-500 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
            Protected by Hyperledger Fabric Audit Ledger & 256-bit Token Cryptography
          </p>
        </div>
      </div>
    </div>
  )
}
