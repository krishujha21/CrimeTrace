// Owner: Frontend Lead | Last modified: 2026-08-22
import { useState, useEffect, useCallback } from 'react'
import { apiCall } from '../config/api'

export function useHeatmap() {
  const [hotspots, setHotspots] = useState([])
  const [history, setHistory] = useState(null)
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState(new Date())

  const fetchLiveHeatmap = useCallback(async () => {
    try {
      const data = await apiCall('get', '/api/heatmap/live')
      if (Array.isArray(data)) {
        setHotspots(data)
      } else if (data?.hotspots) {
        setHotspots(data.hotspots)
      }
      setLastUpdated(new Date())
    } catch (err) {
      console.error('Heatmap fetch error:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchHistory = useCallback(async () => {
    try {
      const data = await apiCall('get', '/api/heatmap/history')
      if (data) setHistory(data)
    } catch (err) {
      console.error('Heatmap history error:', err)
    }
  }, [])

  useEffect(() => {
    fetchLiveHeatmap()
    fetchHistory()

    // Auto-refresh every 30 seconds as specified in frontend.md
    const interval = setInterval(() => {
      fetchLiveHeatmap()
    }, 30000)

    return () => clearInterval(interval)
  }, [fetchLiveHeatmap, fetchHistory])

  return {
    hotspots,
    history,
    loading,
    lastUpdated,
    refreshHeatmap: fetchLiveHeatmap
  }
}
