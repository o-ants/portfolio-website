import { returnToWork } from './workReturn'
import { nutritionUrl } from './nutrition/route'
import './case-navigation.css'

// Portfolio order, limited to published case pages.
const cases = [
  { id: 'nutrition-assistant', title: 'Nutrition Assistant', href: nutritionUrl() },
  { id: 'rustore', title: 'RuStore', href: '?project=rustore' },
  { id: 'random-recipe', title: 'Random Recipe', href: '?project=random-recipe' },
  { id: 'romb-finance', title: 'Romb Finance', href: '?project=romb-finance' },
] as const

export function CaseNavigation({ caseId, previousLabel, nextLabel, homeIcon = '⌂' }: {
  caseId: typeof cases[number]['id']
  previousLabel: string
  nextLabel: string
  homeIcon?: string
}) {
  const base = import.meta.env.BASE_URL
  const index = cases.findIndex(entry => entry.id === caseId)
  const previous = cases[(index + cases.length - 1) % cases.length]
  const next = cases[(index + 1) % cases.length]
  return <nav className="case-navigation" aria-label="Case navigation">
    <a href={base + previous.href}><span>{previousLabel}</span>{previous.title}</a>
    <a className="case-navigation-home" href={base} aria-label="Home" onClick={returnToWork}>{homeIcon}</a>
    <a href={base + next.href}><span>{nextLabel}</span>{next.title}</a>
  </nav>
}
