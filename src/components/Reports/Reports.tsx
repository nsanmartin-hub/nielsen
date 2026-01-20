import { useState, useMemo } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { useSearch } from '../../contexts/SearchContext'
import { reports, channels, territories, Report } from '../../data/mockData'
import ReportCard from './ReportCard'
import DashboardModal from './DashboardModal'
import ComingSoonModal from './ComingSoonModal'
import './Reports.css'

const Reports = () => {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const selectedYear = parseInt(searchParams.get('year') || '2026')
  const selectedMonth = searchParams.get('month') || 'february'
  const { searchText } = useSearch()
  
  const [filterChannel, setFilterChannel] = useState<string>('All Channels')
  const [filterTerritory, setFilterTerritory] = useState<string>('Global View')
  const [selectedReport, setSelectedReport] = useState<Report | null>(null)
  const [comingSoonReport, setComingSoonReport] = useState<Report | null>(null)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')

  // Obtener reportes del mes seleccionado
  const monthReports = useMemo(() => {
    return reports.filter(
      (r) => r.year === selectedYear && r.month === selectedMonth
    )
  }, [selectedYear, selectedMonth])

  // Aplicar filtros y búsqueda
  const filteredReports = useMemo(() => {
    let filtered = [...monthReports]

    // Filtro por canal
    if (filterChannel !== 'All Channels') {
      filtered = filtered.filter((r) => r.channels.includes(filterChannel as any))
    }

    // Filtro por territorio
    if (filterTerritory !== 'Global View') {
      filtered = filtered.filter((r) => r.territories.includes(filterTerritory as any))
    }

    // Búsqueda por texto
    if (searchText.trim()) {
      const searchLower = searchText.toLowerCase()
      filtered = filtered.filter(
        (r) =>
          r.title.toLowerCase().includes(searchLower) ||
          r.description.toLowerCase().includes(searchLower)
      )
    }

    return filtered
  }, [monthReports, filterChannel, filterTerritory, searchText])

  const handleRefresh = async () => {
    setIsRefreshing(true)
    // Simular refresh
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsRefreshing(false)
  }

  const handleOpenDashboard = (report: Report) => {
    // Todas las tarjetas redirigen a /reports/soci
    navigate('/reports/soci')
  }

  const handleDownload = (report: Report) => {
    if (!report.has_download) return
    
    // Simular descarga
    setToastMessage(`Download started: ${report.title}`)
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
  }

  const monthNames: Record<string, string> = {
    january: 'January',
    february: 'February',
    march: 'March',
    april: 'April',
    may: 'May',
    june: 'June',
    july: 'July',
    august: 'August',
    september: 'September',
    october: 'October',
    november: 'November',
    december: 'December',
  }

  const monthLabel = monthNames[selectedMonth] || selectedMonth

  return (
    <div className="reports-page">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <span>Home</span>
        <span className="breadcrumb-separator">/</span>
        <span>{selectedYear}</span>
        <span className="breadcrumb-separator">/</span>
        <span>{monthLabel}</span>
      </div>

      {/* Header Section */}
      <div className="reports-header">
        <div className="reports-title-section">
          <h1 className="reports-title">Monthly Closing Reports</h1>
          <p className="reports-description">
            Review POS performance and financial close data for {monthLabel} {selectedYear}.
          </p>
        </div>
        <button
          className="refresh-button"
          onClick={handleRefresh}
          disabled={isRefreshing}
        >
          {isRefreshing ? (
            <>
              <svg className="spinner" width="16" height="16" viewBox="0 0 16 16">
                <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="43.98" strokeDashoffset="10.99">
                  <animate attributeName="stroke-dasharray" values="0 43.98;21.99 21.99;0 43.98" dur="1.5s" repeatCount="indefinite"/>
                  <animate attributeName="stroke-dashoffset" values="0;-21.99;-43.98" dur="1.5s" repeatCount="indefinite"/>
                </circle>
              </svg>
              Refreshing...
            </>
          ) : (
            <>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M8 2V8M8 2L6 4M8 2L10 4M14 8C14 11.3137 11.3137 14 8 14M14 8L12 10M14 8L12 6M2 8C2 4.68629 4.68629 2 8 2M2 8L4 6M2 8L4 10"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Refresh Data
            </>
          )}
        </button>
      </div>

      {/* Filters */}
      <div className="reports-filters">
        <div className="filter-group">
          <label className="filter-label">CHANNEL</label>
          <select
            className="filter-select"
            value={filterChannel}
            onChange={(e) => setFilterChannel(e.target.value)}
          >
            <option>All Channels</option>
            {channels.map((ch) => (
              <option key={ch} value={ch}>
                {ch}
              </option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <label className="filter-label">TERRITORY</label>
          <select
            className="filter-select"
            value={filterTerritory}
            onChange={(e) => setFilterTerritory(e.target.value)}
          >
            <option>Global View</option>
            {territories.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Reports Grid */}
      {filteredReports.length > 0 ? (
        <div className="reports-grid">
          {filteredReports.map((report) => (
            <ReportCard
              key={report.id}
              report={report}
              onOpenDashboard={() => handleOpenDashboard(report)}
              onDownload={() => handleDownload(report)}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p className="empty-state-text">
            {monthReports.length === 0
              ? `No reports available for ${monthLabel} ${selectedYear}.`
              : 'No reports match your filters.'}
          </p>
        </div>
      )}

      {/* Coming Soon Modal */}
      {comingSoonReport && (
        <ComingSoonModal
          report={comingSoonReport}
          onClose={() => setComingSoonReport(null)}
        />
      )}

      {/* Toast Notification */}
      {showToast && (
        <div className="toast">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M10 18.3333C14.6024 18.3333 18.3333 14.6024 18.3333 9.99999C18.3333 5.39762 14.6024 1.66666 10 1.66666C5.39763 1.66666 1.66667 5.39762 1.66667 9.99999C1.66667 14.6024 5.39763 18.3333 10 18.3333Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M10 6.66666V10M10 13.3333H10.0083"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {toastMessage}
        </div>
      )}
    </div>
  )
}

export default Reports
