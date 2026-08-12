import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../lib/api'
import { useAuth } from '../contexts/AuthContext'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const { login } = useAuth()
  const nav = useNavigate()

  async function handle(e){
    e.preventDefault()
    try{
      const res = await api.post('/auth/login', { email, password })
      login(res.data.token)
      nav('/')
    }catch(err){
      setError(err?.response?.data?.message || 'Login failed')
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Login</h2>
      <form onSubmit={handle} className="space-y-3">
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full border p-2 rounded" />
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" className="w-full border p-2 rounded" />
        {error && <div className="text-red-500">{error}</div>}
        <button className="px-4 py-2 rounded bg-indigo-600 text-white">Login</button>
      </form>
      <div className="mt-3 text-sm">No account? <Link to="/register" className="underline">Register</Link></div>
    </div>
  )
}
