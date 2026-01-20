/**
 * Hardcoded data for demo
 */

export type ReportStatus = 'DRAFT' | 'FINALIZED' | 'AUDITED';
export type Channel = 'Traditional' | 'Modern' | 'OnPremise';
export type Territory = 'Global' | 'North' | 'South' | 'Center';
export type MetricType = 'Coverage' | 'Cooler Mix' | 'SOCI' | 'SOVI';

export interface Report {
  id: string;
  title: string;
  description: string;
  metric_type: MetricType;
  channels: Channel[];
  territories: Territory[];
  status: ReportStatus;
  thumbnail: string;
  has_download: boolean;
  month: string;
  year: number;
}

export interface FiscalPeriod {
  year: number;
  label: string;
  isCurrent: boolean;
  isArchived: boolean;
  months: {
    name: string;
    label: string;
    isComingSoon: boolean;
  }[];
}

export const fiscalPeriods: FiscalPeriod[] = [
  {
    year: 2026,
    label: '2026 (Current)',
    isCurrent: true,
    isArchived: false,
    months: [
      { name: 'january', label: 'January', isComingSoon: false },
      { name: 'february', label: 'February', isComingSoon: false },
      { name: 'march', label: 'March (Coming Soon)', isComingSoon: true },
    ],
  },
  {
    year: 2025,
    label: '2025 (Archived)',
    isCurrent: false,
    isArchived: true,
    months: [
      { name: 'january', label: 'January', isComingSoon: false },
      { name: 'february', label: 'February', isComingSoon: false },
      { name: 'march', label: 'March', isComingSoon: false },
      { name: 'april', label: 'April', isComingSoon: false },
      { name: 'may', label: 'May', isComingSoon: false },
      { name: 'june', label: 'June', isComingSoon: false },
      { name: 'july', label: 'July', isComingSoon: false },
      { name: 'august', label: 'August', isComingSoon: false },
      { name: 'september', label: 'September', isComingSoon: false },
      { name: 'october', label: 'October', isComingSoon: false },
      { name: 'november', label: 'November', isComingSoon: false },
      { name: 'december', label: 'December', isComingSoon: false },
    ],
  },
  {
    year: 2024,
    label: '2024 (Archived)',
    isCurrent: false,
    isArchived: true,
    months: [
      { name: 'january', label: 'January', isComingSoon: false },
      { name: 'february', label: 'February', isComingSoon: false },
      { name: 'march', label: 'March', isComingSoon: false },
      { name: 'april', label: 'April', isComingSoon: false },
      { name: 'may', label: 'May', isComingSoon: false },
      { name: 'june', label: 'June', isComingSoon: false },
      { name: 'july', label: 'July', isComingSoon: false },
      { name: 'august', label: 'August', isComingSoon: false },
      { name: 'september', label: 'September', isComingSoon: false },
      { name: 'october', label: 'October', isComingSoon: false },
      { name: 'november', label: 'November', isComingSoon: false },
      { name: 'december', label: 'December', isComingSoon: false },
    ],
  },
];

