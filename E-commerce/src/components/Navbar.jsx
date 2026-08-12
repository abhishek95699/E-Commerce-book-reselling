import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Navbar(){
  const { user, logout } = useAuth()
  const nav = useNavigate()

  return (
    <nav className="bg-white/70 backdrop-blur sticky top-0 z-30 shadow">
      <div className="container mx-auto p-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">BookResell</Link>
        <div className="flex items-center gap-4">
          <Link to="/">Home</Link>
          <Link to="/cart">Cart</Link>
          {user ? (
            <>
              <Link to="/profile" className="text-sm">{user.email}</Link>
              <button onClick={()=>{logout(); nav('/')}} className="px-3 py-1 rounded bg-red-500 text-white">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-3 py-1 rounded bg-indigo-500 text-white">Login</Link>
              <Link to="/register" className="px-3 py-1 rounded border">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
