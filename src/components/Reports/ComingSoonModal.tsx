import { Report } from '../../data/mockData'
import './ComingSoonModal.css'

interface ComingSoonModalProps {
  report: Report
  onClose: () => void
}

const ComingSoonModal = ({ report, onClose }: ComingSoonModalProps) => {
  return (
    <div className="coming-soon-overlay" onClick={onClose}>
      <div className="coming-soon-content" onClick={(e) => e.stopPropagation()}>
        <button className="coming-soon-close" onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M18 6L6 18M6 6L18 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <div className="coming-soon-icon">
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
            <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="2" fill="none"/>
            <path d="M32 20V32L40 40" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <h2 className="coming-soon-title">Coming Soon</h2>
        <p className="coming-soon-message">
          The dashboard for <strong>{report.title}</strong> is currently under development.
        </p>
        <p className="coming-soon-submessage">
          This feature will be available in a future update.
        </p>
        <button className="coming-soon-button" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  )
}

export default ComingSoonModal
