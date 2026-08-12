import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api'

const instance = axios.create({ baseURL: API_BASE })

function setToken(token){
  if(token) instance.defaults.headers.common['Authorization'] = `Bearer ${token}`
  else delete instance.defaults.headers.common['Authorization']
}

// basic error handling interceptor
instance.interceptors.response.use(res => res, err => {
  const status = err?.response?.status
  if(status === 401){
    // optional: handle global logout
  }
  return Promise.reject(err)
})

export default {
  get: instance.get,
  post: instance.post,
  put: instance.put,
  delete: instance.delete,
  setToken,
}
