import SolutionPageLayout from '../../components/solutions/SolutionPageLayout'
import { getSolutionBySlug } from '../../data/solutions'

export default function EngineeringSolutions({ onNavigate, onOpenModal }) {
  return (
    <SolutionPageLayout
      solution={getSolutionBySlug('engineering-solutions')}
      onNavigate={onNavigate}
      onOpenModal={onOpenModal}
    />
  )
}
