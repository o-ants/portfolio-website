import type { ReactNode } from 'react'
import { PortfolioFooter } from '../PortfolioSections'
import { copy } from './content'
import './rustore.css'

const base = import.meta.env.BASE_URL

function Chapter({ index, children }: { index: number; children: ReactNode }) {
  const [chapter, title] = copy[index]
  return <section className="ru-chapter" aria-labelledby={chapter}>
    <header><span className="ru-label">{chapter}</span><h2 id={chapter}>{title}</h2></header>
    {children}
  </section>
}

function Screens({ screens, hero = false }: { screens: [number, string, string?][]; hero?: boolean }) {
  return <div className={hero ? 'ru-screens ru-hero-screens' : 'ru-screens ru-panel'}>
    {screens.map(([number, title, caption]) => <figure key={number}>
      <img src={`${base}rustore/${number}.png`} width="440" height="912" alt={title} loading={hero ? 'eager' : 'lazy'} decoding="async" />
      {caption && <figcaption><strong>{title}</strong><span>{caption}</span></figcaption>}
    </figure>)}
  </div>
}

export default function RuStoreCase() {
  const [hero, metrics, context, research, core, trade, recovery, result] = copy
  const screen = (number: number, labels: string[], offset: number): [number, string, string] => [number, labels[offset], labels[offset + 1]]
  return <div className="ru-case">
    <main>
      <header className="ru-intro">
        <a className="ru-pill" href={`${base}#work`}>← Back to Projects</a>
        <p className="ru-label">{hero[1]}</p>
        <ul className="ru-tags">{hero.slice(2, 7).map(tag => <li key={tag}>{tag}</li>)}</ul>
        <h1>{hero[7]}</h1><p>{hero[8]}.</p>
        <dl className="ru-meta">{[9, 11, 13, 15, 17].map(n => <div key={n}><dt>{hero[n]}</dt><dd>{hero[n + 1]}</dd></div>)}</dl>
        <Screens hero screens={[[2, 'Payment method selection'], [4, 'Phone number and carrier'], [7, 'Successful payment']]} />
      </header>
      <section aria-label="Provisional metrics">
        <div className="ru-metrics">{[0, 2, 4].map(n => <div className="ru-panel" key={n}><strong>{metrics[n]}</strong><span>{metrics[n + 1]}</span></div>)}</div>
        <p className="ru-caption">{metrics[6]}</p>
      </section>
      <Chapter index={2}>
        {[2, 4, 6].map(n => <div key={n} className={n === 6 ? 'ru-callout' : ''}><h3>{context[n]}</h3><p>{context[n + 1]}</p></div>)}
      </Chapter>
      <Chapter index={3}>
        <p>{research[2]}</p>
        <div className="ru-panel ru-benchmark">
          <div><h3>{research[3]}</h3><dl>{[4, 6, 8, 10].map(n => <div key={n}><dt>{research[n]}</dt><dd>{research[n + 1]}</dd></div>)}</dl></div>
          <div><h3>{research[13]}</h3><ul>{[15, 17, 19, 21].map(n => <li key={n}>{research[n]}</li>)}</ul></div>
        </div>
      </Chapter>
      <Chapter index={4}>
        <p>{core[2]}</p>
        <div className="ru-panel ru-flow">
          <div>{[3, 5, 7].map(n => <div key={n} className={n === 7 ? 'ru-excluded' : undefined}><h3>{core[n]}</h3><p>{core[n + 1]}</p></div>)}</div>
          <strong>{core[10]}</strong>
          <ul>{core[13].split('\n').map(line => <li key={line}>{line}</li>)}</ul>
        </div>
        <h2>{core[14]}</h2>
        <div className="ru-pair">{[15, 17].map(n => <div key={n}><h3>{core[n]}</h3><p>{core[n + 1]}.</p></div>)}</div>
        <Screens screens={[1, 2, 3, 4].map((n, i) => screen(n, core, 19 + i * 2))} />
        <div><h3>{core[27]}</h3><p>{core[28]}</p></div>
        <Screens screens={[5, 6, 7].map((n, i) => screen(n, core, 29 + i * 2))} />
      </Chapter>
      <Chapter index={5}>
        <div className="ru-pair">{[2, 4].map(n => <div key={n}><h3>{trade[n]}</h3><p>{trade[n + 1]}</p></div>)}</div>
        <div className="ru-pair ru-comparison">
          <div className="ru-panel"><h3 className="ru-concept">Initial Concept · Not Released</h3><ul>{['Add a number from the profile', 'Save the phone number after payment', 'Reuse saved numbers', 'Manage alternative phone numbers'].map(s => <li key={s}>{s}</li>)}</ul><Screens hero screens={[[8, 'User profile'], [9, 'Saved payment methods']]} /></div>
          <div className="ru-panel"><h3 className="ru-shipped">Final Release · Shipped</h3><ul>{['Enter a phone number during checkout', 'Verify via SMS and complete payment', 'Re-enter the number for subsequent purchases'].map(s => <li key={s}>{s}</li>)}</ul><Screens hero screens={[[4, 'Phone number entry'], [7, 'Successful payment']]} /></div>
        </div>
        <div className="ru-callout"><h3>Product trade-off</h3><p>The release delivered an alternative way to pay. The trade-off was an extra step on every repeat purchase.</p></div>
      </Chapter>
      <Chapter index={6}><p>{recovery[2]}</p><Screens screens={[10, 11, 12].map((n, i) => screen(n, recovery, 3 + i * 2))} /></Chapter>
      <Chapter index={7}><p>{result[2]}</p><div className="ru-callout"><h3>{result[3]}</h3><p>{result[4]}</p></div></Chapter>
      <nav className="ru-dock" aria-label="Case navigation"><a className="ru-pill" href={`${base}#work`}>← All projects</a><a className="ru-pill" href={base}>Home</a><a className="ru-pill" href={`${base}?project=recipes-made-simple`}>Random Recipe →</a></nav>
    </main>
    <PortfolioFooter />
  </div>
}
