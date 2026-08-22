// Owner: Frontend Lead | Last modified: 2026-08-22
import React, { useEffect, useRef } from 'react'
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet'
import { getRiskProperties } from '../../utils/riskColor'
import { MapPin, RefreshCw, Flame, AlertCircle, Clock, ShieldCheck } from 'lucide-react'
import L from 'leaflet'
import 'leaflet.heat'

// Component to handle Leaflet.heat layer overlay
function HeatLayer({ hotspots }) {
  const map = useMap()
  const heatLayerRef = useRef(null)

  useEffect(() => {
    if (!map || !hotspots || hotspots.length === 0) return

    // Convert hotspots into [lat, lng, intensity]
    const points = hotspots.map((h) => [
      h.lat,
      h.lng,
      (h.intensity || h.risk_score || 0.5) * 1.2
    ])

    if (heatLayerRef.current) {
      map.removeLayer(heatLayerRef.current)
    }

    try {
      if (L.heatLayer) {
        heatLayerRef.current = L.heatLayer(points, {
          radius: 28,
          blur: 20,
          maxZoom: 12,
          max: 1.0,
          gradient: {
            0.2: '#22c55e',
            0.5: '#eab308',
            0.7: '#f97316',
            0.9: '#ef4444'
          }
        }).addTo(map)
      }
    } catch (e) {
      console.warn('Leaflet heat layer fallback:', e)
    }

    return () => {
      if (heatLayerRef.current && map) {
        map.removeLayer(heatLayerRef.current)
      }
    }
  }, [map, hotspots])

  return null
}

export function HeatmapPanel({ hotspots = [], lastUpdated, onRefresh, loading }) {
  const defaultCenter = [22.9734, 78.6569] // Center of India

  return (
    <div className="bg-slate-850 border border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col h-[560px] shadow-xl">
      {/* Header with status and refresh */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400">
            <Flame className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
              Live Predicted Cash Withdrawal Heatmap
              <span className="text-[10px] bg-red-950 text-red-400 border border-red-800/80 px-2 py-0.5 rounded-full font-mono uppercase">
                {hotspots.length} Predicted Hotspots
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              DBSCAN geospatial clustering & XGBoost predictive lead window
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[11px] text-slate-400 hidden sm:inline-flex items-center gap-1">
            <Clock className="w-3 h-3 text-slate-500" />
            Updated {lastUpdated ? new Date(lastUpdated).toLocaleTimeString() : 'Just now'} (30s sync)
          </span>

          <button
            onClick={onRefresh}
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-xs font-medium text-slate-300 border border-slate-700 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-indigo-400' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Map Container */}
      <div className="relative flex-1 w-full rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
        <MapContainer
          center={defaultCenter}
          zoom={5}
          minZoom={4}
          maxZoom={14}
          scrollWheelZoom={true}
          className="h-full w-full"
        >
          {/* Dark map tiles via CartoDB Dark Matter */}
          <TileLayer
            attribution='&copy; <a href="https://carto.com/">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />

          {/* Leaflet.heat layer */}
          <HeatLayer hotspots={hotspots} />

          {/* Interactive Marker Pins */}
          {hotspots.map((spot) => {
            const risk = getRiskProperties(spot.risk_score)
            return (
              <CircleMarker
                key={spot.id || `${spot.lat}-${spot.lng}`}
                center={[spot.lat, spot.lng]}
                radius={spot.risk_score >= 0.85 ? 10 : 8}
                pathOptions={{
                  color: risk.markerColor,
                  fillColor: risk.markerColor,
                  fillOpacity: 0.85,
                  weight: 2
                }}
              >
                <Popup className="custom-dark-popup">
                  <div className="p-1 space-y-2 min-w-[210px] text-slate-200">
                    <div className="flex items-center justify-between border-b border-slate-700/60 pb-1.5">
                      <span className="font-bold text-sm text-white flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                        {spot.district}
                      </span>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${risk.badgeClass}`}>
                        Risk: {(spot.risk_score * 100).toFixed(0)}%
                      </span>
                    </div>

                    <div className="text-xs space-y-1 text-slate-300">
                      <div className="flex justify-between">
                        <span className="text-slate-400">State:</span>
                        <span className="font-medium text-slate-200">{spot.state}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Crime Modus:</span>
                        <span className="font-medium text-amber-300">{spot.crime_type}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Withdrawal Window:</span>
                        <span className="font-medium text-red-400">{spot.predicted_window || 'Next 2-4 hrs'}</span>
                      </div>
                    </div>

                    <div className="pt-1 border-t border-slate-700/60 flex items-center justify-between text-[10px] text-slate-400">
                      <span className="flex items-center gap-1 text-emerald-400 font-medium">
                        <ShieldCheck className="w-3 h-3" /> Auto-Alert Armed
                      </span>
                      <span className="font-mono">SIH-ML-26184</span>
                    </div>
                  </div>
                </Popup>
              </CircleMarker>
            )
          })}
        </MapContainer>

        {/* Legend Overlay */}
        <div className="absolute bottom-3 left-3 z-[1000] bg-slate-900/90 backdrop-blur-md px-3 py-2 rounded-xl border border-slate-800 text-[11px] space-y-1 shadow-lg pointer-events-auto">
          <span className="text-slate-400 font-semibold uppercase tracking-wider block text-[10px]">Predicted Withdrawal Risk</span>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-red-400">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block shadow-sm shadow-red-500"></span> High (&gt;80%)
            </span>
            <span className="flex items-center gap-1 text-amber-400">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block shadow-sm shadow-amber-500"></span> Med (60-80%)
            </span>
            <span className="flex items-center gap-1 text-emerald-400">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block shadow-sm shadow-emerald-500"></span> Low (&lt;60%)
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
