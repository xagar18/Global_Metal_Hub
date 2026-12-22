/**
 * Global Metal Hub — Typed Design System Constants
 * Mirrors `src/styles/tokens.css` so TypeScript components, JS media queries,
 * and future SEO/charting utilities stay locked to a single specification.
 */

export const BRAND_COLORS = {
  white: '#FFFFFF',
  lightGrey: '#F5F7FA',
  navy: '#001848',
  silver: '#A7A9AC',
  gold: '#D4A017',
  charcoal: '#1F2937',
} as const

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  xxl: 1440,
} as const

export const MEDIA_QUERIES = {
  mobile: `(max-width: ${BREAKPOINTS.sm - 1}px)`,
  tabletUp: `(min-width: ${BREAKPOINTS.sm}px)`,
  tabletMdUp: `(min-width: ${BREAKPOINTS.md}px)`,
  desktopUp: `(min-width: ${BREAKPOINTS.lg}px)`,
  desktopWideUp: `(min-width: ${BREAKPOINTS.xl}px)`,
  desktopUltraUp: `(min-width: ${BREAKPOINTS.xxl}px)`,
  reducedMotion: '(prefers-reduced-motion: reduce)',
} as const

export const CONTAINER_WIDTHS = {
  xs: 640,
  sm: 768,
  md: 1024,
  lg: 1200,
  xl: 1280,
  xxl: 1440,
} as const

export const Z_INDEX = {
  base: 0,
  sticky: 20,
  header: 40,
  dropdown: 50,
  backdrop: 60,
  drawer: 70,
  modal: 80,
  skipLink: 100,
} as const

export const MOTION_DURATION_MS = {
  instant: 80,
  fast: 150,
  normal: 220,
  slow: 320,
} as const

export type ButtonVariant = 'primary' | 'accent' | 'secondary' | 'ghost' | 'inverse'
export type ButtonSize = 'sm' | 'md' | 'lg'
export type BadgeVariant = 'neutral' | 'navy' | 'gold' | 'outline' | 'spec'
export type SectionSurface = 'white' | 'grey' | 'navy'
export type BreakpointKey = keyof typeof BREAKPOINTS
