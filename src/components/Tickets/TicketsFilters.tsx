import { TicketPriority, TicketType } from '../../data/ticketsData'
import './TicketsFilters.css'

export interface TicketsFiltersState {
  type: string
  priority: string
}

interface TicketsFiltersProps {
  filters: TicketsFiltersState
  onChange: (filters: TicketsFiltersState) => void
  onReset: () => void
}

const TicketsFilters = ({ filters, onChange, onReset }: TicketsFiltersProps) => {
  const hasActiveFilters = filters.type !== 'all' || filters.priority !== 'all'

  const priorities: (TicketPriority | 'all')[] = ['all', 'High', 'Medium', 'Low']
  const ticketTypes: (TicketType | 'all')[] = ['all', 'Dashboard', 'Store', 'Otro']

  return (
    <div className="tickets-filters">
      <div className="filters-row">
        <div className="filter-group">
          <label className="filter-label" htmlFor="filter-type">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" fill="currentColor"/>
            </svg>
            Ticket Type
          </label>
          <select
            id="filter-type"
            className="filter-select"
            value={filters.type}
            onChange={(e) => onChange({ ...filters, type: e.target.value })}
          >
            <option value="all">All Types</option>
            {ticketTypes.slice(1).map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label" htmlFor="filter-priority">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 22h20L12 2z" fill="currentColor"/>
            </svg>
            Priority
          </label>
          <select
            id="filter-priority"
            className="filter-select"
            value={filters.priority}
            onChange={(e) => onChange({ ...filters, priority: e.target.value })}
          >
            <option value="all">All Priorities</option>
            {priorities.slice(1).map(priority => (
              <option key={priority} value={priority}>{priority}</option>
            ))}
          </select>
        </div>

        {hasActiveFilters && (
          <button className="reset-filters-btn" onClick={onReset}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" fill="currentColor"/>
            </svg>
            Clear Filters
          </button>
        )}
      </div>
    </div>
  )
}

export default TicketsFilters
