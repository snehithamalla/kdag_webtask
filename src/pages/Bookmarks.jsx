import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import BlogCard from '../components/BlogCard'
import posts from '../data.json'

function Bookmarks({ bookmarks, toggleBookmark, darkMode, toggleTheme }) {
  const navigate = useNavigate()
  const savedPosts = posts.filter(p => bookmarks.includes(p.id))

  return (
    <>
      <Navbar darkMode={darkMode} toggleTheme={toggleTheme} bookmarkCount={bookmarks.length} />
      <main className="page" style={{ paddingTop: '2rem' }}>
        <div className="bookmarks-header">
          <button className="back-button" style={{ margin: 0 }} onClick={() => navigate('/')}>
            ← Back
          </button>
          <h2>🔖 Saved Posts</h2>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginLeft: 'auto' }}>
            {savedPosts.length} saved
          </span>
        </div>

        {savedPosts.length === 0 ? (
          <div className="empty-bookmarks">
            <span className="emoji">🏷️</span>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>No saved posts yet</p>
            <small>Click the bookmark icon on any post to save it here.</small>
            <br /><br />
            <button
              onClick={() => navigate('/')}
              style={{
                background: 'var(--accent)', color: '#fff', border: 'none',
                borderRadius: '8px', padding: '8px 20px', cursor: 'pointer',
                fontSize: '0.875rem', fontFamily: 'var(--font)'
              }}
            >
              Browse Posts
            </button>
          </div>
        ) : (
          <div className="card-grid">
            {savedPosts.map(post => (
              <BlogCard key={post.id} post={post} bookmarks={bookmarks} toggleBookmark={toggleBookmark} />
            ))}
          </div>
        )}
      </main>
    </>
  )
}

export default Bookmarks
