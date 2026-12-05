import { useEffect, type ReactNode } from 'react'
import { PortfolioHeader, PortfolioFooter } from '../PortfolioSections'
import type { Language } from '../content'
import { liveUrl, nutritionCopy, press } from './content'
import { nutritionUrl } from './route'
import './case.css'

type Screen = keyof typeof nutritionCopy.en.gallery
type Stat = [string, string]
const images = import.meta.glob<string>('../assets/nutrition/*.webp', {
  eager: true,
  import: 'default',
})

const dimensions: Record<Screen, [number, number]> = {
  accordion: [381, 599],
  activity: [750, 1280],
  breakfast: [686, 1106],
  calculation: [750, 1280],
  foodgroup: [750, 1280],
  formula: [750, 1280],
  guide1200: [605, 678],
  guide1500: [570, 638],
  guide1800: [509, 570],
  guide2200: [570, 638],
  limit: [750, 1280],
  offer: [453, 712],
  onboarding: [750, 1280],
  plate: [750, 1280],
  preferences: [750, 1280],
  readymeal: [686, 1218],
  recipe: [371, 618],
  reset: [750, 1280],
  shopping: [686, 320],
  summary: [718, 1456],
  switchplan: [707, 763],
}

function ScreenImage({ screen, caption, eager = false, enlarge }: {
  screen: Screen
  caption: string
  eager?: boolean
  enlarge: string
}) {
  const src = images[`../assets/nutrition/${screen}.webp`]
  const [width, height] = dimensions[screen]
  const image = <img src={src} width={width} height={height} alt={caption} loading={eager ? 'eager' : 'lazy'} decoding="async" />
  if (eager) return image
  return (
    <figure className={`nutrition-screen nutrition-screen--${screen}`}>
      <a href={src} target="_blank" rel="noopener" aria-label={`${enlarge} ${caption}`}>
        {image}
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

function Section({ id, label, title, lead, children }: {
  id: string
  label: string
  title: string
  lead?: string
  children?: ReactNode
}) {
  return (
    <section className="nutrition-section" aria-labelledby={id}>
      <div className="nutrition-section-heading">
        <p className="nutrition-label">{label}</p>
        <h2 id={id}>{title}</h2>
        {lead && <p className="nutrition-lead">{lead}</p>}
      </div>
      {children}
    </section>
  )
}

function Scores({ items, label, className = '' }: { items: Stat[]; label: string; className?: string }) {
  return (
    <dl aria-label={label} className={`nutrition-scores ${className}`}>
      {items.map(([number, description]) => <div key={description}><dt>{number}</dt><dd>{description}</dd></div>)}
    </dl>
  )
}

function Notes({ items }: { items: Stat[] }) {
  return (
    <div className="nutrition-notes">
      {items.map(([title, description]) => <div key={title}><h3>{title}</h3><p>{description}</p></div>)}
    </div>
  )
}

export default function NutritionCase({ language }: { language: Language }) {
  const t = nutritionCopy[language]
  useEffect(() => {
    const originalTitle = document.title
    const originalLanguage = document.documentElement.lang
    document.title = `${t.title} · Olga Antsinova`
    document.documentElement.lang = language
    return () => {
      document.title = originalTitle
      document.documentElement.lang = originalLanguage
    }
  }, [language, t.title])

  const enlarge = language === 'ru' ? 'Открыть в полном размере:' : 'Open at full size:'
  const screen = (name: Screen, eager = false) => (
    <ScreenImage key={name} screen={name} caption={t.gallery[name]} eager={eager} enlarge={enlarge} />
  )

  return (
    <div className="page nutrition-case" id="page-top" lang={language}>
      <a className="skip-link" href="#nutrition-main">{t.skip}</a>
      <PortfolioHeader homeUrl="./" language={language} />
      <main id="nutrition-main" tabIndex={-1}>
        <div className="nutrition-toolbar">
          <a className="nutrition-back" href="./#work"><span aria-hidden="true">←</span> {t.back}</a>
          <nav className="nutrition-language" aria-label={t.language}>
            <a href={nutritionUrl('en')} lang="en" hrefLang="en" aria-current={language === 'en' ? 'page' : undefined}>EN</a>
            <a href={nutritionUrl('ru')} lang="ru" hrefLang="ru" aria-current={language === 'ru' ? 'page' : undefined}>RU</a>
          </nav>
        </div>

        <section className="nutrition-hero" aria-labelledby="nutrition-title">
          <div className="nutrition-hero-copy">
            <p className="nutrition-label">Food.ru / X5 Group</p>
            <h1 id="nutrition-title">{t.title}</h1>
            <p className="nutrition-promise">{t.promise}</p>
            <p className="nutrition-lead">{t.intro}</p>
            <ul className="nutrition-meta" aria-label={t.atAGlance}>
              {t.meta.filter(value => value !== 'Food.ru / X5 Group').map(value => <li key={value}>{value}</li>)}
            </ul>
            <a className="nutrition-live" href={liveUrl} hrefLang="ru">{t.live} <span aria-hidden="true">↗</span></a>
          </div>
          <div className="nutrition-hero-art">
            {screen('onboarding', true)}
            {screen('breakfast', true)}
          </div>
        </section>

        <section className="nutrition-glance" aria-labelledby="nutrition-glance-title">
          <h2 id="nutrition-glance-title">{t.atAGlance}</h2>
          <Scores items={t.scope} label={t.atAGlance} className="nutrition-scope" />
        </section>

        <Section id="nutrition-context" label={t.context} title={t.contextTitle} lead={t.contextText}>
          <Notes items={t.goals} />
        </Section>

        <Section id="nutrition-role" label={t.role} title={t.roleTitle} lead={t.roleText}>
          <ul className="nutrition-constraints">
            {t.constraints.map(item => <li key={item}>{item}</li>)}
          </ul>
        </Section>

        <Section id="nutrition-experience" label={t.experience} title={t.experienceTitle} lead={t.experienceText}>
          <ol className="nutrition-journey">
            {t.steps.map(step => <li key={step}>{step}</li>)}
          </ol>
          <div className="nutrition-gallery nutrition-gallery--pair">
            {screen('preferences')}
            {screen('recipe')}
          </div>
        </Section>

        <Section id="nutrition-decisions" label={t.decisions} title={t.hierarchy} lead={t.hierarchyText}>
          <div className="nutrition-gallery nutrition-gallery--hierarchy">
            {screen('summary')}
            <div className="nutrition-screen-stack">
              {screen('breakfast')}
              {screen('shopping')}
            </div>
          </div>

          <div className="nutrition-decision">
            <h3>{t.transparency}</h3>
            <p className="nutrition-lead">{t.transparencyText}</p>
            <div className="nutrition-gallery nutrition-gallery--four">
              {(['formula', 'calculation', 'activity', 'limit'] as const).map(name => screen(name))}
            </div>
          </div>

          <div className="nutrition-decision">
            <h3>{t.expertise}</h3>
            <p className="nutrition-lead">{t.expertiseText}</p>
            <div className="nutrition-gallery nutrition-gallery--ranges">
              {(['guide1200', 'guide1500', 'guide1800', 'guide2200'] as const).map(name => screen(name))}
            </div>
            <div className="nutrition-gallery nutrition-gallery--plate">
              {(['plate', 'foodgroup', 'accordion'] as const).map(name => screen(name))}
            </div>
          </div>
        </Section>

        <Section id="nutrition-testing" label={t.testing} title={t.testingTitle} lead={t.testingText}>
          <Scores items={t.research} label={t.testing} />
          <Notes items={t.findings} />
          <p className="nutrition-insight">{t.insight}</p>
          <p className="nutrition-lead">{t.followup}</p>
        </Section>

        <Section id="nutrition-evolution" label={t.evolution} title={t.evolutionTitle} lead={t.evolutionText}>
          <div className="nutrition-gallery nutrition-gallery--four">
            {(['offer', 'readymeal', 'switchplan', 'reset'] as const).map(name => screen(name))}
          </div>
        </Section>

        <Section id="nutrition-launch" label={t.launch} title={t.launchTitle} lead={t.launchText}>
          <div className="nutrition-release">
            <div>
              <a className="nutrition-live" href={liveUrl} hrefLang="ru">{t.live} <span aria-hidden="true">↗</span></a>
              <p>{t.liveNote}</p>
            </div>
            <div>
              <h3>{t.pressNote}</h3>
              <ul className="nutrition-press">
                {press.map(([, url], index) => (
                  <li key={url}><a href={url} hrefLang="ru">{t.pressNames[index]} <span aria-hidden="true">↗</span></a></li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section id="nutrition-reflection" label={t.reflection} title={t.reflectionTitle}>
          <Notes items={t.takeaways} />
        </Section>
      </main>
      <PortfolioFooter language={language} />
    </div>
  )
}
