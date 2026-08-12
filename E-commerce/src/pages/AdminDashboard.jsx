import React, { useEffect, useState } from 'react'
import api from '../lib/api'

export default function AdminDashboard(){
  const [books, setBooks] = useState([])

  useEffect(()=>{
    api.get('/books').then(res=> setBooks(res.data)).catch(()=> setBooks([]))
  }, [])

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Admin Dashboard (demo)</h2>
      <div className="grid grid-cols-3 gap-4">
        {books.map(b=> (
          <div key={b._id} className="p-3 border rounded">
            <div className="font-semibold">{b.title}</div>
            <div className="text-sm">₹{b.price}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
