import { Report } from '../../data/mockData'
import './DashboardModal.css'

interface DashboardModalProps {
  report: Report
  onClose: () => void
}

const DashboardModal = ({ report, onClose }: DashboardModalProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'FINALIZED':
        return 'var(--nielsen-accents-green)'
      case 'DRAFT':
        return 'var(--nielsen-accents-amber)'
      case 'AUDITED':
        return 'var(--nielsen-accents-violet)'
      default:
        return 'var(--nielsen-neutrals-medium-gray)'
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-header-left">
            <h2 className="modal-title">{report.title}</h2>
            <div className="modal-status-badge" style={{ backgroundColor: getStatusColor(report.status) }}>
              {report.status}
            </div>
          </div>
          <button className="modal-close-button" onClick={onClose}>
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
        </div>
        <div className="modal-body">
          <div className="dashboard-placeholder">
            <div className="placeholder-content">
              <div className="placeholder-icon">
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                  <rect width="64" height="64" rx="8" fill="var(--nielsen-brand-light)"/>
                  <path
                    d="M20 20H44M20 32H44M20 44H36"
                    stroke="var(--nielsen-brand-secondary)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h3 className="placeholder-title">Power BI Embedded (Demo)</h3>
              <p className="placeholder-description">
                This is a placeholder for the Power BI embedded dashboard.
                In production, this would display the actual Power BI report.
              </p>
              <div className="placeholder-meta">
                <div className="meta-item">
                  <span className="meta-label">Metric Type:</span>
                  <span className="meta-value">{report.metric_type}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Channels:</span>
                  <span className="meta-value">{report.channels.join(', ')}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Territories:</span>
                  <span className="meta-value">{report.territories.join(', ')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardModal
