/**
 * Global Metal Hub — Coming Soon Mode Configuration Helpers
 *
 * Production vs. Localhost Behaviour:
 * - When `comingSoon.enabled: true` in `src/data/site-config/site-config.json`
 *   (or `VITE_COMING_SOON_ENABLED=true`), production hosts (e.g., gmhmetal.com)
 *   and build-time SSG prerendered `/` serve the Coming Soon page.
 * - On local development/preview hosts (`localhost`, `127.0.0.1`, `[::1]`,
 *   `0.0.0.0`, `*.localhost`), `/` automatically shows the full main website
 *   for local inspection and development (append `?preview=coming-soon` or
 *   visit `/coming-soon` anytime to inspect the Coming Soon page locally).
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
 * Returns true when running on a local loopback / localhost hostname
 * (used so local dev & preview show the original full website at `/`
 * while production hosts like gmhmetal.com show Coming Soon).
 */
export function isLocalhostHostname(hostname: string): boolean {
  const normalized = hostname.trim().toLowerCase()
  return (
    normalized === 'localhost' ||
    normalized === '127.0.0.1' ||
    normalized === '0.0.0.0' ||
    normalized === '::1' ||
    normalized === '[::1]' ||
    normalized.endsWith('.localhost')
  )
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
