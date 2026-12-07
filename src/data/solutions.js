import { SOLUTIONS_PART_1 } from './solutionsDataPart1'
import { SOLUTIONS_PART_2 } from './solutionsDataPart2'

export const SOLUTIONS_CATALOG = [...SOLUTIONS_PART_1, ...SOLUTIONS_PART_2]

export function getSolutionBySlug(slug) {
  return SOLUTIONS_CATALOG.find((item) => item.slug === slug) ?? null
}
