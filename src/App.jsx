import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import BlogList from './pages/BlogList'
import BlogDetail from './pages/BlogDetail'
import Bookmarks from './pages/Bookmarks'
import './App.css'

function App() {
  const [bookmarks, setBookmarks] = useState([])
  const [darkMode, setDarkMode] = useState(true)

  function toggleBookmark(id) {
    setBookmarks(prev =>
      prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id]
    )
  }

  function toggleTheme() {
    setDarkMode(d => !d)
    document.body.classList.toggle('light')
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          <BlogList bookmarks={bookmarks} toggleBookmark={toggleBookmark}
            darkMode={darkMode} toggleTheme={toggleTheme} />
        } />
        <Route path="/post/:id" element={
          <BlogDetail bookmarks={bookmarks} toggleBookmark={toggleBookmark}
            darkMode={darkMode} toggleTheme={toggleTheme} />
        } />
        <Route path="/bookmarks" element={
          <Bookmarks bookmarks={bookmarks} toggleBookmark={toggleBookmark}
            darkMode={darkMode} toggleTheme={toggleTheme} />
        } />
      </Routes>
    </BrowserRouter>
  )
}

export default App
