/**
 * Global Metal Hub — TypeScript Theme & Design Token Mirror
 * Matches `src/styles/tokens.css` so components, SVG graphics, and SEO
 * metadata share the exact updated official Global Metal Hub brand palette.
 */

export const BRAND_COLORS = {
  white: '#FFFFFF',
  lightGrey: '#F5F7FA',
  navy: '#001848',
  navySecondary: '#082358',
  navyHover: '#0A2866',
  navyDeep: '#001033',
  silver: '#A7A9AC',
  silverLight: '#D6DAE0',
  gold: '#D4A017',
  goldHover: '#C08F12',
  goldActive: '#A3780C',
  goldBright: '#E5B73B',
  goldInk: '#7A5706',
  goldSoft: '#FBF5E6',
  goldTint: '#F6EAD0',
  charcoal: '#1F2937',
  charcoalSecondary: '#4B5563',
} as const

export const PALETTE_DISTRIBUTION = {
  whiteAndLightGrey: '40%',
  gold: '25%',
  primaryNavy: '20%',
  metallicSilver: '10%',
  charcoal: '5%',
} as const

export const LAYOUT_DIMENSIONS = {
  containerMaxPx: 1280,
  containerWidePx: 1360,
  containerNarrowPx: 860,
  headerHeightDesktopPx: 88,
  headerHeightMobilePx: 72,
  topbarHeightPx: 36,
} as const

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
} as const

export type SectionSurface = 'white' | 'grey' | 'gold-soft' | 'navy'

export interface DesignSystemMeta {
  readonly colors: typeof BRAND_COLORS
  readonly distribution: typeof PALETTE_DISTRIBUTION
  readonly layout: typeof LAYOUT_DIMENSIONS
  readonly breakpoints: typeof BREAKPOINTS
}

export const GMH_DESIGN_SYSTEM: DesignSystemMeta = {
  colors: BRAND_COLORS,
  distribution: PALETTE_DISTRIBUTION,
  layout: LAYOUT_DIMENSIONS,
  breakpoints: BREAKPOINTS,
}
