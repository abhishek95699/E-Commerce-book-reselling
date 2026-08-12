import React from 'react'
import { useAuth } from '../contexts/AuthContext'

export default function Profile(){
  const { user } = useAuth()
  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Profile</h2>
      <div>Email: {user?.email}</div>
      <div>User ID: {user?.id}</div>
    </div>
  )
}
