// ═══════════════════════════════════════════════════════
// TENDERBASE — TYPOGRAPHY SYSTEM
// ═══════════════════════════════════════════════════════

export const typography = {
  display: { fontSize: 28, fontWeight: '700' as const, lineHeight: 35, letterSpacing: -0.5 },
  h1: { fontSize: 24, fontWeight: '700' as const, lineHeight: 30, letterSpacing: -0.3 },
  h2: { fontSize: 20, fontWeight: '600' as const, lineHeight: 25 },
  h3: { fontSize: 17, fontWeight: '600' as const, lineHeight: 22 },
  section: { fontSize: 15, fontWeight: '600' as const, lineHeight: 22 },
  cardTitle: { fontSize: 15, fontWeight: '600' as const, lineHeight: 22 },
  body: { fontSize: 14, fontWeight: '400' as const, lineHeight: 22 },
  body2: { fontSize: 13, fontWeight: '400' as const, lineHeight: 20 },
  meta: { fontSize: 12, fontWeight: '400' as const, lineHeight: 18 },
  caption: { fontSize: 11, fontWeight: '400' as const, lineHeight: 18 },
  label: { fontSize: 11, fontWeight: '600' as const, lineHeight: 14, letterSpacing: 0.4 },
  button: { fontSize: 14, fontWeight: '600' as const, lineHeight: 20 },
} as const;

export type TypographyKey = keyof typeof typography;
