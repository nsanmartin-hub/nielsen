import { useState, useEffect } from 'react'
import { tickets as initialTickets, Ticket } from '../../data/ticketsData'
import { useTickets } from '../../contexts/TicketsContext'
import TicketsKPIs from './TicketsKPIs'
import KanbanBoard from './KanbanBoard'
import NewTicketModal, { NewTicketData } from './NewTicketModal'
import TicketsFilters, { TicketsFiltersState } from './TicketsFilters'
import './Tickets.css'

const Tickets = () => {
  const { tickets: globalTickets, setTickets: setGlobalTickets } = useTickets()
  const [localTickets, setLocalTickets] = useState<Ticket[]>(initialTickets)
  const [initialized, setInitialized] = useState(false)

  useEffect(() => {
    // Initialize global tickets once on component mount
    if (!initialized) {
      setGlobalTickets(initialTickets)
      setInitialized(true)
    }
  }, [initialized, setGlobalTickets])

  useEffect(() => {
    // Sync local tickets with global tickets
    if (globalTickets.length > 0 && initialized) {
      setLocalTickets(globalTickets)
    }
  }, [globalTickets, initialized])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  
  const [filters, setFilters] = useState<TicketsFiltersState>({
    type: 'all',
    priority: 'all',
  })

  // Filter tickets based on selected filters
  const filteredTickets = localTickets.filter(ticket => {
    if (filters.type !== 'all' && ticket.ticket_type !== filters.type) {
      return false
    }
    if (filters.priority !== 'all' && ticket.priority !== filters.priority) {
      return false
    }
    return true
  })

  const handleCreateTicket = (ticketData: NewTicketData) => {
    // Create new ticket
    const newTicket: Ticket = {
      id: `WO-2026-${String(localTickets.length + 1).padStart(3, '0')}`,
      ticket_type: ticketData.ticket_type,
      title: ticketData.title,
      description: ticketData.description,
      priority: ticketData.priority,
      status: 'New',
      related_dashboard: ticketData.related_dashboard,
      related_store: ticketData.related_store,
      attachments: ticketData.attachments.map((file, index) => ({
        id: `att-${Date.now()}-${index}`,
        filename: file.name,
        type: file.type,
        url: URL.createObjectURL(file), // Demo: Create object URL
      })),
      assignee: 'Unassigned',
      sla_due_at: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days from now
      created_at: new Date().toISOString(),
    }

    const updatedTickets = [newTicket, ...localTickets]
    setLocalTickets(updatedTickets)
    setGlobalTickets(updatedTickets)
    setIsModalOpen(false)
    
    // Show success toast
    setToastMessage(`Ticket ${newTicket.id} created successfully!`)
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
  }

  const handleUpdateTickets = (updatedTicket: Ticket) => {
    // Update the specific ticket in the local tickets array
    const updatedTicketsArray = localTickets.map(ticket => 
      ticket.id === updatedTicket.id ? updatedTicket : ticket
    )
    setLocalTickets(updatedTicketsArray)
    setGlobalTickets(updatedTicketsArray)
  }

  const handleResetFilters = () => {
    setFilters({
      type: 'all',
      priority: 'all',
    })
  }

  const handleTicketClick = (ticket: Ticket) => {
    // In a real app, this would open a ticket detail modal
    console.log('Clicked ticket:', ticket)
  }

  return (
    <div className="tickets-container">
      <div className="tickets-header">
        <div className="header-content">
          <h1 className="page-title">Work Orders / Tickets</h1>
          <button className="new-ticket-btn" onClick={() => setIsModalOpen(true)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" fill="currentColor"/>
            </svg>
            New Ticket
          </button>
        </div>
        <p className="page-description">
          Manage and track operational issues detected in dashboards, stores, and other areas
        </p>
      </div>

      <TicketsKPIs tickets={localTickets} />

      <TicketsFilters 
        filters={filters}
        onChange={setFilters}
        onReset={handleResetFilters}
      />

      <KanbanBoard 
        tickets={filteredTickets}
        onTicketClick={handleTicketClick}
        onUpdateTickets={handleUpdateTickets}
      />

      <NewTicketModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateTicket}
      />

      {showToast && (
        <div className="toast-notification">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" fill="currentColor"/>
          </svg>
          {toastMessage}
        </div>
      )}
    </div>
  )
}

export default Tickets
