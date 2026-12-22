import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { PRODUCTS_ROOT_PATH } from '../lib/catalog/queries.ts'

export interface NotFoundPageProps {
  title?: string
  message?: string
}

export function NotFoundPage({
  title = 'Requested Catalogue Page Not Found',
  message = 'The material category, grade designation, or product form URL you requested does not match an active entry in the Global Metal Hub product database.',
}: NotFoundPageProps) {
  return (
    <section className="gmh-not-found" aria-labelledby="gmh-404-heading">
      <div className="gmh-container">
        <div className="gmh-not-found__box">
          <span className="gmh-not-found__code">Error 404 · Not Found</span>
          <h1 id="gmh-404-heading" className="gmh-h1">
            {title}
          </h1>
          <p className="gmh-text-body">{message}</p>
          <div className="gmh-cluster" style={{ paddingTop: 'var(--space-2)' }}>
            <Link to={PRODUCTS_ROOT_PATH} className="gmh-btn gmh-btn--primary">
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Browse All Material Categories</span>
            </Link>
            <Link to="/" className="gmh-btn gmh-btn--secondary">
              Return Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
