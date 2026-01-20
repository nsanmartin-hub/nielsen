import { useState, useMemo } from 'react'
import { videos, downloads, articles, popularTags, Video, Article } from '../../data/dataSharingData'
import VideoDetailModal from './VideoDetailModal'
import ArticleDetailModal from './ArticleDetailModal'
import './DataSharing.css'

const DataSharing = () => {
  const [searchText, setSearchText] = useState('')
  const [selectedTag, setSelectedTag] = useState<string | null>(null)
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null)
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null)
  const [showToast, setShowToast] = useState(false)
  const stats = {
    videos: videos.length,
    downloads: downloads.length,
    articles: articles.length
  }

  // Filter content based on search and tag
  const filteredVideos = useMemo(() => {
    let filtered = videos

    if (selectedTag) {
      filtered = filtered.filter(v => v.category === selectedTag)
    }

    if (searchText) {
      const searchLower = searchText.toLowerCase()
      filtered = filtered.filter(v =>
        v.title.toLowerCase().includes(searchLower) ||
        v.description.toLowerCase().includes(searchLower)
      )
    }

    return filtered
  }, [searchText, selectedTag])

  const filteredDownloads = useMemo(() => {
    let filtered = downloads

    if (searchText) {
      const searchLower = searchText.toLowerCase()
      filtered = filtered.filter(d =>
        d.title.toLowerCase().includes(searchLower)
      )
    }

    return filtered
  }, [searchText])

  const filteredArticles = useMemo(() => {
    let filtered = articles

    if (selectedTag) {
      filtered = filtered.filter(a => a.tag === selectedTag)
    }

    if (searchText) {
      const searchLower = searchText.toLowerCase()
      filtered = filtered.filter(a =>
        a.title.toLowerCase().includes(searchLower) ||
        a.summary.toLowerCase().includes(searchLower)
      )
    }

    return filtered
  }, [searchText, selectedTag])

  const handleDownload = () => {
    setShowToast(true)
    setTimeout(() => setShowToast(false), 2000)
  }

  const handleTagClick = (tag: string) => {
    if (selectedTag === tag) {
      setSelectedTag(null)
    } else {
      setSelectedTag(tag)
    }
  }

  return (
    <div className="data-sharing">
      {/* Hero Section */}
      <div className="data-sharing-hero">
        <div className="hero-glow hero-glow-left" />
        <div className="hero-glow hero-glow-right" />
        <div className="hero-content">
          <div className="hero-left">
            <div className="hero-eyebrow">Learning Hub</div>
            <h1 className="hero-title">Community & Training Center</h1>
            <p className="hero-subtitle">
              Access video tutorials, downloads, and best practices to get the most out of your POS Reporting Portal.
              Short, visual, and ready for your next store huddle.
            </p>

            <div className="hero-highlight">
              <div className="hero-highlight-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l3 3" />
                </svg>
              </div>
              <div>
                <p className="hero-highlight-title">Release playbook 2024.1</p>
                <span className="hero-highlight-copy">Fresh slides, dashboards, and go-live checklists.</span>
              </div>
            </div>

            <div className="hero-search-row">
              <div className="hero-search">
                <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8"/>
                  <path d="M21 21l-4.35-4.35"/>
                </svg>
                <input
                  type="text"
                  placeholder="Search tutorials, downloads, and articles..."
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  className="hero-search-input"
                />
              </div>
              <div className="hero-inline-meta">
                <span className="meta-dot" />
                <span>Curated weekly by CX Ops</span>
              </div>
            </div>

            <div className="hero-tags">
              <span className="tags-label">Popular topics</span>
              <div className="tags-chips">
                {popularTags.map(tag => (
                  <button
                    key={tag}
                    className={`tag-chip ${selectedTag === tag ? 'active' : ''}`}
                    onClick={() => handleTagClick(tag)}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-spotlight-card">
              <div className="spotlight-header">
                <span className="spotlight-label">In focus</span>
                <span className="spotlight-pill">New drops</span>
              </div>
              <div className="spotlight-metrics">
                <div className="metric-block">
                  <span className="metric-number">{stats.videos}</span>
                  <span className="metric-label">Tutorials</span>
                </div>
                <div className="metric-block">
                  <span className="metric-number">{stats.downloads}</span>
                  <span className="metric-label">Downloads</span>
                </div>
                <div className="metric-block">
                  <span className="metric-number">{stats.articles}</span>
                  <span className="metric-label">Playbooks</span>
                </div>
              </div>
              <div className="spotlight-divider" />
              <div className="spotlight-footer">
                <p>High-impact guides and assets crafted for store teams.</p>
                <div className="spotlight-chips">
                  <span>Quick wins</span>
                  <span>Job aids</span>
                  <span>Live demos</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="data-sharing-main">
        <div className="data-sharing-content-wrapper">
          {/* Videos Section */}
          <section className="videos-section">
            <div className="section-header">
              <div>
                <p className="section-kicker">Watch</p>
                <h2 className="section-title">Video Tutorials</h2>
                <p className="section-subtitle">Short, visual walkthroughs to accelerate adoption.</p>
              </div>
              <button className="view-all-button">View library</button>
            </div>
            <div className="videos-grid">
              {filteredVideos.map(video => (
                <div
                  key={video.id}
                  className="video-card"
                  onClick={() => setSelectedVideo(video)}
                >
                  <div className="video-thumbnail">
                    <img src={video.thumbnail_url} alt={video.title} />
                    <div className="video-play-icon">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                    <div className="video-duration-badge">{video.duration}</div>
                  </div>
                  <div className="video-card-content">
                    <span className="video-category-badge">{video.category}</span>
                    <h3 className="video-card-title">{video.title}</h3>
                    <p className="video-card-description">{video.description}</p>
                  </div>
                </div>
              ))}
            </div>
            {filteredVideos.length === 0 && (
              <div className="empty-state">
                <p>No videos found matching your search criteria.</p>
              </div>
            )}
          </section>

          {/* Best Practices Section */}
          <section className="articles-section">
            <div className="section-header">
              <div>
                <p className="section-kicker">Read</p>
                <h2 className="section-title">Best Practices</h2>
                <p className="section-subtitle">Playbooks, release notes, and tactical guides.</p>
              </div>
            </div>
            <div className="articles-grid">
              {filteredArticles.map(article => (
                <div
                  key={article.id}
                  className="article-card"
                  onClick={() => setSelectedArticle(article)}
                >
                  <div className="article-cover-image">
                    <img src={article.cover_url} alt={article.title} />
                  </div>
                  <div className="article-card-content">
                    <div className="article-card-meta">
                      <span className="article-card-tag">{article.tag}</span>
                      <span className="article-card-date">
                        {new Date(article.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                    </div>
                    <h3 className="article-card-title">{article.title}</h3>
                    <p className="article-card-summary">{article.summary}</p>
                  </div>
                </div>
              ))}
            </div>
            {filteredArticles.length === 0 && (
              <div className="empty-state">
                <p>No articles found matching your search criteria.</p>
              </div>
            )}
          </section>
        </div>

        {/* Downloads Sidebar */}
        <aside className="downloads-sidebar">
          <div className="downloads-header">
            <h2 className="downloads-title">Downloads</h2>
          </div>
          <div className="downloads-list">
            {filteredDownloads.map(download => (
              <div
                key={download.id}
                className="download-item"
                onClick={handleDownload}
              >
                <div className="download-icon">{download.icon}</div>
                <div className="download-info">
                  <h4 className="download-title">{download.title}</h4>
                  <div className="download-meta">
                    <span className="download-type">{download.type}</span>
                    <span className="download-size">{download.size}</span>
                  </div>
                </div>
                <svg className="download-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
            ))}
          </div>
          {filteredDownloads.length === 0 && (
            <div className="empty-state">
              <p>No downloads found matching your search.</p>
            </div>
          )}
        </aside>
      </div>

      {/* Modals */}
      {selectedVideo && (
        <VideoDetailModal
          video={selectedVideo}
          onClose={() => setSelectedVideo(null)}
        />
      )}
      {selectedArticle && (
        <ArticleDetailModal
          article={selectedArticle}
          onClose={() => setSelectedArticle(null)}
        />
      )}

      {/* Toast Notification */}
      {showToast && (
        <div className="toast">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          <span>Downloading...</span>
        </div>
      )}
    </div>
  )
}

export default DataSharing
