import { useMemo, useSyncExternalStore } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'
import { SiteLayout } from './components/layout/SiteLayout.tsx'
import { resolveRouteSeo } from './lib/seo/metadata.ts'
import { usePageSeo } from './lib/seo/usePageSeo.ts'
import {
  COMING_SOON_BYPASS_STORAGE_KEY,
  getComingSoonRoutePath,
  isComingSoonEnabled,
  isLocalhostHostname,
} from './lib/site/comingSoon.ts'
import { AboutPage } from './pages/AboutPage.tsx'
import { CalculatorDetailPage } from './pages/CalculatorDetailPage.tsx'
import { CalculatorsIndexPage } from './pages/CalculatorsIndexPage.tsx'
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

function subscribeComingSoonBypass(onStoreChange: () => void): () => void {
  window.addEventListener('storage', onStoreChange)
  return () => {
    window.removeEventListener('storage', onStoreChange)
  }
}

function getComingSoonBypassSnapshot(): boolean {
  try {
    const params = new URLSearchParams(window.location.search)
    if (params.get('preview') === 'coming-soon') {
      return false
    }
    if (params.get('preview') === 'site') {
      return true
    }
    if (
      (typeof import.meta !== 'undefined' &&
        typeof import.meta.env !== 'undefined' &&
        import.meta.env.DEV) ||
      isLocalhostHostname(window.location.hostname)
    ) {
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
  const dismissedInSession = useSyncExternalStore(
    subscribeComingSoonBypass,
    getComingSoonBypassSnapshot,
    getComingSoonBypassServerSnapshot,
  )

  const showComingSoonAtRoot = comingSoonEnabled && !dismissedInSession

  const seo = useMemo(
    () =>
      resolveRouteSeo(location.pathname, {
        comingSoonActive: showComingSoonAtRoot,
      }),
    [location.pathname, showComingSoonAtRoot],
  )
  usePageSeo(seo)

  return (
    <Routes>
      {/* Main Homepage (or Coming Soon gateway ONLY when explicitly enabled) */}
      <Route
        path="/"
        element={
          showComingSoonAtRoot ? (
            <ComingSoonPage />
          ) : (
            <SiteLayout>
              <HomePage />
            </SiteLayout>
          )
        }
      />

      {/* Dedicated Coming Soon Route (Always Available on Demand) */}
      <Route path={comingSoonRoutePath} element={<ComingSoonPage />} />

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
        path="/calculators"
        element={
          <SiteLayout>
            <CalculatorsIndexPage />
          </SiteLayout>
        }
      />
      <Route
        path="/calculators/:calculatorSlug"
        element={
          <SiteLayout>
            <CalculatorDetailPage />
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
