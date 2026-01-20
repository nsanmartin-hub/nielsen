/**
 * Hardcoded data for Work Orders / Tickets module (DEMO)
 */

export type TicketType = 'Dashboard' | 'Store' | 'Otro';
export type TicketPriority = 'Low' | 'Medium' | 'High';
export type TicketStatus = 'New' | 'In Progress' | 'Pending Verification' | 'Completed';

export interface Attachment {
  id: string;
  filename: string;
  type: string;
  url: string;
}

export interface Ticket {
  id: string;
  ticket_type: TicketType;
  title: string;
  description: string;
  priority: TicketPriority;
  status: TicketStatus;
  related_dashboard?: string;
  related_store?: string;
  attachments: Attachment[];
  assignee: string;
  sla_due_at: string;
  created_at: string;
}

// Demo dashboards list for dropdown
export const dashboards = [
  { id: 'dashboard-soci', name: 'SOCI - Share of Cold Inventory' },
  { id: 'dashboard-sovi', name: 'SOVI - Share of Visual Inventory' },
  { id: 'dashboard-coverage', name: 'Product Coverage' },
  { id: 'dashboard-cooler', name: 'Cooler Mix Analysis' },
  { id: 'dashboard-kpis', name: 'KPIs Overview' },
];

// Demo stores list (basic version for dropdown)
export const ticketStores = [
  { id: 'store-001', name: 'Walmart Supercenter Polanco' },
  { id: 'store-002', name: 'Soriana Hipermercado Insurgentes' },
  { id: 'store-003', name: 'Chedraui Selecto Guadalajara' },
  { id: 'store-004', name: 'Oxxo Express Monterrey' },
  { id: 'store-005', name: '7-Eleven Centro' },
];

// Demo regions and formats for filters
export const regions = ['Norte', 'Sur', 'Centro', 'Occidente', 'Global'];
export const formats = ['Tradicional', 'Moderno', 'OnPremise', 'Conveniencia'];

// Mock tickets data
export const tickets: Ticket[] = [
  {
    id: 'WO-2026-001',
    ticket_type: 'Dashboard',
    title: 'SOCI Dashboard - Incorrect data for February',
    description: 'The SOCI dashboard is showing incorrect percentage values for the Modern channel in the North region. Expected values around 52%, but showing 38%.',
    priority: 'High',
    status: 'In Progress',
    related_dashboard: 'SOCI - Share of Cold Inventory',
    attachments: [
      {
        id: 'att-001',
        filename: 'dashboard_screenshot.png',
        type: 'image/png',
        url: '/images/dash_dummy.png',
      },
    ],
    assignee: 'Carlos Mendoza',
    sla_due_at: '2026-01-22T18:00:00Z',
    created_at: '2026-01-18T09:30:00Z',
  },
  {
    id: 'WO-2026-002',
    ticket_type: 'Store',
    title: 'Missing cooler photos at Walmart Polanco',
    description: 'Store audit completed but cooler section photos are missing from the gallery. Need to schedule re-visit or upload missing evidence.',
    priority: 'Medium',
    status: 'New',
    related_store: 'Walmart Supercenter Polanco',
    attachments: [],
    assignee: 'Ana García',
    sla_due_at: '2026-01-25T18:00:00Z',
    created_at: '2026-01-19T14:20:00Z',
  },
  {
    id: 'WO-2026-003',
    ticket_type: 'Otro',
    title: 'User access request for new team member',
    description: 'New regional manager needs access to all reports for the North region. Please create account and assign appropriate permissions.',
    priority: 'Low',
    status: 'Pending Verification',
    attachments: [],
    assignee: 'IT Support',
    sla_due_at: '2026-01-27T18:00:00Z',
    created_at: '2026-01-17T11:45:00Z',
  },
  {
    id: 'WO-2026-004',
    ticket_type: 'Store',
    title: 'KPI discrepancy at Soriana Insurgentes',
    description: 'Store showing coverage at 72% but manual count indicates it should be closer to 85%. Need data validation and possible recalculation.',
    priority: 'High',
    status: 'New',
    related_store: 'Soriana Hipermercado Insurgentes',
    attachments: [
      {
        id: 'att-002',
        filename: 'manual_count.xlsx',
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        url: '#',
      },
    ],
    assignee: 'Luis Ramírez',
    sla_due_at: '2026-01-21T18:00:00Z',
    created_at: '2026-01-19T16:00:00Z',
  },
  {
    id: 'WO-2026-005',
    ticket_type: 'Dashboard',
    title: 'Cooler Mix chart not loading',
    description: 'The Cooler Mix dashboard visualization is failing to render for OnPremise channel. Browser console shows data parsing error.',
    priority: 'Medium',
    status: 'In Progress',
    related_dashboard: 'Cooler Mix Analysis',
    attachments: [
      {
        id: 'att-003',
        filename: 'console_error.png',
        type: 'image/png',
        url: '/images/dash_dummy.png',
      },
    ],
    assignee: 'Carlos Mendoza',
    sla_due_at: '2026-01-24T18:00:00Z',
    created_at: '2026-01-18T08:15:00Z',
  },
  {
    id: 'WO-2026-006',
    ticket_type: 'Otro',
    title: 'Monthly report export format update',
    description: 'Request to include additional columns in the monthly Excel export: Territory, Channel, and Last Update timestamp.',
    priority: 'Low',
    status: 'New',
    attachments: [],
    assignee: 'Development Team',
    sla_due_at: '2026-02-01T18:00:00Z',
    created_at: '2026-01-20T10:30:00Z',
  },
  {
    id: 'WO-2026-007',
    ticket_type: 'Store',
    title: 'Store audit delayed - equipment failure',
    description: 'Scheduled audit for Chedraui Guadalajara postponed due to tablet malfunction. Need to reschedule and update system.',
    priority: 'Medium',
    status: 'Pending Verification',
    related_store: 'Chedraui Selecto Guadalajara',
    attachments: [],
    assignee: 'Ana García',
    sla_due_at: '2026-01-23T18:00:00Z',
    created_at: '2026-01-18T13:00:00Z',
  },
  {
    id: 'WO-2026-008',
    ticket_type: 'Dashboard',
    title: 'SOVI values validation needed',
    description: 'SOVI dashboard showing unusually high values (>95%) for Traditional channel in Centro region. Requires validation against source data.',
    priority: 'High',
    status: 'In Progress',
    related_dashboard: 'SOVI - Share of Visual Inventory',
    attachments: [],
    assignee: 'Luis Ramírez',
    sla_due_at: '2026-01-22T18:00:00Z',
    created_at: '2026-01-19T09:00:00Z',
  },
  {
    id: 'WO-2026-009',
    ticket_type: 'Store',
    title: 'New store onboarding - Oxxo Reforma',
    description: 'New store location needs to be added to the system with initial audit scheduled for next week.',
    priority: 'Medium',
    status: 'New',
    attachments: [],
    assignee: 'Operations Team',
    sla_due_at: '2026-01-26T18:00:00Z',
    created_at: '2026-01-20T08:00:00Z',
  },
  {
    id: 'WO-2025-156',
    ticket_type: 'Otro',
    title: 'Year-end report compilation completed',
    description: 'All 2025 reports have been compiled and archived. Documentation updated and stakeholders notified.',
    priority: 'Low',
    status: 'Completed',
    attachments: [
      {
        id: 'att-004',
        filename: '2025_summary.pdf',
        type: 'application/pdf',
        url: '#',
      },
    ],
    assignee: 'Project Manager',
    sla_due_at: '2025-12-31T18:00:00Z',
    created_at: '2025-12-15T10:00:00Z',
  },
];
