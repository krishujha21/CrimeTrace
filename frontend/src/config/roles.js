// Owner: Frontend Lead | Last modified: 2026-08-22

export const ROLES = {
  ADMIN: 'admin',   // I4C Admin — all pages
  LEA: 'lea',       // State LEA Officer — Alerts, IntelReport
  BANK: 'bank'      // Bank Officer — Alerts only
}

export const ROUTE_ACCESS = {
  '/dashboard': ['admin'],
  '/alerts': ['admin', 'lea', 'bank'],
  '/intel': ['admin', 'lea'],
  '/audit': ['admin'],
  '/team': ['admin']
}

export const ROLE_DETAILS = {
  admin: {
    label: 'I4C Central Admin',
    desc: 'National Command & Control (All Access)',
    colorClass: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40'
  },
  lea: {
    label: 'State LEA Officer',
    desc: 'Law Enforcement Agency (Alerts & Intel)',
    colorClass: 'bg-amber-500/20 text-amber-300 border-amber-500/40'
  },
  bank: {
    label: 'Bank Nodal Officer',
    desc: 'Financial Institution (Live Alerts Only)',
    colorClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
  }
}
