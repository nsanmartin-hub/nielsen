import { useNavigate, useLocation } from 'react-router-dom'
import { useSearch } from '../../contexts/SearchContext'
import { useTickets } from '../../contexts/TicketsContext'
import './Header.css'

const Header = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { searchText, setSearchText } = useSearch()
  const { totalTickets, openTickets, resolvedTickets } = useTickets()

  const navItems = [
    { path: '/store-map', label: 'Stores' },
    { path: '/reports', label: 'Reports' },
    { path: '/data-sharing', label: 'Data Sharing' },
  ]

  const isActive = (path: string) => {
    if (path === '/store-map') {
      return location.pathname === '/store-map' || location.pathname.startsWith('/stores')
    }
    return location.pathname === path || location.pathname.startsWith(path + '/')
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // Si no estamos en Reports, navegar allí
    if (location.pathname !== '/reports') {
      navigate('/reports?year=2026&month=february')
    }
  }

  return (
    <header className="header">
      <div className="header-left">
        <div className="header-logo">
          <div className="logo-icon-small">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z" fill="currentColor"/>
            </svg>
          </div>
          <span className="header-title">POS Reporting Portal</span>
        </div>
        <nav className="header-nav">
          {navItems.map((item) => (
            <button
              key={item.path}
              className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
              onClick={() => navigate(item.path)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
      <div className="header-right">
        <button className="tickets-btn" onClick={() => navigate('/tickets')}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm4 18H6V4h7v5h5v11z" fill="currentColor"/>
            <path d="M8 15h8v2H8zm0-3h8v2H8zm0-3h5v2H8z" fill="currentColor"/>
          </svg>
          <span className="tickets-btn-text">Tickets</span>
          {totalTickets > 0 && (
            <div className="tickets-counters">
              <span className="ticket-counter ticket-counter-total" title="Total">
                {totalTickets}
              </span>
              <span className="ticket-counter ticket-counter-open" title="Open">
                {openTickets}
              </span>
              <span className="ticket-counter ticket-counter-resolved" title="Resolved">
                {resolvedTickets}
              </span>
            </div>
          )}
        </button>
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Search reports..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="search-input"
          />
        </form>
        <div className="user-avatar">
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

export default Header
