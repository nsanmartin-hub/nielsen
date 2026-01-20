import { Video } from '../../data/dataSharingData'
import './VideoDetailModal.css'

interface VideoDetailModalProps {
  video: Video
  onClose: () => void
}

const VideoDetailModal = ({ video, onClose }: VideoDetailModalProps) => {
  return (
    <div className="video-modal-overlay" onClick={onClose}>
      <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="video-modal-header">
          <h2 className="video-modal-title">{video.title}</h2>
          <button className="video-modal-close" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
        <div className="video-modal-body">
          <div className="video-player-container">
            <img src={video.thumbnail_url} alt={video.title} className="video-thumbnail-large" />
            <div className="video-play-overlay">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z"/>
              </svg>
            </div>
          </div>
          <div className="video-info">
            <div className="video-meta">
              <span className="video-category">{video.category}</span>
              <span className="video-duration">{video.duration}</span>
            </div>
            <p className="video-description">{video.description}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VideoDetailModal
