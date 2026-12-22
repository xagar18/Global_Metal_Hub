import { useParams } from 'react-router'
import { MaterialPageTemplate } from '../components/templates/MaterialPageTemplate.tsx'
import { getMaterialBySlug } from '../lib/catalog/queries.ts'
import { NotFoundPage } from './NotFoundPage.tsx'

export function MaterialPage() {
  const { materialSlug } = useParams<{ materialSlug: string }>()
  const material = materialSlug ? getMaterialBySlug(materialSlug) : undefined

  if (!material) {
    return (
      <NotFoundPage
        title="Material Category Not Found"
        message="The requested material category does not exist in our central product database. Please select an active category from our catalogue."
      />
    )
  }

  return <MaterialPageTemplate material={material} />
}
