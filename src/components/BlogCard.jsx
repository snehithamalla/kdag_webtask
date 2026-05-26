import { useNavigate } from 'react-router-dom'

// Calculate reading time from content string
function getReadingTime(content) {
  const words = content.trim().split(/\s+/).length
  const minutes = Math.max(1, Math.round(words / 200))
  return `${minutes} min read`
}

function BlogCard({ post, bookmarks, toggleBookmark }) {
  const navigate = useNavigate()
  const isBookmarked = bookmarks.includes(post.id)

  function handleBookmark(e) {
    e.stopPropagation()   // prevent card click from also firing
    toggleBookmark(post.id)
  }

  return (
    <div className="blog-card" onClick={() => navigate(`/post/${post.id}`)}>
      <div className="card-top">
        <span className={`domain-badge domain-${post.domain.replace(' ', '\\ ')}`}>
          {post.domain}
        </span>
        <button
          className={`bookmark-btn ${isBookmarked ? 'bookmarked' : ''}`}
          onClick={handleBookmark}
          title={isBookmarked ? 'Remove bookmark' : 'Save post'}
        >
          {isBookmarked ? '🔖' : '🏷️'}
        </button>
      </div>

      <div className="card-title">{post.title}</div>
      <div className="card-summary">{post.summary}</div>

      <div className="card-footer">
        <div className="card-meta">
          <span>👤 {post.author}</span>
          <span>📅 {post.date}</span>
          <span className="reading-time">⏱ {getReadingTime(post.content)}</span>
        </div>
        <div className="tag-row">
          {post.tags.map(tag => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default BlogCard
