import { useNavigate, useLocation } from 'react-router-dom'
import './StoreSidebar.css'

const StoreSidebar = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const menuItems = [
    { 
      path: '/store-map', 
      label: 'Store Map',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
          <circle cx="12" cy="10" r="3"/>
        </svg>
      )
    },
    { 
      path: '/audit-logs', 
      label: 'Audit Logs',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
          <line x1="16" y1="13" x2="8" y2="13"/>
          <line x1="16" y1="17" x2="8" y2="17"/>
        </svg>
      )
    },
  ]

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/')
  }

  return (
    <aside className="store-sidebar">
      <div className="store-sidebar-header">
        <h3 className="store-sidebar-title">Stores</h3>
        <p className="store-sidebar-subtitle">Management</p>
      </div>
      <nav className="store-sidebar-nav">
        {menuItems.map((item) => (
          <button
            key={item.path}
            className={`store-nav-item ${isActive(item.path) ? 'active' : ''}`}
            onClick={() => navigate(item.path)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div className="sidebar-stats">
          <div className="stat-item">
            <div className="stat-value">124</div>
            <div className="stat-label">Total Stores</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-value">98%</div>
            <div className="stat-label">Active</div>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default StoreSidebar
