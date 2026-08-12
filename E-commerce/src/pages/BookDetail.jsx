import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../lib/api'
import sampleBooks from '../data/books'

export default function BookDetail(){
  const { id } = useParams()
  const [book, setBook] = useState(null)
  const nav = useNavigate()

  useEffect(()=>{
    api.get(`/books/${id}`).then(res=> setBook(res.data)).catch(()=> {
      const found = sampleBooks.find(b=> b._id === id)
      setBook(found || null)
    })
  }, [id])

  function addToCart(){
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    cart.push({ bookId: book._id, title: book.title, price: book.price })
    localStorage.setItem('cart', JSON.stringify(cart))
    nav('/cart')
  }

  if(!book) return <div>Loading book...</div>

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
      <div className="flex gap-6">
        <img src={book.image} alt={book.title} className="w-48 h-64 object-cover rounded" />
        <div>
          <h2 className="text-2xl font-bold">{book.title}</h2>
          <p className="text-gray-600">{book.author}</p>
          <div className="text-xl mt-4">₹{book.price}</div>
          <button onClick={addToCart} className="mt-4 px-4 py-2 rounded bg-indigo-600 text-white">Add to cart</button>
        </div>
      </div>
    </div>
  )
}
