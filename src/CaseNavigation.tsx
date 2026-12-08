import './case-navigation.css'

export function CaseNavigation({ previousLabel, nextLabel, homeIcon = '⌂' }: {
  previousLabel: string
  nextLabel: string
  homeIcon?: string
}) {
  const base = import.meta.env.BASE_URL
  return <nav className="case-navigation" aria-label="Case navigation">
    <a href={`${base}?project=x5-blogger#work`}><span>{previousLabel}</span>X5 Blogger</a>
    <a className="case-navigation-home" href={base} aria-label="Home">{homeIcon}</a>
    <a href={`${base}?project=random-recipe#work`}><span>{nextLabel}</span>Random Recipe</a>
  </nav>
}
