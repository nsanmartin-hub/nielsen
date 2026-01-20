/**
 * Hardcoded store data for demo
 */

export type StoreTier = 'Gold' | 'Silver' | 'Bronze';

export interface StoreKPI {
  coverage_pct: number;
  cooler_mix: {
    propio: number;
    tienda: number;
    competencia: number;
  };
  soci_pct: number;
  sovi_pct: number;
}

export interface PhotoGroup {
  category: string;
  images: string[];
}

export interface Store {
  store_id: string;
  store_name: string;
  tier: StoreTier;
  rating: number;
  address_line: string;
  city: string;
  state: string;
  country: string;
  lat: number;
  lng: number;
  kpis: StoreKPI;
  photos: PhotoGroup[];
  last_audit_date: string;
}

export const stores: Store[] = [
  {
    store_id: 'store-001',
    store_name: 'Walmart Supercenter Polanco',
    tier: 'Gold',
    rating: 4.5,
    address_line: 'Av. Ejército Nacional Mexicano 769',
    city: 'Ciudad de México',
    state: 'CDMX',
    country: 'México',
    lat: 19.4326,
    lng: -99.1332,
    kpis: {
      coverage_pct: 85,
      cooler_mix: {
        propio: 45,
        tienda: 30,
        competencia: 25,
      },
      soci_pct: 52,
      sovi_pct: 48,
    },
    photos: [
      {
        category: 'Interior',
        images: ['/images/interior.png'],
      },
      {
        category: 'Shelf',
        images: ['/images/anaquel.png'],
      },
      {
        category: 'Cooler',
        images: ['/images/enfriador.png', '/images/enfriador.png'],
      },
    ],
    last_audit_date: '2026-02-15',
  },
  {
    store_id: 'store-002',
    store_name: 'Soriana Hipermercado Insurgentes',
    tier: 'Silver',
    rating: 4.2,
    address_line: 'Av. Insurgentes Sur 1647',
    city: 'Ciudad de México',
    state: 'CDMX',
    country: 'México',
    lat: 19.3556,
    lng: -99.1886,
    kpis: {
      coverage_pct: 72,
      cooler_mix: {
        propio: 35,
        tienda: 40,
        competencia: 25,
      },
      soci_pct: 38,
      sovi_pct: 42,
    },
    photos: [
      {
        category: 'Cooler',
        images: ['/images/enfriador.png'],
      },
      {
        category: 'Interior',
        images: ['/images/interior.png', '/images/interior.png'],
      },
    ],
    last_audit_date: '2026-02-10',
  },
  {
    store_id: 'store-003',
    store_name: 'Chedraui Selecto Guadalajara',
    tier: 'Gold',
    rating: 4.3,
    address_line: 'Av. López Mateos Sur 2077',
    city: 'Guadalajara',
    state: 'Jalisco',
    country: 'México',
    lat: 20.6597,
    lng: -103.3496,
    kpis: {
      coverage_pct: 78,
      cooler_mix: {
        propio: 40,
        tienda: 35,
        competencia: 25,
      },
      soci_pct: 41,
      sovi_pct: 36,
    },
    photos: [
      {
        category: 'Shelf',
        images: ['/images/anaquel.png', '/images/anaquel.png'],
      },
    ],
    last_audit_date: '2026-02-18',
  },
  {
    store_id: 'store-004',
    store_name: 'Oxxo Express Monterrey',
    tier: 'Bronze',
    rating: 3.8,
    address_line: 'Av. Constitución 1234',
    city: 'Monterrey',
    state: 'Nuevo León',
    country: 'México',
    lat: 25.6866,
    lng: -100.3161,
    kpis: {
      coverage_pct: 65,
      cooler_mix: {
        propio: 25,
        tienda: 50,
        competencia: 25,
      },
      soci_pct: 28,
      sovi_pct: 32,
    },
    photos: [],
    last_audit_date: '2026-01-28',
  },
];

export const photoLabels = [
  'Cooler',
  'Shelf',
  'Display',
  'Facade',
  'Interior',
  'Products',
];
