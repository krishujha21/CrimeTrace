// Owner: Frontend Lead | Last modified: 2026-08-22
import { useState, useEffect, useCallback } from 'react'
import { apiCall } from '../config/api'
import { useAlertStore } from '../store/alertStore'
import toast from 'react-hot-toast'

export function useAlerts() {
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState(null)
  const { alerts, setAlerts, markResolvedLocal, filters, setFilters, selectedAlert, setSelectedAlert } = useAlertStore()

  const fetchAlerts = useCallback(async () => {
    setLoading(true)
    try {
      const data = await apiCall('get', '/api/alerts')
      if (data && data.items) {
        setAlerts(data.items)
      } else if (Array.isArray(data)) {
        setAlerts(data)
      }
      
      const statsData = await apiCall('get', '/api/alerts/stats')
      if (statsData) {
        setStats(statsData)
      }
    } catch (err) {
      console.error('Error fetching alerts:', err)
    } finally {
      setLoading(false)
    }
  }, [setAlerts])

  const resolveAlert = async (alertId) => {
    try {
      const res = await apiCall('patch', `/api/alerts/${alertId}/resolve`)
      markResolvedLocal(alertId, res?.tx_hash)
      toast.success(`Alert ${alertId} resolved! Logged on-chain.`)
      return true
    } catch (err) {
      toast.error('Failed to resolve alert')
      return false
    }
  }

  useEffect(() => {
    fetchAlerts()
  }, [fetchAlerts])

  // Filter alerts according to search, state, severity, and status
  const filteredAlerts = alerts.filter((alert) => {
    if (filters.state !== 'All' && alert.state !== filters.state) return false
    if (filters.severity !== 'All' && alert.severity !== filters.severity) return false
    if (filters.status !== 'All' && alert.status !== filters.status) return false
    if (filters.search) {
      const query = filters.search.toLowerCase()
      const matchesSearch = 
        alert.id.toLowerCase().includes(query) ||
        alert.district.toLowerCase().includes(query) ||
        alert.state.toLowerCase().includes(query) ||
        alert.crime_type.toLowerCase().includes(query)
      if (!matchesSearch) return false
    }
    return true
  })

  return {
    alerts: filteredAlerts,
    allAlerts: alerts,
    stats,
    loading,
    refreshAlerts: fetchAlerts,
    resolveAlert,
    filters,
    setFilters,
    selectedAlert,
    setSelectedAlert
  }
}
