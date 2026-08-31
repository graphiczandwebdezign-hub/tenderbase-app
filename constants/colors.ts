// ═══════════════════════════════════════════════════════
// TENDERBASE — COLOR SYSTEM
// ═══════════════════════════════════════════════════════

export const lightColors = {
  ink: '#0B1220',
  navy: '#111827',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  surface2: '#F1F5F9',
  border: '#E2E8F0',
  muted: '#64748B',
  text: '#0F172A',
  primary: '#2563EB',
  primaryLight: '#DBEAFE',
  primaryDark: '#1D4ED8',
  success: '#16A34A',
  successLight: '#DCFCE7',
  warning: '#F59E0B',
  warningLight: '#FEF3C7',
  danger: '#EF4444',
  dangerLight: '#FEE2E2',
  info: '#0EA5E9',
  infoLight: '#E0F2FE',
} as const;

export const darkColors = {
  ink: '#F8FAFC',
  navy: '#111827',
  background: '#080D16',
  surface: '#111827',
  surface2: '#172033',
  border: '#263244',
  muted: '#94A3B8',
  text: '#F8FAFC',
  primary: '#3B82F6',
  primaryLight: '#1E3A5F',
  primaryDark: '#60A5FA',
  success: '#22C55E',
  successLight: '#14532D',
  warning: '#F59E0B',
  warningLight: '#78350F',
  danger: '#EF4444',
  dangerLight: '#7F1D1D',
  info: '#0EA5E9',
  infoLight: '#0C4A6E',
} as const;

export type ColorScheme = typeof lightColors;
