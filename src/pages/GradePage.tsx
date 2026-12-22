import { useParams } from 'react-router'
import { GradePageTemplate } from '../components/templates/GradePageTemplate.tsx'
import { getGradeBySlugs } from '../lib/catalog/queries.ts'
import { NotFoundPage } from './NotFoundPage.tsx'

export function GradePage() {
  const { materialSlug, gradeSlug } = useParams<{
    materialSlug: string
    gradeSlug: string
  }>()

  const match =
    materialSlug && gradeSlug
      ? getGradeBySlugs(materialSlug, gradeSlug)
      : undefined

  if (!match) {
    return (
      <NotFoundPage
        title="Material Grade Not Found"
        message="The requested grade does not exist under this material category. Verify the material and grade combination or browse our active catalogue."
      />
    )
  }

  return <GradePageTemplate material={match.material} grade={match.grade} />
}
