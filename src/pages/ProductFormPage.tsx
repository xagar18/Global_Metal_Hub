import { useParams } from 'react-router'
import { ProductFormPageTemplate } from '../components/templates/ProductFormPageTemplate.tsx'
import { getGradeProductBySlugs } from '../lib/catalog/queries.ts'
import { NotFoundPage } from './NotFoundPage.tsx'

export function ProductFormPage() {
  const { materialSlug, gradeSlug, productSlug } = useParams<{
    materialSlug: string
    gradeSlug: string
    productSlug: string
  }>()

  const match =
    materialSlug && gradeSlug && productSlug
      ? getGradeProductBySlugs(materialSlug, gradeSlug, productSlug)
      : undefined

  if (!match) {
    return (
      <NotFoundPage
        title="Product Form Not Available for This Grade"
        message="The requested product form either does not exist or is not assigned to this material grade in the Global Metal Hub database."
      />
    )
  }

  return <ProductFormPageTemplate item={match} />
}
