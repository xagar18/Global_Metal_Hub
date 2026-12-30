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

const hasPrerenderedMarkup = Boolean(rootElement.firstElementChild)
const hasQueryParams = window.location.search.length > 1
const isStatic404Shell = rootElement.getAttribute('data-gmh-404') === 'true'

// Hydrate canonical prerendered HTML cleanly; fall back to client render when
// query strings (?form=, ?material=, ?preview=) or dynamic 404 routes produce
// route-specific markup that intentionally differs from the static HTML shell.
if (hasPrerenderedMarkup && !hasQueryParams && !isStatic404Shell) {
  hydrateRoot(rootElement, app)
} else {
  createRoot(rootElement).render(app)
}
