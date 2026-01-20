import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../Header/Header'
import './SOCIDetail.css'

const SOCIDetail = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('channel-overview')
  const [isLoading, setIsLoading] = useState(true)
  const [isKpiExpanded, setIsKpiExpanded] = useState(true)

  useEffect(() => {
    // Simular carga de 1 segundo
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  const tabs = [
    { id: 'channel-overview', label: 'Channel Overview' },
    { id: 'territory-performance', label: 'Territory Performance' },
    { id: 'category-analysis', label: 'Category Analysis' },
  ]

  const breadcrumbs = [
    { label: 'Reports', path: '/reports' },
    { label: 'SOCI – Share of Cold Inventory', path: '/reports/soci' },
  ]

  return (
    <div className="soci-detail-page">
      <Header />
      
      {/* Breadcrumbs & Header Section */}
      <div className="soci-top-section">
        <div className="soci-container">
          <nav className="soci-breadcrumb">
            {breadcrumbs.map((crumb, index) => (
              <span key={crumb.path}>
                <span 
                  className="breadcrumb-item" 
                  onClick={() => navigate(crumb.path)}
                >
                  {crumb.label}
                </span>
                {index < breadcrumbs.length - 1 && (
                  <span className="breadcrumb-separator">/</span>
                )}
              </span>
            ))}
          </nav>

          <div className="soci-header-main">
            <div className="soci-title-group">
              <h1 className="soci-title">SOCI – Share of Cold Inventory</h1>
              <p className="soci-subtitle">
                Execution indicator based on cooler and cold shelf control
              </p>
            </div>
            
            <div className="soci-actions">
              <button className="soci-action-btn secondary" disabled>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>
                </svg>
                Export
              </button>
              <button className="soci-action-btn primary" onClick={() => window.print()}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 6 2 18 2 18 9"></polyline>
                  <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
                  <rect x="6" y="14" width="12" height="8"></rect>
                </svg>
                Print Report
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Control Bar - Filters & Tabs */}
      <div className="soci-controls-bar">
        <div className="soci-container">
          <div className="soci-controls-content">
            <div className="soci-tabs-pills">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  className={`soci-tab-pill ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => {
                    setIsLoading(true)
                    setActiveTab(tab.id)
                    setTimeout(() => setIsLoading(false), 800)
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="soci-filters-mock">
              <div className="mock-filter">
                <span className="filter-label">Period:</span>
                <span className="filter-value">Last 52 Weeks <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg></span>
              </div>
              <div className="mock-filter">
                <span className="filter-label">Market:</span>
                <span className="filter-value">National <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg></span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="soci-content-container">
        <div className="soci-container soci-layout-grid">
          {/* Power BI Placeholder */}
          <div className="soci-main-area">
            <div className="powerbi-wrapper">
              <div className="powerbi-placeholder">
                {isLoading ? (
                  <div className="powerbi-overlay">
                    <div className="powerbi-spinner-container">
                      <div className="nielsen-spinner"></div>
                      <div className="powerbi-text">
                        <h3>Loading Dashboard</h3>
                        <p>Updating {tabs.find(t => t.id === activeTab)?.label}...</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <img 
                    src="/images/dash_dummy.png" 
                    alt="SOCI Dashboard" 
                    className="powerbi-image"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.style.display = 'none'
                      setIsLoading(true)
                    }}
                  />
                )}
              </div>
              
              {/* Dashboard Status Bar */}
              {!isLoading && (
                <div className="dashboard-status-bar">
                  <div className="status-item">
                    <span className="status-dot online"></span>
                    Live Connection
                  </div>
                  <div className="status-item">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                    </svg>
                    Updated: Today, 08:45 AM
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar - Metric Glossary */}
          <aside className="soci-sidebar">
            <div className="metric-glossary">
              <div className="glossary-header">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>
                </svg>
                <h2 className="glossary-title">Metric Glossary</h2>
              </div>
              
              <div className="kpi-section">
                <button 
                  className="kpi-header"
                  onClick={() => setIsKpiExpanded(!isKpiExpanded)}
                  aria-expanded={isKpiExpanded}
                >
                  <div className="kpi-header-left">
                    <span className="kpi-badge">KPI</span>
                    <span className="kpi-name">SOCI</span>
                  </div>
                  <svg 
                    className={`kpi-expand-icon ${isKpiExpanded ? 'expanded' : ''}`}
                    width="18" 
                    height="18" 
                    viewBox="0 0 24 24" 
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M6 9l6 6 6-6"/>
                  </svg>
                </button>
                
                <div className={`kpi-content ${isKpiExpanded ? 'expanded' : 'collapsed'}`}>
                  <div className="kpi-field">
                    <label className="kpi-field-label">Definition</label>
                    <p className="kpi-field-value">
                      Measures the manufacturer's share of total cold inventory
                      available at the point of sale.
                    </p>
                  </div>

                  <div className="kpi-field">
                    <label className="kpi-field-label">Calculation Formula</label>
                    <div className="kpi-formula-card">
                      <div className="formula-math">
                        <div className="formula-num">Manufacturer Coolers</div>
                        <div className="formula-line"></div>
                        <div className="formula-den">(Manufacturer + Store) Coolers</div>
                      </div>
                    </div>
                  </div>

                  <div className="kpi-groups">
                    <div className="kpi-group">
                      <label className="kpi-field-label includes-label">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                        Includes
                      </label>
                      <ul className="kpi-list simple">
                        <li>Manufacturer coolers</li>
                        <li>Competitor coolers</li>
                        <li>Chain coolers</li>
                        <li>Cold shelf</li>
                      </ul>
                    </div>

                    <div className="kpi-group">
                      <label className="kpi-field-label excludes-label">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                        </svg>
                        Excludes
                      </label>
                      <ul className="kpi-list simple">
                        <li>Ambient shelf</li>
                        <li>Special displays</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="glossary-footer">
                <p>Need more help? <a href="#">View Documentation</a></p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Footer */}
      <footer className="soci-footer-modern">
        <div className="soci-container footer-flex">
          <div className="footer-info">
            <span className="footer-tag">DEMO MODE</span>
            <span className="footer-text">Data updated: Jan 20, 2026</span>
          </div>
          <div className="footer-copyright">
            © 2026 NielsenIQ. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}

export default SOCIDetail
