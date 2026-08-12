import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Cart(){
  const [cart, setCart] = useState([])
  const nav = useNavigate()

  useEffect(()=>{
    setCart(JSON.parse(localStorage.getItem('cart') || '[]'))
  }, [])

  function remove(i){
    const copy = [...cart]
    copy.splice(i,1)
    setCart(copy)
    localStorage.setItem('cart', JSON.stringify(copy))
  }

  const total = cart.reduce((s,i)=> s + Number(i.price || 0), 0)

  if(cart.length === 0) return <div className="text-center mt-8">Your cart is empty. <Link to="/">Shop now</Link></div>

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Your cart</h2>
      <div className="space-y-3">
        {cart.map((c,idx)=> (
          <div key={idx} className="flex justify-between items-center">
            <div>{c.title}</div>
            <div>₹{c.price}</div>
            <button onClick={()=>remove(idx)} className="text-red-500">Remove</button>
          </div>
        ))}
      </div>
      <div className="mt-4 flex justify-between">
        <div className="font-semibold">Total: ₹{total}</div>
        <button onClick={()=>nav('/checkout')} className="px-4 py-2 rounded bg-green-600 text-white">Checkout</button>
      </div>
    </div>
  )
}
