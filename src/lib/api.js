import axios from 'axios'

// En dev : proxy Vite vers localhost:8001
// En prod : appels directs vers le sous-domaine API
const baseURL = import.meta.env.PROD
  ? 'https://api-service-public-ed-sdi.epac-uac-optica-chapter.bj/api'
  : '/api'

const api = axios.create({
  baseURL,
  headers: {
    Accept: 'application/json',
  },
})

// Pour les FormData (uploads), laisser le navigateur definir Content-Type
api.interceptors.request.use((config) => {
  if (config.data instanceof FormData) {
    delete config.headers['Content-Type']
  }
  return config
})

export default api
