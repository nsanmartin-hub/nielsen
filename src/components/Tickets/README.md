# Work Orders / Tickets Module

## Overview
This module implements a comprehensive ticket management system for tracking operational issues detected in dashboards, stores, and other areas. The module features a Kanban-style board, priority management, SLA tracking, and file attachments.

## Components

### Tickets (Main Component)
- **Path**: `src/components/Tickets/Tickets.tsx`
- **Description**: Main container component that orchestrates the entire tickets module
- **Features**:
  - State management for tickets
  - Filter management
  - New ticket creation
  - Toast notifications
  - Ticket click handling

### TicketsKPIs
- **Path**: `src/components/Tickets/TicketsKPIs.tsx`
- **Description**: Displays summary KPIs at the top of the page
- **Metrics**:
  - Total Open Orders
  - SLA Fulfillment %
  - At Risk Orders
  - Recent Alerts

### KanbanBoard
- **Path**: `src/components/Tickets/KanbanBoard.tsx`
- **Description**: Kanban-style board with columns for each ticket status
- **Columns**:
  - New
  - In Progress
  - Pending Verification
  - Completed
- **Features**:
  - Drag and drop support (UI only in DEMO)
  - Empty state handling
  - Ticket count per column

### TicketCard
- **Path**: `src/components/Tickets/TicketCard.tsx`
- **Description**: Individual ticket card component
- **Displays**:
  - Ticket ID and title
  - Priority badge (High/Medium/Low)
  - Ticket type (Dashboard/Tienda/Otro)
  - Related entity (dashboard or store)
  - Attachments count
  - Assignee
  - SLA time remaining with visual indicators

### NewTicketModal
- **Path**: `src/components/Tickets/NewTicketModal.tsx`
- **Description**: Modal form for creating new tickets
- **Fields**:
  - Ticket Type (Dashboard/Tienda/Otro)
  - Related Dashboard (conditional)
  - Related Store (conditional)
  - Title (required)
  - Priority (Low/Medium/High)
  - Description (required)
  - Attachments (optional, supports images and documents)

### TicketsFilters
- **Path**: `src/components/Tickets/TicketsFilters.tsx`
- **Description**: Filter panel for tickets
- **Filters**:
  - Región
  - Formato
  - Prioridad
- **Features**:
  - Clear filters button
  - Active filter indicators

## Data Model

### Ticket Type
```typescript
type TicketType = 'Dashboard' | 'Tienda' | 'Otro'
type TicketPriority = 'Low' | 'Medium' | 'High'
type TicketStatus = 'New' | 'In Progress' | 'Pending Verification' | 'Completed'

interface Ticket {
  id: string
  ticket_type: TicketType
  title: string
  description: string
  priority: TicketPriority
  status: TicketStatus
  related_dashboard?: string
  related_store?: string
  attachments: Attachment[]
  assignee: string
  sla_due_at: string
  created_at: string
}
```

## Usage

### Accessing the Module
The Tickets module is accessible via the "Tickets" button in the header, which navigates to `/tickets`.

### Creating a New Ticket
1. Click the "New Ticket" button in the Tickets page header
2. Select the ticket type (Dashboard, Tienda, or Otro)
3. Fill in required fields (Title, Description)
4. Optionally select related entity and add attachments
5. Click "Create Ticket"
6. Ticket appears in the "New" column of the Kanban board

### Filtering Tickets
Use the filter panel to filter tickets by:
- Region
- Format
- Priority

Click "Clear Filters" to reset all filters.

### SLA Indicators
- **Green**: More than 3 days remaining
- **Orange**: 1-3 days remaining
- **Red**: Less than 24 hours remaining
- **Red (bold)**: Overdue

## Demo Features
This is a DEMO implementation with the following characteristics:

1. **Mock Data**: All tickets are hardcoded in `src/data/ticketsData.ts`
2. **Local State**: Tickets are stored in component state (not persisted)
3. **File Attachments**: Files are stored as object URLs (not uploaded to server)
4. **Drag & Drop**: UI is ready but doesn't persist status changes
5. **Filters**: Only priority filter is functional (region/format for UI demonstration)

## Future Enhancements
- Backend integration for ticket persistence
- Real-time updates via WebSocket
- Advanced search functionality
- Ticket assignment workflow
- Email notifications
- Activity history/audit trail
- Bulk operations
- Export functionality
- Advanced reporting
