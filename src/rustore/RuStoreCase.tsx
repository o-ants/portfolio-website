import type { ReactNode } from 'react'
import { CaseNavigation } from '../CaseNavigation'
import { CaseBackLink } from '../CaseBackLink'
import { CaseFlow } from '../CaseFlow'
import { PortfolioFooter } from '../PortfolioSections'
import { ChapterMenu } from '../random-recipe/ChapterMenu'
import { hero, overview, scope, benchmark, flow, experience, comparison, recovery, outcome } from './content'
import './rustore.css'

const assets = import.meta.env.BASE_URL + 'rustore/'
const chapters = ([
  ['project-overview', overview], ['project-scope', scope], ['benchmark', benchmark], ['payment-flow', flow],
  ['user-experience', experience], ['scope-comparison', comparison], ['error-recovery', recovery], ['outcome', outcome],
] as const).map(([id, copy]) => ({ id, label: copy[0] }))

function Chapter({ index, title, lead, children }: { index: number; title: string; lead?: ReactNode; children: ReactNode }) {
  const { id, label } = chapters[index]
  return <section className="ru-chapter" id={id} tabIndex={-1} aria-labelledby={id + '-title'}>
    <header className="ru-inset ru-heading">
      <span className="ru-label">{label}</span>
      <div className={lead ? 'ru-columns' : undefined}><h2 id={id + '-title'}>{title}</h2>{lead && <div className="ru-lead">{lead}</div>}</div>
    </header>
    {children}
  </section>
}

function TextGroup({ title, children }: { title: string; children: ReactNode }) {
  return <div className="ru-group"><h3>{title}</h3>{children}</div>
}

type ScreenData = { number: number; title: string; description?: string }

function Screens({ screens, panel = false }: { screens: ScreenData[]; panel?: boolean }) {
  return <div className={panel ? 'ru-screens ru-panel' : 'ru-screens'}>
    {screens.map(({ number, title, description }) => <figure key={number}>
      <img src={assets + number + '.png'} width="220" height="456" alt={title} loading="lazy" decoding="async" />
      <figcaption>{title}{description && <p>{description}</p>}</figcaption>
    </figure>)}
  </div>
}

function screenSeries(copy: string[], offset: number, first: number, count: number) {
  return Array.from({ length: count }, (_, index) => ({
    number: first + index,
    title: copy[offset + index * 2],
    description: copy[offset + index * 2 + 1],
  }))
}

function Diagram({ name, height, description }: { name: string; height: number; description: string }) {
  return <figure className="ru-diagram">
    <img src={assets + name + '.svg'} width="1280" height={height} alt={description} loading="lazy" />
    <CaseFlow name={name} />
  </figure>
}

