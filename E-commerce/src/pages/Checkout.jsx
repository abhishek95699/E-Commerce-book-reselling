import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Checkout(){
  const cart = JSON.parse(localStorage.getItem('cart') || '[]')
  const navigate = useNavigate()

  function placeOrder(){
    // In real app, call api to create order
    localStorage.removeItem('cart')
    navigate('/')
    alert('Order placed! (demo)')
  }

  if(cart.length === 0) return <div>Your cart is empty.</div>

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Checkout</h2>
      <div className="space-y-2">
        {cart.map((c,idx)=> (
          <div key={idx} className="flex justify-between">
            <div>{c.title}</div>
            <div>₹{c.price}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex justify-between">
        <div className="font-semibold">Total: ₹{cart.reduce((s,i)=> s+Number(i.price||0),0)}</div>
        <button onClick={placeOrder} className="px-4 py-2 rounded bg-green-600 text-white">Place order</button>
      </div>
    </div>
  )
}
