import { Link, useNavigate } from 'react-router-dom'

function Navbar({ darkMode, toggleTheme, bookmarkCount }) {
  const navigate = useNavigate()

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        KDAG<span className="dot">.</span>
        <span className="hide-mobile" style={{ fontWeight: 400, color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          Blog
        </span>
      </Link>

      <div className="navbar-right">
        <button className="bookmark-nav-btn" onClick={() => navigate('/bookmarks')}>
          🔖 Saved
          {bookmarkCount > 0 && (
            <span className="bookmark-count">{bookmarkCount}</span>
          )}
        </button>
        <button className="theme-toggle" onClick={toggleTheme}>
          {darkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>
    </nav>
  )
}

export default Navbar
