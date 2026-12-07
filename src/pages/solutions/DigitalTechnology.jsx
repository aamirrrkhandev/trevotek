import SolutionPageLayout from '../../components/solutions/SolutionPageLayout'
import { getSolutionBySlug } from '../../data/solutions'

export default function DigitalTechnology({ onNavigate, onOpenModal }) {
  return (
    <SolutionPageLayout
      solution={getSolutionBySlug('digital-technology')}
      onNavigate={onNavigate}
      onOpenModal={onOpenModal}
    />
  )
}
