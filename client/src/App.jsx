import { useEffect, useState } from 'react'
import BookInput from './BookInput.jsx'
import Books from './Books.jsx'
import './App.css'

const API = import.meta.env.VITE_API_URL

function App() {

  const [books, setBooks] = useState([])
  const [error, setError] = useState("")

  async function request(path, options) {
    try {
      const res = await fetch(API + path, options)
      if (!res.ok) throw new Error()
      setError("")
      return await res.json()
    } catch {
      setError("Something went wrong, please try again.")
    }
  }

  useEffect(() => {
    request("/books").then((data) => data && setBooks(data))
  }, [])

  async function addBook(book) {
    const added = await request("/books", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(book),
    })
    if (added) setBooks((books) => [...books, added])
    return added
  }

  async function deleteBook(id) {
    const deleted = await request("/books/" + id, { method: "DELETE" })
    if (deleted) setBooks((books) => books.filter((book) => book._id !== id))
  }

  return (
    <div className="app-container">
      <h2>Library ({books.length})</h2>
      <BookInput addBook={addBook} />
      {error && <p className="error" role="alert">{error}</p>}
      <Books books={books} deleteBook={deleteBook} />
    </div>
  )
}

export default App
