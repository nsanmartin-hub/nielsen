import { Article } from '../../data/dataSharingData'
import './ArticleDetailModal.css'

interface ArticleDetailModalProps {
  article: Article
  onClose: () => void
}

const ArticleDetailModal = ({ article, onClose }: ArticleDetailModalProps) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
  }

  return (
    <div className="article-modal-overlay" onClick={onClose}>
      <div className="article-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="article-modal-header">
          <h2 className="article-modal-title">{article.title}</h2>
          <button className="article-modal-close" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
        <div className="article-modal-body">
          <div className="article-cover">
            <img src={article.cover_url} alt={article.title} />
          </div>
          <div className="article-meta">
            <span className="article-tag">{article.tag}</span>
            <span className="article-date">{formatDate(article.date)}</span>
          </div>
          <div className="article-content">
            <p className="article-summary">{article.summary}</p>
            <div className="article-body-placeholder">
              <p>This is a demo article. In a real implementation, this would contain the full article content with detailed information, examples, and best practices.</p>
              <p>The article would be formatted with proper headings, paragraphs, lists, and other content elements to provide comprehensive guidance on the topic.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ArticleDetailModal
