import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const rootElement = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

const normalizePathname = (pathname: string): string => {
  if (pathname.length > 1 && pathname.endsWith('/')) {
    return pathname.slice(0, -1)
  }
  return pathname || '/'
}

const hasPrerenderedMarkup = Boolean(rootElement.firstElementChild)
const hasQueryParams = window.location.search.length > 1
const isStatic404Shell = rootElement.getAttribute('data-gmh-404') === 'true'
const canonicalHref = document
  .querySelector('link[rel="canonical"]')
  ?.getAttribute('href')
let prerenderedRoute: string | null = null
if (canonicalHref) {
  try {
    prerenderedRoute = new URL(canonicalHref, window.location.origin).pathname
  } catch {
    prerenderedRoute = null
  }
}
const matchesPrerenderedRoute =
  !prerenderedRoute ||
  normalizePathname(prerenderedRoute) ===
  normalizePathname(window.location.pathname)

// Hydrate canonical prerendered HTML cleanly; fall back to client render when
  // query strings (?form=, ?material=, ?grade=, ?topic=), SPA fallback shells
  // whose prerendered route differs from window.location.pathname, or dynamic
  // 404 routes produce route-specific markup that differs from the static HTML.
  if (
    hasPrerenderedMarkup &&
    !hasQueryParams &&
    !isStatic404Shell &&
    matchesPrerenderedRoute
  ) {
    hydrateRoot(rootElement, app)
  } else {
    createRoot(rootElement).render(app)
  }
