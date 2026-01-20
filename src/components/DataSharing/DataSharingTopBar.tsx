import { useNavigate } from 'react-router-dom'
import './DataSharingTopBar.css'

const DataSharingTopBar = () => {
  const navigate = useNavigate()

  return (
    <header className="data-sharing-topbar">
      <div className="topbar-left">
        <div className="topbar-logo">
          <div className="logo-icon-small">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z" fill="currentColor"/>
            </svg>
          </div>
          <span className="topbar-title">POS Reporting Portal</span>
        </div>
        <nav className="topbar-breadcrumb">
          <button className="breadcrumb-item" onClick={() => navigate('/dashboard')}>
            Home
          </button>
          <span className="breadcrumb-separator">›</span>
          <span className="breadcrumb-item current">Community & Training Center</span>
        </nav>
      </div>
      <div className="topbar-right">
        <button className="topbar-icon-button" title="Notifications">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
        </button>
        <button className="topbar-icon-button" title="Help">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
        </button>
        <div className="topbar-avatar">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z"
              fill="currentColor"
            />
            <path
              d="M12.0002 14.5C6.99016 14.5 2.91016 17.86 2.91016 22C2.91016 22.28 3.13016 22.5 3.41016 22.5H20.5902C20.8702 22.5 21.0902 22.28 21.0902 22C21.0902 17.86 17.0102 14.5 12.0002 14.5Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </div>
    </header>
  )
}

export default DataSharingTopBar
