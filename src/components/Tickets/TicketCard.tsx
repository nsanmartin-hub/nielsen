import { Ticket } from '../../data/ticketsData'
import './TicketCard.css'

interface TicketCardProps {
  ticket: Ticket
  onClick?: () => void
}

const TicketCard = ({ ticket, onClick }: TicketCardProps) => {
  // Calculate time until SLA due
  const getTimeRemaining = (dueDate: string) => {
    const now = new Date()
    const due = new Date(dueDate)
    const diff = due.getTime() - now.getTime()
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const days = Math.floor(hours / 24)

    if (diff < 0) return { text: 'Overdue', className: 'overdue' }
    if (hours < 24) return { text: `${hours}h remaining`, className: 'urgent' }
    if (days < 3) return { text: `${days}d remaining`, className: 'warning' }
    return { text: `${days}d remaining`, className: 'normal' }
  }

  const timeRemaining = getTimeRemaining(ticket.sla_due_at)

  // Get priority badge class
  const getPriorityClass = (priority: string) => {
    switch (priority) {
      case 'High': return 'priority-high'
      case 'Medium': return 'priority-medium'
      case 'Low': return 'priority-low'
      default: return ''
    }
  }

  // Get ticket type icon
  const getTypeIcon = () => {
    switch (ticket.ticket_type) {
      case 'Dashboard':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" fill="currentColor"/>
          </svg>
        )
      case 'Store':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M20 4H4v2h16V4zm1 10v-2l-1-5H4l-1 5v2h1v6h10v-6h4v6h2v-6h1zm-9 4H6v-4h6v4z" fill="currentColor"/>
          </svg>
        )
      case 'Otro':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" fill="currentColor"/>
          </svg>
        )
    }
  }

  return (
    <div className="ticket-card" onClick={onClick}>
      <div className="ticket-card-header">
        <div className="ticket-id">{ticket.id}</div>
        <span className={`priority-badge ${getPriorityClass(ticket.priority)}`}>
          {ticket.priority}
        </span>
      </div>

      <div className="ticket-card-title">{ticket.title}</div>

      <div className="ticket-card-meta">
        <div className="ticket-type">
          <span className="type-icon">{getTypeIcon()}</span>
          <span className="type-text">{ticket.ticket_type}</span>
        </div>
        {(ticket.related_dashboard || ticket.related_store) && (
          <div className="ticket-relation">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M10.59 13.41c.41.39.41 1.03 0 1.42-.39.39-1.03.39-1.42 0a5.003 5.003 0 0 1 0-7.07l3.54-3.54a5.003 5.003 0 0 1 7.07 0 5.003 5.003 0 0 1 0 7.07l-1.49 1.49c.01-.82-.12-1.64-.4-2.42l.47-.48a2.982 2.982 0 0 0 0-4.24 2.982 2.982 0 0 0-4.24 0l-3.53 3.53a2.982 2.982 0 0 0 0 4.24zm2.82-4.24c.39-.39 1.03-.39 1.42 0a5.003 5.003 0 0 1 0 7.07l-3.54 3.54a5.003 5.003 0 0 1-7.07 0 5.003 5.003 0 0 1 0-7.07l1.49-1.49c-.01.82.12 1.64.4 2.43l-.47.47a2.982 2.982 0 0 0 0 4.24 2.982 2.982 0 0 0 4.24 0l3.53-3.53a2.982 2.982 0 0 0 0-4.24.973.973 0 0 1 0-1.42z" fill="currentColor"/>
            </svg>
            <span className="relation-text">
              {ticket.related_dashboard || ticket.related_store}
            </span>
          </div>
        )}
      </div>

      {ticket.attachments.length > 0 && (
        <div className="ticket-attachments">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M16.5 6v11.5c0 2.21-1.79 4-4 4s-4-1.79-4-4V5a2.5 2.5 0 0 1 5 0v10.5c0 .55-.45 1-1 1s-1-.45-1-1V6H10v9.5a2.5 2.5 0 0 0 5 0V5c0-2.21-1.79-4-4-4S7 2.79 7 5v12.5c0 3.04 2.46 5.5 5.5 5.5s5.5-2.46 5.5-5.5V6h-1.5z" fill="currentColor"/>
          </svg>
          <span>{ticket.attachments.length} attachment{ticket.attachments.length > 1 ? 's' : ''}</span>
        </div>
      )}

      <div className="ticket-card-footer">
        <div className="ticket-assignee">
          <div className="assignee-avatar">
            {ticket.assignee.split(' ').map(n => n[0]).join('').toUpperCase()}
          </div>
          <span className="assignee-name">{ticket.assignee}</span>
        </div>
        <div className={`ticket-sla ${timeRemaining.className}`}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
            <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <span>{timeRemaining.text}</span>
        </div>
      </div>
    </div>
  )
}

export default TicketCard
