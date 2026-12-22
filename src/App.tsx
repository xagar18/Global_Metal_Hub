import { useMemo, useState, useSyncExternalStore } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'
import { SiteLayout } from './components/layout/SiteLayout.tsx'
import { resolveRouteSeo } from './lib/seo/metadata.ts'
import { usePageSeo } from './lib/seo/usePageSeo.ts'
import {
  COMING_SOON_BYPASS_STORAGE_KEY,
  getComingSoonRoutePath,
  isComingSoonEnabled,
} from './lib/site/comingSoon.ts'
import { AboutPage } from './pages/AboutPage.tsx'
import { CoatingTreatmentsPage } from './pages/CoatingTreatmentsPage.tsx'
import { ComingSoonPage } from './pages/ComingSoonPage.tsx'
import { ContactPage } from './pages/ContactPage.tsx'
import { GradePage } from './pages/GradePage.tsx'
import { HomePage } from './pages/HomePage.tsx'
import { IndustriesPage } from './pages/IndustriesPage.tsx'
import { LegalPage } from './pages/LegalPage.tsx'
import { MaterialPage } from './pages/MaterialPage.tsx'
import { NotFoundPage } from './pages/NotFoundPage.tsx'
import { ProductFormPage } from './pages/ProductFormPage.tsx'
import { ProductsIndexPage } from './pages/ProductsIndexPage.tsx'
import { QualityPage } from './pages/QualityPage.tsx'
import { RequestQuotePage } from './pages/RequestQuotePage.tsx'
import { TechnicalResourcesPage } from './pages/TechnicalResourcesPage.tsx'

const COMING_SOON_CHANGE_EVENT = 'gmh:coming-soon-change'

function subscribeComingSoonBypass(onStoreChange: () => void): () => void {
  window.addEventListener('storage', onStoreChange)
  window.addEventListener(COMING_SOON_CHANGE_EVENT, onStoreChange)
  return () => {
    window.removeEventListener('storage', onStoreChange)
    window.removeEventListener(COMING_SOON_CHANGE_EVENT, onStoreChange)
  }
}

function getComingSoonBypassSnapshot(): boolean {
  try {
    const params = new URLSearchParams(window.location.search)
    if (params.get('preview') === 'site') {
      return true
    }
    return (
      window.sessionStorage.getItem(COMING_SOON_BYPASS_STORAGE_KEY) === 'true'
    )
  } catch {
    return false
  }
}

function getComingSoonBypassServerSnapshot(): boolean {
  return false
}

export function AppRoutes() {
  const location = useLocation()
  const comingSoonEnabled = isComingSoonEnabled()
  const comingSoonRoutePath = getComingSoonRoutePath()
  const [dismissedInMemory, setDismissedInMemory] = useState(false)
  const dismissedInSession = useSyncExternalStore(
    subscribeComingSoonBypass,
    getComingSoonBypassSnapshot,
    getComingSoonBypassServerSnapshot,
  )

  const handleAccessMainWebsite = () => {
    setDismissedInMemory(true)
    try {
      window.sessionStorage.setItem(COMING_SOON_BYPASS_STORAGE_KEY, 'true')
      window.dispatchEvent(new Event(COMING_SOON_CHANGE_EVENT))
      window.scrollTo({ top: 0, behavior: 'instant' })
    } catch {
      // Ignore storage errors in restricted browser environments
    }
  }

  const showComingSoonAtRoot =
    comingSoonEnabled && !dismissedInMemory && !dismissedInSession

  const seo = useMemo(
    () => resolveRouteSeo(location.pathname),
    [location.pathname],
  )
  usePageSeo(seo)

  return (
    <Routes>
      {/* Main Homepage (or Coming Soon gateway ONLY when explicitly enabled) */}
      <Route
        path="/"
        element={
          showComingSoonAtRoot ? (
            <ComingSoonPage onAccessMainWebsite={handleAccessMainWebsite} />
          ) : (
            <SiteLayout>
              <HomePage />
            </SiteLayout>
          )
        }
      />

      {/* Dedicated Coming Soon Route (Always Available on Demand) */}
      <Route
        path={comingSoonRoutePath}
        element={
          <ComingSoonPage onAccessMainWebsite={handleAccessMainWebsite} />
        }
      />

      {/* Corporate, Informational & Quotation Routes */}
      <Route
        path="/about"
        element={
          <SiteLayout>
            <AboutPage />
          </SiteLayout>
        }
      />
      <Route
        path="/industries"
        element={
          <SiteLayout>
            <IndustriesPage />
          </SiteLayout>
        }
      />
      <Route
        path="/quality"
        element={
          <SiteLayout>
            <QualityPage />
          </SiteLayout>
        }
      />
      <Route
        path="/coating-and-surface-treatments"
        element={
          <SiteLayout>
            <CoatingTreatmentsPage />
          </SiteLayout>
        }
      />
      <Route
        path="/technical-resources"
        element={
          <SiteLayout>
            <TechnicalResourcesPage />
          </SiteLayout>
        }
      />
      <Route
        path="/contact"
        element={
          <SiteLayout>
            <ContactPage />
          </SiteLayout>
        }
      />
      <Route
        path="/request-a-quote"
        element={
          <SiteLayout>
            <RequestQuotePage />
          </SiteLayout>
        }
      />
      <Route
        path="/privacy-policy"
        element={
          <SiteLayout>
            <LegalPage documentType="privacy-policy" />
          </SiteLayout>
        }
      />
      <Route
        path="/terms"
        element={
          <SiteLayout>
            <LegalPage documentType="terms" />
          </SiteLayout>
        }
      />

      {/* Level 0: Main Product Catalogue Index */}
      <Route
        path="/products"
        element={
          <SiteLayout>
            <ProductsIndexPage />
          </SiteLayout>
        }
      />

      {/* Level 1: Material Category Template */}
      <Route
        path="/products/:materialSlug"
        element={
          <SiteLayout>
            <MaterialPage />
          </SiteLayout>
        }
      />

      {/* Level 2: Material Grade Template */}
      <Route
        path="/products/:materialSlug/:gradeSlug"
        element={
          <SiteLayout>
            <GradePage />
          </SiteLayout>
        }
      />

      {/* Level 3: Grade × Product Form Template */}
      <Route
        path="/products/:materialSlug/:gradeSlug/:productSlug"
        element={
          <SiteLayout>
            <ProductFormPage />
          </SiteLayout>
        }
      />

      {/* Semantic 404 Fallback */}
      <Route
        path="*"
        element={
          <SiteLayout>
            <NotFoundPage />
          </SiteLayout>
        }
      />
    </Routes>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
