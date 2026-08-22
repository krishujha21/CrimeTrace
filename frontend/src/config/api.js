// Owner: Frontend Lead | Do not edit without branching first
import axios from 'axios'
import toast from 'react-hot-toast'
import { getDummyData } from '../utils/dummyData'

const LOCAL = import.meta.env.VITE_API_URL_LOCAL || 'http://localhost:8000'
const PROD = import.meta.env.VITE_API_URL_PROD || 'https://crimetrace.onrender.com'
const isDev = import.meta.env.VITE_ENV === 'development' || !import.meta.env.VITE_ENV

const localClient = axios.create({ baseURL: LOCAL, timeout: 3000 })
const prodClient = axios.create({ baseURL: PROD, timeout: 10000 })

// Attach JWT token to every request
const attachToken = (client) => {
  client.interceptors.request.use((config) => {
    const token = localStorage.getItem('ct_token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  })
}
attachToken(localClient)
attachToken(prodClient)

export async function apiCall(method, endpoint, data = null) {
  const config = { method, url: endpoint, data }

  if (isDev) {
    try {
      const res = await localClient(config)
      return res.data
    } catch {
      try {
        toast('Local server unavailable — using production backup', { icon: '⚠️' })
        const res = await prodClient(config)
        return res.data
      } catch {
        toast.error('All servers unavailable — showing demo data')
        return getDummyData(endpoint, data)
      }
    }
  }

  try {
    const res = await prodClient(config)
    return res.data
  } catch {
    toast.error('Server unavailable — showing demo data')
    return getDummyData(endpoint, data)
  }
}
