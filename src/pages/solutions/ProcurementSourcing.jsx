import SolutionPageLayout from '../../components/solutions/SolutionPageLayout'
import { getSolutionBySlug } from '../../data/solutions'

export default function ProcurementSourcing({ onNavigate, onOpenModal }) {
  return (
    <SolutionPageLayout
      solution={getSolutionBySlug('procurement-sourcing')}
      onNavigate={onNavigate}
      onOpenModal={onOpenModal}
    />
  )
}
