/**
 * Paleta de colores corporativa Nielsen
 * 
 * 🎯 Paleta base (corporativa)
 * 🎯 Neutros (estructura)
 * 🎯 Acentos (métricas y estados)
 */

export const nielsenColors = {
  // 🎯 Paleta base (corporativa)
  brand: {
    primary: '#003A8F',      // Azul principal - header, sidebar, títulos principales
    secondary: '#0057B8',    // Azul secundario - links activos, filtros seleccionados, botones primarios
    light: '#E6F0FA',        // Azul claro - fondos suaves, cards, hover states
  },

  // 🎯 Neutros (estructura)
  neutrals: {
    white: '#FFFFFF',        // Fondo principal
    lightGray: '#F4F6F8',    // Fondo de secciones
    mediumGray: '#C7CCD1',   // Bordes, separadores
    darkGray: '#2E2E2E',     // Texto principal
  },

  // 🎯 Acentos (métricas y estados)
  accents: {
    green: '#2E7D32',        // KPI positivo - crecimiento, cumplimiento, OK
    amber: '#F9A825',        // Warning - atención, riesgo medio
    red: '#C62828',          // Brecha - incumplimiento, alertas
    violet: '#6A1B9A',       // Highlights NIQ - foco analítico, diferenciación
  },
} as const;

export type NielsenColors = typeof nielsenColors;
