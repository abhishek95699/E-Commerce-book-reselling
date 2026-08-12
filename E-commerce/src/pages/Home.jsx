import React, { useEffect, useState } from 'react'
import api from '../lib/api'
import { Link } from 'react-router-dom'
import sampleBooks from '../data/books'

function BookCard({ book }){
  return (
    <div className="book-card bg-white p-4 rounded shadow hover:shadow-lg">
      <img src={book.image} alt={book.title} className="h-40 w-full object-contain mb-2 rounded" />
      <h3 className="font-semibold">{book.title}</h3>
      <p className="text-sm text-gray-600">{book.author}</p>
      <div className="mt-2 flex justify-between items-center">
        <div className="text-lg">₹{book.price}</div>
        <Link to={`/book/${book._id}`} className="text-sm underline">View</Link>
      </div>
    </div>
  )
}

export default function Home(){
  const [books, setBooks] = useState([])

  useEffect(()=>{
    // try to fetch from API, fallback to sample data (so demo works offline)
    api.get('/books').then(res=> setBooks(res.data)).catch(()=> setBooks(sampleBooks))
  }, [])

  return (
    <div className="space-y-8">
      <section className="hero-wrap">
        <div className="hero-card max-w-4xl mx-auto bg-gradient-to-r from-white/80 to-indigo-50 p-8 rounded-2xl flex items-center gap-6 shimmer">
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2">Find your next read</h1>
            <p className="text-gray-600 mb-4">Curated second-hand books with love — great prices, better stories.</p>
            <div className="flex gap-3">
              <Link to="/shop" className="px-4 py-2 rounded bg-indigo-600 text-white">Shop books</Link>
              <Link to="/admin" className="px-4 py-2 rounded border">Admin</Link>
            </div>
          </div>
          <div className="w-48 h-56 relative">
            <img src="https://img.freepik.com/free-photo/creative-assortment-world-book-day_23-2148883759.jpg?semt=ais_hybrid&w=740&q=80" alt="books" className="hero-image absolute inset-0 w-full h-full object-cover rounded-lg" />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Popular books</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {books.map(b=> <BookCard key={b._id} book={b} />)}
        </div>
      </section>
    </div>
  )
}
