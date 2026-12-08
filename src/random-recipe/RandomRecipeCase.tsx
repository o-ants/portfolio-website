import type { ReactNode } from 'react'
import { CaseNavigation } from '../CaseNavigation'
import { PortfolioFooter } from '../PortfolioSections'
import '../rustore/rustore.css'
import { recipeCopy as copy } from './content'
import './random-recipe.css'

const base = import.meta.env.BASE_URL

function Chapter({ index, children }: { index: number; children: ReactNode }) {
  const [label, title, lead] = copy[index]
  return <section className="ru-chapter">
    <header><span className="ru-label">{label}</span><h2>{title}</h2></header>
    {index !== 8 && <p>{lead}</p>}
    {children}
  </section>
}

function Screen({ image, title, hero = false }: { image: number; title: string; hero?: boolean }) {
  return <figure className="recipe-screen">
    <img src={`${base}random-recipe/${image}.png`} alt={title} loading={hero ? 'eager' : 'lazy'} decoding="async" />
    {!hero && <figcaption>{title}</figcaption>}
  </figure>
}

function Note({ title, children }: { title: string; children: ReactNode }) {
  return <div><h3>{title}</h3><p>{children}</p></div>
}

export default function RandomRecipeCase() {
  const [hero, meta, impact, context, discovery, design, data, growth, takeaways] = copy
  return <div className="ru-case recipe-case"><main>
    <header className="ru-intro">
      <a className="ru-pill" href={`${base}#work`}>← Back to Projects</a>
      <ul className="ru-tags">{hero.slice(1, 5).map(tag => <li key={tag}>{tag}</li>)}</ul>
      <div className="recipe-hero">
        <div><h1>{hero[5]}</h1><p className="ru-lead">{hero[6]}</p></div>
        <Screen hero image={1} title="Food.ru recipe discovery concept" />
      </div>
      <dl className="ru-meta">{[0, 2, 4, 6].map(i => <div key={i}><dt>{meta[i]}</dt><dd>{meta[i + 1]}</dd></div>)}</dl>
    </header>
    <section className="ru-chapter"><h2>{impact[0]}</h2><div className="ru-metrics recipe-metrics">{[1, 3, 5, 7].map(i => <div className="ru-panel" key={i}><strong>{impact[i]}</strong><span>{impact[i + 1]}</span></div>)}</div></section>
    <Chapter index={3}>
      <div className="ru-callout"><Note title={context[3]}>{context[4]}</Note></div>
      <div className="ru-pair">{[5, 7].map(i => <Note key={i} title={context[i]}>{context[i + 1]}</Note>)}</div>
      <div className="ru-panel"><Note title={context[9]}>{context[10]}</Note></div>
    </Chapter>
    <Chapter index={4}><div className="recipe-three">{[3, 5, 7].map(i => <Note key={i} title={discovery[i]}>{discovery[i + 1]}</Note>)}</div></Chapter>
    <Chapter index={5}>
      <article className="ru-panel recipe-stage">
        <header><span className="ru-label">{design[3]}</span><Note title={design[4]}>{design[5]}</Note></header>
        <div className="ru-screens"><Screen image={1} title={design[6]} /><Screen image={2} title={design[7]} /></div>
      </article>
      <article className="ru-panel recipe-stage">
        <header><span className="ru-label">{design[8]}</span><Note title={design[9]}>{design[10]}</Note></header>
        <div className="ru-pair"><div className="recipe-notes">{[11, 13, 15].map(i => <Note key={i} title={design[i]}>{design[i + 1]}</Note>)}</div><Screen image={3} title={design[17]} /></div>
      </article>
      <article className="ru-panel recipe-stage ru-pair"><header><span className="ru-label">{design[19]}</span><Note title={design[20]}>{design[21]}</Note></header><Screen image={4} title={design[18]} /></article>
    </Chapter>
    <Chapter index={6}>
      <div className="ru-panel recipe-stage"><h3>{data[3]}</h3><table className="recipe-results">
        <thead><tr><th scope="col">Step</th><th scope="col">{data[4]}</th><th scope="col">{data[5]}</th></tr></thead>
        <tbody>{[6, 9, 12].map(i => <tr key={i}><th scope="row">{data[i]}</th>{[1, 2].map(j => <td key={j}><span>{data[i + j]}</span><span className="recipe-bar" style={{ width: data[i + j] }} /></td>)}</tr>)}</tbody>
      </table><p>{data[15]}</p></div>
      <div className="ru-callout"><Note title={data[16]}>{data[17]}</Note></div>
    </Chapter>
    <Chapter index={7}>
      <p className="ru-callout">{growth[3]}</p>
      <div className="ru-pair recipe-opportunities">{[4, 6, 8, 10].map(i => <div className="ru-panel" key={i}><Note title={growth[i]}>{growth[i + 1]}</Note></div>)}</div>
      <p>{growth[12]}</p>
    </Chapter>
    <Chapter index={8}><div className="recipe-three">{[2, 4, 6].map(i => <Note key={i} title={takeaways[i]}>{takeaways[i + 1]}</Note>)}</div></Chapter>
    <CaseNavigation previousLabel="‹ BACK" nextLabel="NEXT ›" previous={{ title: 'RuStore', project: 'rustore' }} next={{ title: 'X5 Blogger', project: 'x5-blogger' }} />
  </main><PortfolioFooter /></div>
}
