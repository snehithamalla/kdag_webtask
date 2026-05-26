import { useParams, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import posts from '../data.json'

function getReadingTime(content) {
  const words = content.trim().split(/\s+/).length
  return Math.max(1, Math.round(words / 200))
}

function BlogDetail({ bookmarks, toggleBookmark, darkMode, toggleTheme }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [progress, setProgress] = useState(0)

  const post = posts.find(p => p.id === Number(id))

  // Related posts — same domain, excluding current
  const related = posts
    .filter(p => p.domain === post?.domain && p.id !== post?.id)
    .slice(0, 3)

  // Reading progress bar
  useEffect(() => {
    function handleScroll() {
      const el = document.documentElement
      const scrolled = el.scrollTop
      const total = el.scrollHeight - el.clientHeight
      setProgress(total > 0 ? (scrolled / total) * 100 : 0)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Scroll to top when navigating to a new post
  useEffect(() => { window.scrollTo(0, 0) }, [id])

  if (!post) {
    return (
      <>
        <Navbar darkMode={darkMode} toggleTheme={toggleTheme} bookmarkCount={bookmarks.length} />
        <main className="page">
          <p style={{ color: 'var(--text-muted)', marginTop: '2rem' }}>Post not found.</p>
          <button className="back-button" onClick={() => navigate('/')}>← Back</button>
        </main>
      </>
    )
  }

  const isBookmarked = bookmarks.includes(post.id)
  const readingTime = getReadingTime(post.content)

  return (
    <>
      <Navbar darkMode={darkMode} toggleTheme={toggleTheme} bookmarkCount={bookmarks.length} />

      {/* Reading progress bar at top */}
      <div className="reading-progress">
        <div className="reading-progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <main className="page" style={{ paddingTop: '2rem' }}>
        <div className="detail-wrapper">
          <button className="back-button" onClick={() => navigate('/')}>
            ← Back to all posts
          </button>

          <div className="detail-header">
            <div className="detail-top">
              <span className={`domain-badge domain-${post.domain.replace(' ', '\\ ')}`}>
                {post.domain}
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                ⏱ {readingTime} min read
              </span>
            </div>

            <h1 className="detail-title">{post.title}</h1>

            <div className="detail-meta">
              <span>👤 {post.author}</span>
              <span>📅 {post.date}</span>
              <span>📖 {readingTime} min read</span>
              <button
                onClick={() => toggleBookmark(post.id)}
                style={{
                  marginLeft: 'auto', background: isBookmarked ? 'var(--accent-dim)' : 'var(--bg-elevated)',
                  border: `1px solid ${isBookmarked ? 'var(--accent)' : 'var(--border)'}`,
                  color: isBookmarked ? 'var(--accent)' : 'var(--text-secondary)',
                  borderRadius: '8px', padding: '4px 14px', fontSize: '0.8rem',
                  cursor: 'pointer', fontFamily: 'var(--font)', display: 'flex', alignItems: 'center', gap: '6px'
                }}
              >
                {isBookmarked ? '🔖 Saved' : '🏷️ Save'}
              </button>
            </div>

            <div className="detail-tags">
              {post.tags.map(tag => (
                <span key={tag} className="detail-tag">{tag}</span>
              ))}
            </div>
          </div>

          <div className="detail-body">{post.content}</div>

          {/* Related posts */}
          {related.length > 0 && (
            <div className="related-section">
              <h3>More in {post.domain}</h3>
              <div className="related-grid">
                {related.map(r => (
                  <div key={r.id} className="related-card" onClick={() => navigate(`/post/${r.id}`)}>
                    <div className="card-title">{r.title}</div>
                    <div className="card-meta">
                      <span>👤 {r.author}</span>
                      <span>📅 {r.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  )
}

export default BlogDetail
