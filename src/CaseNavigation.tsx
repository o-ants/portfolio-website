import './case-navigation.css'

export function CaseNavigation({ previousLabel, nextLabel, homeIcon = '⌂', previous = { title: 'X5 Blogger', project: 'x5-blogger' }, next = { title: 'Random Recipe', project: 'random-recipe' } }: {
  previousLabel: string
  nextLabel: string
  homeIcon?: string
  previous?: { title: string; project: string }
  next?: { title: string; project: string }
}) {
  const base = import.meta.env.BASE_URL
  return <nav className="case-navigation" aria-label="Case navigation">
    <a href={`${base}?project=${previous.project}#work`}><span>{previousLabel}</span>{previous.title}</a>
    <a className="case-navigation-home" href={base} aria-label="Home">{homeIcon}</a>
    <a href={`${base}?project=${next.project}#work`}><span>{nextLabel}</span>{next.title}</a>
  </nav>
}
