import { useState, type CSSProperties, type ReactNode } from 'react'
import { CaseNavigation } from '../CaseNavigation'
import { CaseFlow } from '../CaseFlow'
import { PortfolioFooter } from '../PortfolioSections'
import { ChapterMenu } from '../random-recipe/ChapterMenu'
import { hero, overview, scope, research, exploration, exchange, testing, final, outcome } from './content'
import './romb-finance.css'

const assets = import.meta.env.BASE_URL + 'romb-finance/'
const chapters = ([
  ['project-overview', overview], ['project-scope', scope], ['research', research],
  ['design-exploration', exploration], ['user-experience', exchange], ['usability-testing', testing],
  ['final-experience', final], ['outcome', outcome],
] as const).map(([id, copy]) => ({ id, label: copy[0] }))

function Chapter({ index, title, lead, children }: { index: number; title: string; lead?: ReactNode; children: ReactNode }) {
  const { id, label } = chapters[index]
  return <section className="rf-chapter" id={id} tabIndex={-1} aria-labelledby={id + '-title'}>
    <header className="rf-inset rf-heading">
      <span className="rf-label">{label}</span>
      <div className={lead ? 'rf-columns' : undefined}>
        <h2 id={id + '-title'}>{title}</h2>
        {lead && <div className="rf-copy">{lead}</div>}
      </div>
    </header>
    {children}
  </section>
}

function Visual({ name, width, height, alt }: { name: string; width: number; height: number; alt: string }) {
  return <img className="rf-visual" src={assets + name} width={width} height={height} alt={alt} loading="lazy" decoding="async" />
}

// Inset the viewport past the antialiased edge baked into each 2× export.
// The web bezel then supplies the visible corner.
const heroScreens = {
  desktop: { sourceWidth: 1680, viewBox: '61 43 1558 994', label: 'Exchange setup on desktop web' },
  mobile: { sourceWidth: 832, viewBox: '216 105 400 870', label: 'Exchange setup on mobile web' },
}

function ScreenBezel({ name, sourceWidth, sourceHeight, viewBox, label }: {
  name: string; sourceWidth: number; sourceHeight: number; viewBox: string; label: string
}) {
  return <div className="rf-screen-bezel">
    <svg viewBox={viewBox} role="img" aria-label={label}>
      <image href={assets + name} width={sourceWidth} height={sourceHeight} />
    </svg>
  </div>
}

function HeroScreen({ device }: { device: keyof typeof heroScreens }) {
  return <figure className={'rf-hero-screen rf-hero-screen-' + device}>
    <ScreenBezel name={'hero-' + device + '.webp'} sourceHeight={1080} {...heroScreens[device]} />
  </figure>
}

function ConceptScreen({ name, label, highlighted = false }: { name: string; label: string; highlighted?: boolean }) {
  return <div className={'rf-concept-preview' + (highlighted ? ' rf-concept-highlight' : '')}>
    <ScreenBezel name={name} sourceWidth={1256} sourceHeight={832} viewBox="54 54 1148 732" label={label} />
  </div>
}

function Fact({ title, children }: { title: string; children: ReactNode }) {
  return <div className="rf-fact"><dt>{title}</dt><dd className="rf-copy">{children}</dd></div>
}

function Decision({ title, children }: { title: string; children: ReactNode }) {
  return <div className="rf-inset rf-columns rf-decision"><h3>{title}</h3><p>{children}</p></div>
}

function JourneyStep({ title, description, file, height }: { title: string; description: string; file: string; height: number }) {
  return <section className="rf-journey-step">
    <div className="rf-inset"><h4>{title}</h4><p>{description}</p></div>
    <Visual name={file} width={1280} height={height} alt={title.replace(/^\d+ · /, '') + ' on desktop and mobile web'} />
  </section>
}

function ThemeComparison({ device, width }: { device: 'desktop' | 'mobile'; width: number }) {
  const [split, setSplit] = useState(50)
  return <figure className="rf-theme">
    <div className={`rf-theme-screen rf-theme-screen--${device}`} style={{ '--rf-split': split + '%' } as CSSProperties}>
      <Visual name={device + '-light.webp'} width={width} height={670.64} alt={device + ' exchange screen in light mode'} />
      {device === 'mobile' && (
        <svg className="rf-theme-light-chrome" viewBox="171 143 490 1055" aria-hidden="true">
          {/* Reposition the original browser controls without shifting the app below. */}
          <rect x="638" y="143" width="23" height="104" fill="#fff" />
          <rect x="500" y="147" width="161" height="30" fill="#fff" />
          <svg x="519" y="147" width="138" height="30" viewBox="500 147 138 30">
            <image href={assets + 'mobile-light.webp'} width="832" height="1342" />
          </svg>
          <rect x="548" y="188" width="113" height="59" fill="#fff" />
          <svg x="567" y="188" width="93" height="59" viewBox="548 188 93 59">
            <image href={assets + 'mobile-light.webp'} width="832" height="1342" />
          </svg>
          <rect x="639" y="247" width="22" height="3" fill="#e6e7ea" />
        </svg>
      )}
      <div className="rf-theme-dark"><Visual name={device + '-dark.webp'} width={width} height={670.64} alt={device + ' exchange screen in dark mode'} /></div>
      <div className="rf-theme-controls">
        <div className="rf-theme-divider" aria-hidden="true" />
        <span className="rf-theme-handle" aria-hidden="true">‹ ›</span>
        <input type="range" min="0" max="100" value={split} onChange={event => setSplit(event.currentTarget.valueAsNumber)}
          aria-label={'Compare light and dark mode on ' + device} aria-valuetext={split + '% light, ' + (100 - split) + '% dark'} />
      </div>
    </div>
    <figcaption><span>Light</span><span>Dark</span></figcaption>
  </figure>
}

