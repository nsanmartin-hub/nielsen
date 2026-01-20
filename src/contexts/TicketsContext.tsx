import { createContext, useContext, useState, ReactNode } from 'react'
import { Ticket } from '../data/ticketsData'

interface TicketsContextType {
  tickets: Ticket[]
  setTickets: (tickets: Ticket[]) => void
  totalTickets: number
  openTickets: number
  resolvedTickets: number
}

const TicketsContext = createContext<TicketsContextType | undefined>(undefined)

export const TicketsProvider = ({ children }: { children: ReactNode }) => {
  const [tickets, setTickets] = useState<Ticket[]>([])

  const totalTickets = tickets.length
  const openTickets = tickets.filter(t => t.status !== 'Completed').length
  const resolvedTickets = tickets.filter(t => t.status === 'Completed').length

  return (
    <TicketsContext.Provider
      value={{
        tickets,
        setTickets,
        totalTickets,
        openTickets,
        resolvedTickets,
      }}
    >
      {children}
    </TicketsContext.Provider>
  )
}

export const useTickets = () => {
  const context = useContext(TicketsContext)
  if (context === undefined) {
    throw new Error('useTickets must be used within a TicketsProvider')
  }
  return context
}
