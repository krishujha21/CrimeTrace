// Owner: Frontend Lead | Last modified: 2026-08-22
import React from 'react'
import { StatCards } from '../components/dashboard/StatCards'
import { HeatmapPanel } from '../components/dashboard/HeatmapPanel'
import { AlertFeed } from '../components/dashboard/AlertFeed'
import { RiskTable } from '../components/dashboard/RiskTable'
import { ComplaintTrendChart } from '../components/charts/ComplaintTrendChart'
import { HotspotBarChart } from '../components/charts/HotspotBarChart'
import { RecoveryRateChart } from '../components/charts/RecoveryRateChart'
import { useHeatmap } from '../hooks/useHeatmap'
import { useAlerts } from '../hooks/useAlerts'
import { Loader } from '../components/common/Loader'
import { Activity, ShieldAlert, Sparkles, TrendingUp } from 'lucide-react'

export function Dashboard() {
  const { hotspots, history, loading: heatmapLoading, lastUpdated, refreshHeatmap } = useHeatmap()
  const { allAlerts, loading: alertsLoading } = useAlerts()

  if (heatmapLoading && hotspots.length === 0) {
    return <Loader text="Synthesizing DBSCAN geospatial clusters & XGBoost forecasts..." />
  }

  return (
    <div className="space-y-6 pb-8">
      {/* Top Banner with AI Situational Overview */}
      <div className="bg-gradient-to-r from-indigo-950/60 via-slate-850 to-slate-900 border border-indigo-500/20 rounded-2xl p-5 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1 rounded-md bg-indigo-500/20 text-indigo-400">
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider font-mono">
              Real-Time National Predictive Radar
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
            I4C Cybercrime Hotspot Forecast Command
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
            Forecasting physical cashout points across banking kiosks, ATMs, and mule syndicates within 1–6 hours of complaint ingestion.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="bg-slate-900/80 px-4 py-2.5 rounded-xl border border-slate-800 text-right">
            <span className="text-[10px] text-slate-400 uppercase font-semibold block">Proactive Recovery Window</span>
            <span className="text-sm font-extrabold text-emerald-400 font-mono">70–75% Blockable (&lt;6h)</span>
          </div>
        </div>
      </div>

      {/* Row 1: Stat Cards */}
      <StatCards />

      {/* Row 2: Live Heatmap + Real-Time Alert Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <HeatmapPanel
            hotspots={hotspots}
            lastUpdated={lastUpdated}
            onRefresh={refreshHeatmap}
            loading={heatmapLoading}
          />
        </div>
        <div className="lg:col-span-1">
          <AlertFeed alerts={allAlerts} />
        </div>
      </div>

      {/* Row 3: Top 10 High-Risk Forecast Table */}
      <RiskTable hotspots={hotspots} />

      {/* Row 4: Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ComplaintTrendChart data={history?.trend} />
        <HotspotBarChart data={history?.state_breakdown} />
        <RecoveryRateChart />
      </div>
    </div>
  )
}
