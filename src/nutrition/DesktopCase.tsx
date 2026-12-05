import { useEffect, type ReactNode } from 'react'
import { PortfolioFooter } from '../PortfolioSections'
import { liveUrl, press } from './content'
import { desktopCopy as copy, desktopScreenAlts as screenAlts } from './desktopCopy'
import './desktop.css'

const screens = import.meta.glob<string>('../assets/nutrition-case/*.webp', { eager: true, import: 'default' })


function Screen({ id, caption, eager = false }: { id: number; caption?: number; eager?: boolean }) {
  const src = screens[`../assets/nutrition-case/${id}.webp`]
  const image = <img src={src} width="440" height="912" alt={screenAlts[id]} loading={eager ? 'eager' : 'lazy'} decoding="async" />
  if (eager) return image
  return <figure className="na-screen">
    <a href={src} target="_blank" rel="noopener" aria-label={`Open image: ${screenAlts[id]}`}>{image}</a>
    {caption && <figcaption>{copy[caption]}</figcaption>}
  </figure>
}

function Section({ label, title, lead, children }: { label: number; title: number; lead?: number; children: ReactNode }) {
  const headingId = copy[label].split('/')[1].trim().split(' ')[0]
  return <section className="na-section" aria-labelledby={`nutrition-chapter-${headingId}`}>
    <header className="na-section-heading">
      <p className="na-label">{copy[label]}</p>
      <h2 id={`nutrition-chapter-${headingId}`}>{copy[title]}</h2>
      {lead && <p>{copy[lead]}</p>}
    </header>
    {children}
  </section>
}

function Subsection({ title, children }: { title: number; children: ReactNode }) {
  return <div className="na-subsection"><h3>{copy[title]}</h3>{children}</div>
}

function Stats({ items, variant = '' }: { items: number[]; variant?: string }) {
  return <dl className={`na-stats ${variant}`}>
    {items.map(id => <div key={id}><dt>{copy[id]}</dt><dd>{copy[id + 1]}</dd></div>)}
  </dl>
}

function BulletList({ ids }: { ids: number[] }) {
  return <ul className="na-list">{ids.map(id => {
    const [title, description] = copy[id].replace(/^•\s*/, '').split(' — ')
    return <li key={id}><strong>{title}</strong> — {description}</li>
  })}</ul>
}

function Note({ label, description }: { label: number; description: number }) {
  return <aside className="na-note"><p className="na-label">{copy[label]}</p><p>{copy[description]}</p></aside>
}

const stages = [
  { label: 721004, screens: [[721007, 721013]] },
  { label: 721015, screens: [[721018, 721024], [721021, 721025]] },
  { label: 721027, screens: [[721030, 721036], [721033, 721037]] },
]

