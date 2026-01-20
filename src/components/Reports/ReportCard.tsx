import { useState } from 'react'
import { Report } from '../../data/mockData'
import './ReportCard.css'

interface ReportCardProps {
  report: Report
  onOpenDashboard: () => void
  onDownload: () => void
}

const ReportCard = ({ report, onOpenDashboard, onDownload }: ReportCardProps) => {
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageError, setImageError] = useState(false)

  const getThumbnailColor = (metricType: string) => {
    switch (metricType) {
      case 'Coverage':
        return 'var(--nielsen-brand-primary)'
      case 'Cooler Mix':
        return 'var(--nielsen-neutrals-dark-gray)'
      case 'SOCI':
        return 'var(--nielsen-brand-secondary)'
      case 'SOVI':
        return 'var(--nielsen-accents-violet)'
      default:
        return 'var(--nielsen-brand-light)'
    }
  }

  const renderPlaceholder = () => (
    <div 
      className="thumbnail-placeholder"
      style={{ backgroundColor: getThumbnailColor(report.metric_type) }}
    >
      <div className="placeholder-icon">
        {report.metric_type === 'Coverage' && (
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
            <rect x="8" y="8" width="20" height="20" rx="2" stroke="white" strokeWidth="2" fill="none"/>
            <rect x="36" y="8" width="20" height="20" rx="2" stroke="white" strokeWidth="2" fill="none"/>
            <rect x="8" y="36" width="20" height="20" rx="2" stroke="white" strokeWidth="2" fill="none"/>
            <rect x="36" y="36" width="20" height="20" rx="2" stroke="white" strokeWidth="2" fill="none"/>
            <circle cx="48" cy="16" r="8" stroke="white" strokeWidth="2" fill="none"/>
            <path d="M44 16L46 18L52 12" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        )}
        {report.metric_type === 'Cooler Mix' && (
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
            <rect x="8" y="12" width="48" height="40" rx="2" stroke="white" strokeWidth="2" fill="none"/>
            <line x1="8" y1="24" x2="56" y2="24" stroke="white" strokeWidth="2"/>
            <line x1="8" y1="36" x2="56" y2="36" stroke="white" strokeWidth="2"/>
            <line x1="8" y1="48" x2="56" y2="48" stroke="white" strokeWidth="2"/>
            <text x="32" y="20" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">COLD</text>
          </svg>
        )}
        {report.metric_type === 'SOCI' && (
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
            <rect x="8" y="20" width="48" height="32" rx="2" stroke="white" strokeWidth="2" fill="none"/>
            <rect x="12" y="24" width="12" height="8" fill="white" opacity="0.8"/>
            <rect x="28" y="24" width="12" height="8" fill="white" opacity="0.6"/>
            <rect x="44" y="24" width="8" height="8" fill="white" opacity="0.4"/>
            <rect x="12" y="36" width="16" height="8" fill="white" opacity="0.8"/>
            <rect x="32" y="36" width="20" height="8" fill="white" opacity="0.6"/>
          </svg>
        )}
        {report.metric_type === 'SOVI' && (
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
            <rect x="8" y="8" width="20" height="20" rx="2" stroke="white" strokeWidth="2" fill="none"/>
            <rect x="36" y="8" width="20" height="20" rx="2" stroke="white" strokeWidth="2" fill="none"/>
            <rect x="8" y="36" width="20" height="20" rx="2" stroke="white" strokeWidth="2" fill="none"/>
            <rect x="36" y="36" width="20" height="20" rx="2" stroke="white" strokeWidth="2" fill="none"/>
            <circle cx="32" cy="32" r="12" stroke="white" strokeWidth="2" fill="none"/>
            <path d="M26 32L30 36L38 28" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        )}
      </div>
      <div className="placeholder-text">{report.metric_type}</div>
    </div>
  )

  // Si la URL es un placeholder externo o hay error, mostrar placeholder SVG
  const shouldShowPlaceholder = imageError || report.thumbnail.startsWith('https://via.placeholder.com')

  return (
    <div className="report-card">
      <div className="report-thumbnail">
        {shouldShowPlaceholder ? (
          renderPlaceholder()
        ) : (
          <>
            <img 
              src={report.thumbnail} 
              alt={report.title}
              onError={() => setImageError(true)}
              onLoad={() => setImageLoaded(true)}
              style={{ display: imageLoaded ? 'block' : 'none' }}
            />
            {!imageLoaded && !imageError && renderPlaceholder()}
          </>
        )}
      </div>
      <div className="report-content">
        <h3 className="report-title">{report.title}</h3>
        <p className="report-description">{report.description}</p>
        <div className="report-actions">
          <button className="open-dashboard-button" onClick={onOpenDashboard}>
            Open Dashboard
          </button>
          <button
            className={`download-button ${!report.has_download ? 'disabled' : ''}`}
            onClick={onDownload}
            disabled={!report.has_download}
            title={!report.has_download ? 'Download not available' : 'Download report'}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M10 13.3333V3.33333M10 13.3333L6.66667 10M10 13.3333L13.3333 10M3.33333 16.6667H16.6667"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

export default ReportCard
