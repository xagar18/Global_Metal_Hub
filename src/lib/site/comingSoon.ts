/**
 * Global Metal Hub — Coming Soon Mode Configuration Helpers
 *
 * Keeps the Coming Soon page disabled by default so visitors go directly to
 * the main website. To enable it explicitly:
 *   1. Set `comingSoon.enabled: true` in `src/data/site-config/site-config.json`, OR
 *   2. Set Netlify environment variable `VITE_COMING_SOON_ENABLED=true`.
 */

import { getSiteConfig } from '../catalog/queries.ts'

export const COMING_SOON_BYPASS_STORAGE_KEY = 'gmh:coming-soon-bypass'
export const DEFAULT_COMING_SOON_ROUTE = '/coming-soon'

function parseBooleanFlag(value: unknown): boolean | null {
  if (typeof value === 'boolean') return value
  if (typeof value !== 'string') return null
  const normalized = value.trim().toLowerCase()
  if (normalized === 'true' || normalized === '1' || normalized === 'yes') {
    return true
  }
  if (normalized === 'false' || normalized === '0' || normalized === 'no') {
    return false
  }
  return null
}

/**
 * Returns true ONLY when the Coming Soon page has been explicitly enabled via
 * `VITE_COMING_SOON_ENABLED` or `site-config.json -> comingSoon.enabled`.
 */
export function isComingSoonEnabled(): boolean {
  const envValue =
    typeof import.meta !== 'undefined' && typeof import.meta.env !== 'undefined'
      ? (import.meta.env.VITE_COMING_SOON_ENABLED as unknown)
      : undefined

  const envOverride = parseBooleanFlag(envValue)
  if (envOverride !== null) {
    return envOverride
  }

  return getSiteConfig().comingSoon?.enabled === true
}

/**
 * Returns the dedicated route where the Coming Soon page always remains
 * accessible (defaults to `/coming-soon`).
 */
export function getComingSoonRoutePath(): string {
  return getSiteConfig().comingSoon?.routePath || DEFAULT_COMING_SOON_ROUTE
}