export default function RombFinanceCase() {
  return <main className="rf-page case-responsive" id="main">
    <article className="rf-article">
      <ChapterMenu items={chapters} menuId="rf-contents" />
      <header className="rf-hero">
        <div className="rf-inset rf-hero-copy">
          <p className="rf-label">{hero[0]}</p>
          <ul className="rf-tags case-tags">{hero.slice(1, 5).map(tag => <li key={tag}>{tag}</li>)}</ul>
          <h1>{hero[5]}</h1>
          <p>{hero[6]}</p>
          <dl className="rf-meta case-meta">{[7, 9, 11, 13, 15, 17].map(i => <div key={hero[i]}><dt>{hero[i]}</dt><dd>{hero[i + 1]}</dd></div>)}</dl>
        </div>
        <div className="rf-device-pair">
          <HeroScreen device="desktop" />
          <HeroScreen device="mobile" />
        </div>
      </header>

      <Chapter index={0} title={overview[1]}>
        <dl className="rf-inset rf-facts">{[2, 4, 6, 8, 10].map(i => <Fact title={overview[i]} key={overview[i]}><p>{overview[i + 1]}</p></Fact>)}</dl>
      </Chapter>

      <Chapter index={1} title={scope[1]}>
        <div className="rf-inset">
          <div className="rf-columns rf-problem"><h3>{scope[2]}</h3><p>{scope[3]}</p></div>
          <div className="rf-grid rf-grid-three rf-problem-cards">
            {[4, 6, 8].map(i => <section className="rf-panel" key={scope[i]}><h4>{scope[i]}</h4><p>{scope[i + 1]}</p></section>)}
          </div>
        </div>
        <dl className="rf-inset rf-facts">
          <Fact title={scope[10]}><p>{scope[11]}</p><p>{scope[12]}</p></Fact>
          <Fact title={scope[13]}><p>{scope[14]}</p></Fact>
        </dl>
        <aside className="rf-panel rf-hypothesis"><h3>{scope[15]}</h3><p>{scope[16]}</p></aside>
      </Chapter>

      <Chapter index={2} title={research[1]}>
        <div className="rf-inset rf-domain">
          <div className="rf-columns">
            <section><h3>{research[2]}</h3><p>{research[3]}</p></section>
            <section><h3>{research[4]}</h3><p>{research[5]}</p></section>
          </div>
          <div className="rf-logos">
            <Visual name="domain-logos.webp" width={593} height={214} alt="Platforms reviewed during domain research" />
            <Visual name="competitor-logos.webp" width={593} height={214} alt="Crypto exchange services reviewed in competitor analysis" />
          </div>
        </div>
        <section className="rf-inset rf-findings">
          <h3>{research[6]}</h3>
          <div className="rf-grid rf-grid-two">
            {['exchange', 'financial', 'transfer', 'progress'].map((icon, index) => <section className="rf-panel" key={icon}>
              <img src={assets + 'icon-' + icon + '.svg'} alt="" className="rf-card-icon" />
              <h4>{research[7 + index * 2]}</h4><p>{research[8 + index * 2]}</p>
            </section>)}
          </div>
        </section>
        <aside className="rf-inset rf-research-takeaway"><span className="rf-label">{research[15]}</span><p>{research[16]}</p></aside>
      </Chapter>

      <Chapter index={3} title={'Exploring alternative\nexchange flows'} lead={<p>{exploration[2]}</p>}>
        <div className="rf-grid rf-grid-two rf-concepts">
          <figure><ConceptScreen name="concept-steps.webp" label="Original step-by-step exchange interface" highlighted />
            <figcaption><h3>{exploration[3]}</h3><p>{exploration[4]}</p><span className="rf-label">{exploration[5]}</span></figcaption>
          </figure>
          <figure><ConceptScreen name="concept-compact.webp" label="Original compact exchange interface" />
            <figcaption><h3>{exploration[6]}</h3><p>{exploration[7]}</p></figcaption>
          </figure>
        </div>
        <Decision title={exploration[8]}>{exploration[9]}</Decision>
        <section className="rf-inset rf-principles">
          <h3>{exploration[10]}</h3>
          <ol>{[11, 14, 17, 20].map(i => <li key={exploration[i]}><span className="rf-label" aria-hidden="true">{exploration[i]}</span><div><h4>{exploration[i + 1]}</h4><p>{exploration[i + 2]}</p></div></li>)}</ol>
        </section>
      </Chapter>

      <Chapter index={4} title={'Designing the\nexchange flow'} lead={<><p>{exchange[2]}</p><p>{exchange[3]}</p></>}>
        <figure className="rf-diagram"><Visual name="exchange-flow.svg" width={1280} height={302} alt="Crypto-to-fiat exchange flow. Set up the exchange. If a wallet is connected, confirm in the wallet; otherwise, send funds manually. Both paths lead to processing and exchange completion." /><CaseFlow name="exchange-flow" /></figure>
        <section className="rf-journey">
          <h3 className="rf-inset">{exchange[4]}</h3>
          <JourneyStep title={exchange[5]} description={exchange[6]} file="currency-selection.webp" height={636.73} />
          <JourneyStep title={exchange[7]} description={exchange[8]} file="payment-details.webp" height={607.73} />
          <div className="rf-grid rf-journey-crops">
            {['email', 'manual-transfer', 'processing'].map((name, i) => <figure key={name}>
              <Visual name={name + '.webp'} width={i === 0 ? 412 : 410} height={230} alt={exchange[9 + i * 2].replace(/^\d+ · /, '') + ' interface detail'} />
              <figcaption><h4>{exchange[9 + i * 2]}</h4><p>{exchange[10 + i * 2]}</p></figcaption>
            </figure>)}
          </div>
          <JourneyStep title={exchange[15]} description={exchange[16]} file="completion.webp" height={607.73} />
        </section>
        <section className="rf-transfer">
          <div className="rf-inset"><h3>{exchange[17]}</h3><p>{exchange[18]}</p></div>
          <div className="rf-grid rf-grid-two">
            {['connected-wallet', 'without-wallet'].map((name, i) => <figure key={name}>
              <Visual name={name + '.webp'} width={628} height={430} alt={exchange[19 + i * 2] + ' screen'} />
              <figcaption><h4>{exchange[19 + i * 2]}</h4><p>{exchange[20 + i * 2]}</p></figcaption>
            </figure>)}
          </div>
        </section>
        <Decision title={exchange[23]}>{exchange[24]}</Decision>
      </Chapter>

      <Chapter index={5} title={'Testing the exchange\nexperience'} lead={<p>{testing[2]}</p>}>
        <section className="rf-inset rf-participants">
          <h3>{testing[3]}</h3><p>{testing[4]}</p>
          <div className="rf-grid rf-grid-three">
            {[5, 7, 9].map(i => <section className="rf-panel" key={testing[i]}><h4>{testing[i]}</h4><p>{testing[i + 1]}</p></section>)}
          </div>
        </section>
        <section className="rf-inset rf-scenario">
          <h3>{testing[11]}</h3>
          <div className="rf-copy"><p>{testing[12]}</p><p>{testing[13]}</p></div>
          <ol className="rf-panel rf-task">
            {['eth', 'fiat', 'card'].map((icon, index) => <li key={icon}><img src={assets + 'icon-' + icon + '.svg'} alt="" /><span>{testing[14 + index]}</span></li>)}
          </ol>
        </section>
        <section className="rf-inset rf-testing-findings">
          <h3>{testing[17]}</h3>
          <div className="rf-grid rf-grid-two">
            {[[18, 23], [23, 29]].map(([start, end]) => <section className="rf-panel" key={start}>
              <h4>{testing[start]}</h4>
              <ul>{testing.slice(start + 1, end).map(point => <li key={point}>{point}</li>)}</ul>
            </section>)}
          </div>
        </section>
        <aside className="rf-panel rf-testing-takeaway"><span className="rf-label">{testing[29]}</span><p>{testing[30]}</p></aside>
        <section className="rf-inset rf-refinements"><h3>{testing[31]}</h3><div className="rf-copy"><p>{testing[32]}</p><p>{testing[33]}</p></div></section>
      </Chapter>

      <Chapter index={6} title={final[1]}>
        <div className="rf-device-pair">
          <ThemeComparison device="desktop" width={840} />
          <ThemeComparison device="mobile" width={416} />
        </div>
      </Chapter>

      <Chapter index={7} title={outcome[1]}>
        <div className="rf-inset rf-columns rf-outcome"><h3>{outcome[2]}</h3><div className="rf-copy"><p>{outcome[3]}</p><p>{outcome[4]}</p></div></div>
        <section className="rf-inset rf-learnings"><h3>{outcome[5]}</h3>
          <ul>{[6, 8, 10].map(i => <li key={outcome[i]}><h4>{outcome[i]}</h4><p>{outcome[i + 1]}</p></li>)}</ul>
        </section>
      </Chapter>
      <CaseNavigation caseId="romb-finance" previousLabel="‹ BACK" nextLabel="NEXT ›" />
    </article>
    <div className="rf-inset rf-footer"><PortfolioFooter /></div>
  </main>
}
