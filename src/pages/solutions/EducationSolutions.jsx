import SolutionPageLayout from '../../components/solutions/SolutionPageLayout'
import { getSolutionBySlug } from '../../data/solutions'

export default function EducationSolutions({ onNavigate, onOpenModal }) {
  return (
    <SolutionPageLayout
      solution={getSolutionBySlug('education-solutions')}
      onNavigate={onNavigate}
      onOpenModal={onOpenModal}
    />
  )
}
