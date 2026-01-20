import { useState } from 'react'
import { Ticket, TicketStatus } from '../../data/ticketsData'
import TicketCard from './TicketCard'
import './KanbanBoard.css'

interface KanbanBoardProps {
  tickets: Ticket[]
  onTicketClick?: (ticket: Ticket) => void
  onUpdateTickets?: (updatedTicket: Ticket) => void
}

const KanbanBoard = ({ tickets, onTicketClick, onUpdateTickets }: KanbanBoardProps) => {
  const [draggedTicket, setDraggedTicket] = useState<Ticket | null>(null)
  const [dragOverColumn, setDragOverColumn] = useState<TicketStatus | null>(null)

  const columns: { status: TicketStatus; label: string; color: string }[] = [
    { status: 'New', label: 'New', color: '#0057B8' },
    { status: 'In Progress', label: 'In Progress', color: '#ffc107' },
    { status: 'Pending Verification', label: 'Pending Verification', color: '#f57c00' },
    { status: 'Completed', label: 'Completed', color: '#28a745' },
  ]

  const getTicketsByStatus = (status: TicketStatus) => {
    return tickets.filter(ticket => ticket.status === status)
  }

  const handleDragStart = (e: React.DragEvent, ticket: Ticket) => {
    setDraggedTicket(ticket)
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', ticket.id)
  }

  const handleDragOver = (e: React.DragEvent, status: TicketStatus) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    setDragOverColumn(status)
  }

  const handleDragLeave = () => {
    setDragOverColumn(null)
  }

  const handleDrop = (e: React.DragEvent, targetStatus: TicketStatus) => {
    e.preventDefault()
    setDragOverColumn(null)
    
    if (!draggedTicket || draggedTicket.status === targetStatus) {
      setDraggedTicket(null)
      return
    }

    // Update the dragged ticket's status
    const updatedTicket = { ...draggedTicket, status: targetStatus }

    // Call parent update handler with the updated ticket
    if (onUpdateTickets) {
      onUpdateTickets(updatedTicket)
    }

    setDraggedTicket(null)
  }

  const handleDragEnd = () => {
    setDraggedTicket(null)
    setDragOverColumn(null)
  }

  return (
    <div className="kanban-board">
      {columns.map(column => {
        const columnTickets = getTicketsByStatus(column.status)
        const isDragOver = dragOverColumn === column.status
        return (
          <div
            key={column.status}
            className={`kanban-column ${isDragOver ? 'drag-over' : ''}`}
            onDragOver={(e) => handleDragOver(e, column.status)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, column.status)}
          >
            <div className="kanban-column-header" style={{ borderTopColor: column.color }}>
              <div className="column-title">
                <span className="column-label">{column.label}</span>
                <span className="column-count">{columnTickets.length}</span>
              </div>
            </div>
            <div className="kanban-column-content">
              {columnTickets.length === 0 ? (
                <div className="kanban-empty">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" fill="currentColor" opacity="0.3"/>
                  </svg>
                  <p>No tickets</p>
                </div>
              ) : (
                columnTickets.map(ticket => {
                  const isDragging = draggedTicket?.id === ticket.id
                  return (
                    <div
                      key={ticket.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, ticket)}
                      onDragEnd={handleDragEnd}
                      className={isDragging ? 'dragging' : ''}
                    >
                      <TicketCard 
                        ticket={ticket} 
                        onClick={() => onTicketClick?.(ticket)}
                      />
                    </div>
                  )
                })
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default KanbanBoard