export const reports: Report[] = [
  // February 2026 Reports
  {
    id: 'feb-2026-coverage',
    title: 'Product Coverage',
    description: 'Product coverage analysis by channel and territory. Evaluates product presence and distribution at points of sale.',
    metric_type: 'Coverage',
    channels: ['Traditional', 'Modern', 'OnPremise'],
    territories: ['Global', 'North', 'South', 'Center'],
    status: 'FINALIZED',
    thumbnail: 'https://via.placeholder.com/300x200/003A8F/FFFFFF?text=Cobertura+de+Productos', // Icono de cajas con lupa
    has_download: true,
    month: 'february',
    year: 2026,
  },
  {
    id: 'feb-2026-cooler-mix',
    title: 'Cooler Mix',
    description: 'Cooler distribution by type and location. Analysis of refrigeration equipment presence across different channels.',
    metric_type: 'Cooler Mix',
    channels: ['Traditional', 'Modern', 'OnPremise'],
    territories: ['Global', 'North', 'South'],
    status: 'FINALIZED',
    thumbnail: 'https://via.placeholder.com/300x200/2E2E2E/E6F0FA?text=Mix+de+Enfriadores', // Refrigerador negro con "COLD DRINKS"
    has_download: true,
    month: 'february',
    year: 2026,
  },
  {
    id: 'feb-2026-soci',
    title: 'SOCI - Share of Cold Inventory',
    description: 'Cold inventory share analysis. Evaluates product presence in refrigeration equipment.',
    metric_type: 'SOCI',
    channels: ['Traditional', 'Modern', 'OnPremise'],
    territories: ['Global', 'North', 'South', 'Center'],
    status: 'FINALIZED',
    thumbnail: 'https://via.placeholder.com/300x200/0057B8/FFFFFF?text=SOCI', // Mostrador con refrigerador integrado
    has_download: true,
    month: 'february',
    year: 2026,
  },
  {
    id: 'feb-2026-sovi',
    title: 'SOVI - Share of Visual Inventory',
    description: 'Visual inventory share analysis. Evaluates product presence and visibility at points of sale.',
    metric_type: 'SOVI',
    channels: ['Traditional', 'Modern'],
    territories: ['Global', 'North', 'South'],
    status: 'AUDITED',
    thumbnail: 'https://via.placeholder.com/300x200/6A1B9A/FFFFFF?text=SOVI', // Tienda de cosméticos/retail
    has_download: true,
    month: 'february',
    year: 2026,
  },
  // January 2026 Reports
  {
    id: 'jan-2026-coverage',
    title: 'Product Coverage',
    description: 'Product coverage analysis by channel and territory. Evaluates product presence and distribution at points of sale.',
    metric_type: 'Coverage',
    channels: ['Traditional', 'Modern'],
    territories: ['Global', 'North'],
    status: 'FINALIZED',
    thumbnail: 'https://via.placeholder.com/300x200/003A8F/FFFFFF?text=Cobertura+de+Productos',
    has_download: true,
    month: 'january',
    year: 2026,
  },
  {
    id: 'jan-2026-cooler-mix',
    title: 'Cooler Mix',
    description: 'Cooler distribution by type and location. Analysis of refrigeration equipment presence across different channels.',
    metric_type: 'Cooler Mix',
    channels: ['Traditional', 'OnPremise'],
    territories: ['South', 'Center'],
    status: 'DRAFT',
    thumbnail: 'https://via.placeholder.com/300x200/2E2E2E/E6F0FA?text=Mix+de+Enfriadores',
    has_download: true,
    month: 'january',
    year: 2026,
  },
  {
    id: 'jan-2026-soci',
    title: 'SOCI - Share of Cold Inventory',
    description: 'Cold inventory share analysis. Evaluates product presence in refrigeration equipment.',
    metric_type: 'SOCI',
    channels: ['Modern', 'OnPremise'],
    territories: ['Global'],
    status: 'FINALIZED',
    thumbnail: 'https://via.placeholder.com/300x200/0057B8/FFFFFF?text=SOCI',
    has_download: true,
    month: 'january',
    year: 2026,
  },
  {
    id: 'jan-2026-sovi',
    title: 'SOVI - Share of Visual Inventory',
    description: 'Visual inventory share analysis. Evaluates product presence and visibility at points of sale.',
    metric_type: 'SOVI',
    channels: ['Traditional', 'Modern'],
    territories: ['North', 'South'],
    status: 'FINALIZED',
    thumbnail: 'https://via.placeholder.com/300x200/6A1B9A/FFFFFF?text=SOVI',
    has_download: false,
    month: 'january',
    year: 2026,
  },
];

export const channels: Channel[] = ['Traditional', 'Modern', 'OnPremise'];
export const territories: Territory[] = ['Global', 'North', 'South', 'Center'];
export const reportStatuses: ReportStatus[] = ['DRAFT', 'FINALIZED', 'AUDITED'];
