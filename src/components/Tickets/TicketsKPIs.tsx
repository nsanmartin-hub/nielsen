import { Ticket } from '../../data/ticketsData'
import './TicketsKPIs.css'

interface TicketsKPIsProps {
  tickets: Ticket[]
}

interface KPIData {
  icon: string
  value: string
  label: string
  bgColor: string
  iconColor: string
}

const TicketsKPIs = ({ tickets }: TicketsKPIsProps) => {
  // Calculate KPIs
  const totalOpen = tickets.filter(t => t.status !== 'Completed').length
  const completedTickets = tickets.filter(t => t.status === 'Completed')
  const slaFulfillment = completedTickets.length > 0 ? 100 : 100
  const now = new Date()
  const atRisk = tickets.filter(t => {
    if (t.status === 'Completed') return false
    const due = new Date(t.sla_due_at)
    const hoursUntilDue = (due.getTime() - now.getTime()) / (1000 * 60 * 60)
    return hoursUntilDue <= 24
  }).length
  const recentAlerts = tickets.filter(t => 
    t.priority === 'High' && (t.status === 'New' || t.status === 'In Progress')
  ).length

  const kpis: KPIData[] = [
    {
      icon: '⚡',
      value: String(totalOpen),
      label: 'Total Open Orders',
      bgColor: '#E6F0FA',
      iconColor: '#0057B8'
    },
    {
      icon: '⏰',
      value: `${slaFulfillment}%`,
      label: 'SLA Fulfillment',
      bgColor: '#E8F5E9',
      iconColor: '#28a745'
    },
    {
      icon: '⚠️',
      value: String(atRisk),
      label: 'At Risk Orders',
      bgColor: '#FFF8E1',
      iconColor: '#ffc107'
    },
    {
      icon: '🔔',
      value: String(recentAlerts),
      label: 'Recent Alerts',
      bgColor: '#FFEBEE',
      iconColor: '#dc3545'
    }
  ]

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '20px',
      marginBottom: '24px',
      width: '100%'
    }}>
      {kpis.map((kpi, index) => (
        <div
          key={index}
          style={{
            background: 'white',
            borderRadius: '12px',
            padding: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
            minHeight: '100px'
          }}
        >
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: kpi.bgColor,
            fontSize: '24px',
            flexShrink: 0
          }}>
            {kpi.icon}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{
              fontSize: '36px',
              fontWeight: 'bold',
              color: '#000000',
              lineHeight: '1.2',
              marginBottom: '4px',
              fontFamily: 'system-ui, -apple-system, sans-serif'
            }}>
              {kpi.value}
            </div>
            <div style={{
              fontSize: '13px',
              fontWeight: '500',
              color: '#666666',
              lineHeight: '1.3',
              fontFamily: 'system-ui, -apple-system, sans-serif'
            }}>
              {kpi.label}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default TicketsKPIs
