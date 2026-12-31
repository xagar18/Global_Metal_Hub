import { useMemo } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'
import { SiteLayout } from './components/layout/SiteLayout.tsx'
import { resolveRouteSeo } from './lib/seo/metadata.ts'
import { usePageSeo } from './lib/seo/usePageSeo.ts'
import { AboutPage } from './pages/AboutPage.tsx'
import { CalculatorDetailPage } from './pages/CalculatorDetailPage.tsx'
import { CalculatorsIndexPage } from './pages/CalculatorsIndexPage.tsx'
import { CoatingTreatmentsPage } from './pages/CoatingTreatmentsPage.tsx'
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

export function AppRoutes() {
  const location = useLocation()

  const seo = useMemo(
    () => resolveRouteSeo(location.pathname),
    [location.pathname],
  )
  usePageSeo(seo)

  return (
    <Routes>
      {/* Main Homepage */}
      <Route
        path="/"
        element={
          <SiteLayout>
            <HomePage />
          </SiteLayout>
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
