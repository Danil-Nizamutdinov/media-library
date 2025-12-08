import type { AuthResponse } from '@/types/main'
import axios from 'axios'

const API_URL = 'http://localhost:5000/api/'
export const apiUrlStatic = 'http://localhost:5000/static/'

const api = axios.create({
  withCredentials: true,
  baseURL: API_URL,
})

api.interceptors.request.use((config) => {
  const newConfig = { ...config }
  newConfig.headers.Authorization = `Bearer ${localStorage.getItem('token')}`
  return newConfig
})

api.interceptors.response.use(
  (config) => {
    return config
  },
  async (error) => {
    const originalRequest = error.config
    if (error.response.status == 401) {
      try {
        const response = await axios.get<AuthResponse>(`${API_URL}/auth/refresh`, {
          withCredentials: true,
        })
        localStorage.setItem('token', response.data.accessToken)
        return api.request(originalRequest)
      } catch (error) {
        console.log(error)
        console.log('не авторизован')
      }
    }
  },
)

export default api
