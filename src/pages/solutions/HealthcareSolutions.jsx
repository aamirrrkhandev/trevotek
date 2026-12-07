import SolutionPageLayout from '../../components/solutions/SolutionPageLayout'
import { getSolutionBySlug } from '../../data/solutions'

export default function HealthcareSolutions({ onNavigate, onOpenModal }) {
  return (
    <SolutionPageLayout
      solution={getSolutionBySlug('healthcare-solutions')}
      onNavigate={onNavigate}
      onOpenModal={onOpenModal}
    />
  )
}