export default function RuStoreCase() {
  const comparisons = [
    { status: comparison[3], title: comparison[4], description: comparison[5], screens: [{ number: 8, title: comparison[6] }, { number: 9, title: comparison[7] }] },
    { status: comparison[8], title: comparison[9], description: comparison[10], screens: [{ number: 4, title: comparison[11] }, { number: 7, title: comparison[12] }], released: true },
  ]

  return <main className="ru-case case-responsive" id="main">
    <article className="ru-article">
      <ChapterMenu items={chapters} menuId="ru-contents" />
      <header className="ru-hero">
        <div className="ru-inset ru-hero-copy">
          <CaseBackLink className="ru-back" />
          <p className="ru-label">{hero[0]}</p>
          <ul className="ru-tags case-tags">{hero.slice(1, 5).map(tag => <li key={tag}>{tag}</li>)}</ul>
          <h1>{hero[5]}</h1>
          <p>{hero[6]}</p>
          <dl className="ru-meta case-meta">{[7, 9, 11, 13, 15, 17].map(i => <div key={hero[i]}><dt>{hero[i]}</dt><dd>{hero[i + 1]}</dd></div>)}</dl>
        </div>
        <img className="ru-cover" src={assets + 'hero.webp'} alt="RuStore checkout screens showing payment method selection, carrier selection and successful payment" width="1280" height="520" fetchPriority="high" />
      </header>

      <Chapter index={0} title={overview[1]}>
        <dl className="ru-inset ru-facts">{[2, 4, 6, 8].map(i => <div className="ru-fact" key={overview[i]}><dt>{overview[i]}</dt><dd><p>{overview[i + 1]}</p></dd></div>)}</dl>
      </Chapter>
      <Chapter index={1} title={scope[1]}>
        <div className="ru-inset ru-problems">
          {[2, 4].map(i => <TextGroup title={scope[i]} key={scope[i]}><p>{scope[i + 1]}</p></TextGroup>)}
        </div>
        <dl className="ru-inset ru-facts">
          <div className="ru-fact"><dt>{scope[6]}</dt><dd className="ru-lead"><p>{scope[7]}</p><p>{scope[8]}</p></dd></div>
          <div className="ru-fact"><dt>{scope[9]}</dt><dd><p>{scope[10]}</p></dd></div>
        </dl>
        <aside className="ru-panel ru-hypothesis"><TextGroup title={scope[11]}><p>{scope[12]}</p></TextGroup></aside>
      </Chapter>
      <Chapter index={2} title={'From competitor\npatterns to design\ndecisions'} lead={<p>{benchmark[2]}</p>}>
        <Diagram name="benchmark" height={380} description="App Store, Google Play, Samsung Galaxy Store and Huawei AppGallery inform three payment patterns: familiar checkout, clear confirmation and error recovery." />
      </Chapter>
      <Chapter index={3} title={'A shared payment flow\nfor purchases and\nsubscriptions'} lead={<p>{flow[2]}</p>}>
        <Diagram name="payment-flow" height={294} description="App and subscription purchases share four carrier billing steps: select payment, enter phone number, verify via SMS and process payment. The purchase is completed or the subscription is activated." />
      </Chapter>
      <Chapter index={4} title={experience[1]}>
        <div className="ru-inset ru-decisions">
          {[2, 4].map(i => <TextGroup title={experience[i]} key={experience[i]}><p>{experience[i + 1]}</p></TextGroup>)}
        </div>
        <Screens panel screens={screenSeries(experience, 6, 1, 4)} />
        <div className="ru-inset ru-decision"><TextGroup title={experience[14]}><p>{experience[15]}</p></TextGroup></div>
        <Screens panel screens={screenSeries(experience, 16, 5, 3)} />
      </Chapter>
      <Chapter index={5} title={'Two approaches\nto phone number\nmanagement'} lead={<p>{comparison[2]}</p>}>
        <div className="ru-comparison">
          {comparisons.map(({ status, title, description, screens, released }) => <section className="ru-panel ru-approach" key={status}>
            <span className={released ? 'ru-status ru-released' : 'ru-status'}>{status}</span>
            <TextGroup title={title}><p>{description}</p></TextGroup>
            <Screens screens={screens} />
          </section>)}
        </div>
        <div className="ru-inset"><TextGroup title={comparison[13]}><p>{comparison[14]}</p></TextGroup></div>
      </Chapter>
      <Chapter index={6} title={'Helping users recover\nwithout restarting'} lead={<p>{recovery[2]}</p>}>
        <Screens panel screens={screenSeries(recovery, 3, 10, 3)} />
      </Chapter>
      <Chapter index={7} title={'What shipped and\nhow I’d measure it'} lead={<><p>{outcome[2]}</p><p>{outcome[3]}</p></>}>
        <div className="ru-inset ru-learnings">
          <h3>{outcome[4]}</h3>
          <ul>{[5, 7].map(i => <li key={outcome[i]}><h4>{outcome[i]}</h4><p>{outcome[i + 1]}</p></li>)}</ul>
        </div>
      </Chapter>
      <CaseNavigation caseId="rustore" previousLabel="‹ BACK" nextLabel="NEXT ›" />
    </article>
    <div className="ru-inset ru-footer"><PortfolioFooter /></div>
  </main>
}
