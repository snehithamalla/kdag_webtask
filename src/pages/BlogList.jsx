import { useState, useMemo } from 'react'
import Navbar from '../components/Navbar'
import BlogCard from '../components/BlogCard'
import posts from '../data.json'

const allDomains = ['All', ...new Set(posts.map(p => p.domain))]
const allTags = [...new Set(posts.flatMap(p => p.tags))]

function BlogList({ bookmarks, toggleBookmark, darkMode, toggleTheme }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeDomain, setActiveDomain] = useState('All')
  const [activeTags, setActiveTags] = useState([])
  const [sortBy, setSortBy] = useState('newest')

  function toggleTag(tag) {
    setActiveTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    )
  }

  function clearAll() {
    setSearchQuery('')
    setActiveDomain('All')
    setActiveTags([])
  }

  // useMemo means this only recalculates when its dependencies change — good for performance
  const filteredPosts = useMemo(() => {
    let result = posts.filter(post => {
      const q = searchQuery.toLowerCase()
      const matchesSearch = !q || post.title.toLowerCase().includes(q) || post.author.toLowerCase().includes(q)
      const matchesDomain = activeDomain === 'All' || post.domain === activeDomain
      const matchesTags = activeTags.length === 0 || activeTags.every(tag => post.tags.includes(tag))
      return matchesSearch && matchesDomain && matchesTags
    })

    if (sortBy === 'newest') result = [...result].sort((a, b) => new Date(b.date) - new Date(a.date))
    if (sortBy === 'oldest') result = [...result].sort((a, b) => new Date(a.date) - new Date(b.date))
    if (sortBy === 'bookmarked') result = [...result].sort((a, b) => bookmarks.includes(b.id) - bookmarks.includes(a.id))

    return result
  }, [searchQuery, activeDomain, activeTags, sortBy, bookmarks])

  const hasActiveFilters = searchQuery || activeDomain !== 'All' || activeTags.length > 0

  return (
    <>
      <Navbar darkMode={darkMode} toggleTheme={toggleTheme} bookmarkCount={bookmarks.length} />

      {/* Hero section */}
      <div className="hero">
        <div className="hero-badge">
          <span className="pulse"></span>
          {posts.length} posts published
        </div>
        <h1>
          Explore Ideas<br />
          <span className="gradient">Worth Reading</span>
        </h1>
        <p>Deep dives into technology, data science, finance, and sports — written by the KDAG community.</p>
      </div>

      <main className="page">
        <div className="controls">
          {/* Search */}
          <div className="search-wrapper">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search posts by title or author..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              autoComplete="off"
            />
            {searchQuery && (
              <button className="search-clear" onClick={() => setSearchQuery('')}>✕ Clear</button>
            )}
          </div>

          {/* Domain filters */}
          <div className="filter-row">
            <span className="filter-label-text">Domain</span>
            {allDomains.map(domain => (
              <button
                key={domain}
                className={`chip ${activeDomain === domain ? 'active' : ''}`}
                onClick={() => setActiveDomain(domain)}
              >
                {domain}
              </button>
            ))}
          </div>

          {/* Tag filters */}
          <div className="filter-row">
            <span className="filter-label-text">Tags</span>
            {allTags.map(tag => (
              <button
                key={tag}
                className={`chip tag-chip ${activeTags.includes(tag) ? 'active' : ''}`}
                onClick={() => toggleTag(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Results bar */}
        <div className="results-bar">
          <span className="results-count">
            <strong>{filteredPosts.length}</strong> post{filteredPosts.length !== 1 ? 's' : ''} found
            {hasActiveFilters && ' · filters active'}
          </span>
          <select
            className="sort-select"
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="bookmarked">Bookmarked first</option>
          </select>
        </div>

        {/* Cards */}
        {filteredPosts.length === 0 ? (
          <div className="no-results">
            <span className="emoji">🔭</span>
            <p>No posts match your filters</p>
            <small>Try adjusting your search or clearing some filters.</small>
            <br />
            <button className="clear-filters-btn" onClick={clearAll}>Clear all filters</button>
          </div>
        ) : (
          <div className="card-grid">
            {filteredPosts.map(post => (
              <BlogCard
                key={post.id}
                post={post}
                bookmarks={bookmarks}
                toggleBookmark={toggleBookmark}
              />
            ))}
          </div>
        )}
      </main>
    </>
  )
}

export default BlogList
