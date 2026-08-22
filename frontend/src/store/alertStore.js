// Owner: Frontend Lead | Last modified: 2026-08-22
import { create } from 'zustand'

export const useAlertStore = create((set) => ({
  alerts: [],
  selectedAlert: null,
  filters: {
    state: 'All',
    severity: 'All',
    status: 'All',
    search: ''
  },

  setAlerts: (alerts) => set({ alerts }),
  setSelectedAlert: (selectedAlert) => set({ selectedAlert }),
  setFilters: (filters) => set((state) => ({ filters: { ...state.filters, ...filters } })),
  
  markResolvedLocal: (alertId, txHash) => set((state) => ({
    alerts: state.alerts.map((alert) =>
      alert.id === alertId
        ? { ...alert, status: 'Resolved', blockchain_tx: txHash || alert.blockchain_tx }
        : alert
    ),
    selectedAlert: state.selectedAlert?.id === alertId
      ? { ...state.selectedAlert, status: 'Resolved', blockchain_tx: txHash || state.selectedAlert.blockchain_tx }
      : state.selectedAlert
  }))
}))