export default function DesktopCase() {
  useEffect(() => {
    const title = document.title
    document.title = 'Nutrition Assistant · Olga Antsinova'
    return () => { document.title = title }
  }, [])

  return (
    <div className="page na-case" id="page-top">
      <a className="skip-link" href="#nutrition-main">Skip to content</a>
      <main id="nutrition-main" className="na-main" tabIndex={-1}>
        <section className="na-hero" aria-labelledby="nutrition-title">
          <a className="na-back" href="./#work">{copy[720650]}</a>
          <div className="na-hero-copy">
            <ul className="na-tags" aria-label="Project categories">
              {[720654, 720656, 720658, 720660].map(id => <li key={id}>{copy[id]}</li>)}
            </ul>
            <p className="na-label">{copy[720666]}</p>
            <h1 id="nutrition-title">{copy[720668]}</h1>
            <p className="na-lead">{copy[720669]}</p>
          </div>
          <dl className="na-meta">
            {[720672, 720675, 720678, 720681, 720684, 720687].map(id => (
              <div key={id}>
                <dt className="na-label">{copy[id]}</dt>
                <dd>{copy[id + 1]}</dd>
                {id === 720687 && <dd><a className="na-live" href={liveUrl}>{copy[720689]}</a></dd>}
              </div>
            ))}
          </dl>
          <div className="na-showcase">
            {[720691, 720697, 720703].map(id => <Screen key={id} id={id} eager />)}
          </div>
          <div className="na-subsection na-results">
            <h2>{copy[720710]}</h2>
            <Stats items={[720713, 720716, 720719, 720722]} />
            <p>{copy[720724]}</p>
            <p className="na-footnote">{copy[720725]}</p>
          </div>
        </section>

        <Section label={720762} title={720763}>
          <Subsection title={721100}>
            <p className="na-mint">{copy[720764]}</p>
            <p>{copy[720765]}</p>
            <p>{copy[720766]}</p>
          </Subsection>
          <Subsection title={721102}>
            <div className="na-columns na-columns--four">
              {[720769, 720773, 720777, 720781].map(id => <div className="na-ruled" key={id}>
                <p className="na-label">{copy[id]}</p><h4>{copy[id + 1]}</h4><p>{copy[id + 2]}</p>
              </div>)}
            </div>
          </Subsection>
          <Subsection title={721103}>
            <h4>{copy[720797]}</h4>
            <p>{copy[720798]}</p>
            <p>{copy[720799]}</p>
          </Subsection>
          <Subsection title={721145}><p>{copy[721146]}</p></Subsection>
          <Subsection title={721105}>
            <div className="na-panel na-success">
              <h4>{copy[721106]}</h4>
              <p className="na-label">{copy[721107]}</p>
              <p className="na-primary-metric">{copy[721108]}</p>
              <dl className="na-columns na-columns--two na-ruled">
                {[721110, 721112, 721114, 721116].map(id => <div key={id}><dt className="na-label">{copy[id]}</dt><dd>{copy[id + 1]}</dd></div>)}
              </dl>
              <p className="na-footnote">{copy[720795]}</p>
            </div>
          </Subsection>
        </Section>

        <Section label={720729} title={720730}>
          <div className="na-context">
            <p>{copy[720732]}</p>
            <aside className="na-panel">
              <p className="na-number">{copy[720734]}</p>
              <p className="na-contrast">{copy[720735]}</p>
              <p className="na-footnote">{copy[720736]}</p>
            </aside>
          </div>
          <Subsection title={720738}><p>{copy[720739]}</p></Subsection>
          <div className="na-panel na-bridge">
            <div><h3>{copy[720741]}</h3><BulletList ids={[720744, 720745, 720746, 720747]} /></div>
            <div className="na-bridge-core"><p className="na-label">{copy[720742]}</p><p>{copy[720754]}</p></div>
            <div><h3>{copy[720743]}</h3><BulletList ids={[720748, 720749, 720750, 720751]} /></div>
          </div>
          <div className="na-hypothesis"><Subsection title={720757}><p>{copy[720758]}</p></Subsection></div>
        </Section>

        <Section label={720803} title={720804} lead={720805}>
          <div className="na-panel na-personalization">
            <div>
              <div className="na-screen-row">
                <Screen id={720808} caption={720814} /><Screen id={720815} caption={720821} /><Screen id={720822} caption={720824} />
              </div>
            </div>
            <div className="na-annotations">
              {[720826, 720829, 720832, 720835].map(id => <div key={id}>
                <h3>{copy[id]}</h3><p>{copy[id + 1]}</p>
              </div>)}
            </div>
          </div>
        </Section>

        <Section label={720840} title={720841} lead={720842}>
          <div className="na-columns na-columns--three">
            {[720844, 720847, 720850].map(id => <div className="na-panel na-process" key={id}><p className="na-label">{copy[id]}</p><p>{copy[id + 1]}</p></div>)}
          </div>
          <div className="na-panel na-columns na-columns--three na-gallery">
            {[[720860, 720864], [720867, 720871], [720853, 720873]].map(([screen, title]) => <div key={screen}>
              <Screen id={screen} /><h3>{copy[title]}</h3><p>{copy[title + 1]}</p>
            </div>)}
          </div>
          <Note label={720877} description={720878} />
        </Section>

        <Section label={720882} title={720883} lead={720884}>
          <div className="na-columns na-columns--two">
            <article className="na-panel na-gallery">
              <p className="na-label">{copy[720887]}</p><div className="na-screen-row"><Screen id={720888} /></div>
              <h3>{copy[720894]}</h3><p>{copy[720895]}</p>
            </article>
            <article className="na-panel na-gallery">
              <p className="na-label">{copy[720897]}</p>
              <div className="na-screen-row"><Screen id={720898} caption={720906} /><Screen id={720904} caption={720907} /></div>
              <h3>{copy[720908]}</h3><p>{copy[720909]}</p>
            </article>
          </div>
          <Note label={720912} description={720913} />
        </Section>

        <Section label={720917} title={720918} lead={720919}>
          <div className="na-panel na-guides">
            <p className="na-label">{copy[720921]}</p>
            <div className="na-screen-row">
              {[[720922, 720925], [720926, 720929], [720930, 720933], [720934, 720937]].map(([id, caption]) =>
                <Screen key={id} id={id} caption={caption} />)}
            </div>
            <p>{copy[720938]}</p>
          </div>
          <div className="na-panel na-personalization">
            <div className="na-screen-row"><Screen id={720940} /><Screen id={720946} /></div>
            <div className="na-annotations">
              <p className="na-label">{copy[720949]}</p><h3>{copy[720950]}</h3><p>{copy[720951]}</p>
            </div>
          </div>
        </Section>

        <Section label={720955} title={720956} lead={720957}>
          <Stats items={[720960, 720963, 720966, 720969]} variant="na-research-stats" />
          <Subsection title={721119}>
            <div className="na-columns na-columns--two">
              <div className="na-ruled"><h4>{copy[720973]}</h4><BulletList ids={[720974, 720975, 720976]} /></div>
              <div className="na-ruled"><h4>{copy[720978]}</h4><BulletList ids={[720979, 720980, 720981, 720982]} /></div>
            </div>
          </Subsection>
          <aside className="na-panel na-insight"><p className="na-label">{copy[720984]}</p><p>{copy[720985]}</p></aside>
          <p className="na-footnote">{copy[720987]}</p>
        </Section>

        <Section label={720991} title={720992} lead={720993}>
          <aside className="na-panel"><Stats items={[720995, 720997, 720999]} variant="na-retail-stats" /><p className="na-footnote">{copy[721001]}</p></aside>
          <div className="na-columns na-columns--three na-stages">
            {stages.map(stage => <article className="na-panel" key={stage.label}>
              <p className="na-label">{copy[stage.label]}</p><h3>{copy[stage.label + 1]}</h3><p>{copy[stage.label + 2]}</p>
              {stage.screens.map(([id, caption]) => <Screen key={id} id={id} caption={caption} />)}
            </article>)}
          </div>
          <Note label={721040} description={721041} />
        </Section>

        <Section label={721045} title={721046} lead={721047}>
          <Subsection title={721121}>
            <div className="na-columns na-columns--two">
              {[721050, 721054, 721058, 721062].map(id => <div className="na-ruled" key={id}>
                <p className="na-label">{copy[id]}</p><h4>{copy[id + 1]}</h4><p>{copy[id + 2]}</p>
              </div>)}
            </div>
          </Subsection>
          <div className="na-panel na-columns na-columns--two na-publications">
            <div><p className="na-label">{copy[721066]}</p><a className="na-live" href={liveUrl}>{copy[721067]}</a></div>
            <div><h3 className="na-label">{copy[721068]}</h3>
              <ul>{[721070, 721073, 721076, 721079].map((id, index) => <li key={id}><a href={press[index][1]}>{copy[id]}</a><p>{copy[id + 1]}</p></li>)}</ul>
            </div>
          </div>
        </Section>

        <nav className="na-dock" aria-label="Case navigation">
          <a href="./?project=x5-blogger#work"><span>{copy[721084]}</span>{copy[721085]}</a>
          <a className="na-dock-home" href="./" aria-label="Home">{copy[721090]}</a>
          <a href="./?project=random-recipe#work"><span>{copy[721087]}</span>{copy[721088]}</a>
        </nav>
      </main>
      <PortfolioFooter />
    </div>
  )
}
