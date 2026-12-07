import SolutionPageLayout from '../../components/solutions/SolutionPageLayout'
import { getSolutionBySlug } from '../../data/solutions'

export default function ProjectImplementation({ onNavigate, onOpenModal }) {
  return (
    <SolutionPageLayout
      solution={getSolutionBySlug('project-implementation')}
      onNavigate={onNavigate}
      onOpenModal={onOpenModal}
    />
  )
}
