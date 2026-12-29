import { useEffect, type CSSProperties } from 'react'
import { CaseNavigation } from '../../CaseNavigation'
import { CaseBackLink } from '../../CaseBackLink'
import { CaseFlow } from '../../CaseFlow'
import { PortfolioFooter } from '../../PortfolioSections'
import { ChapterMenu } from '../../random-recipe/ChapterMenu'
import { liveUrl, press } from '../content'
import { assetRoot, MealPlan, Onboarding } from './Experience'
import { blocks, explanations } from './layout'
import type { Block, Box, Node } from './layoutTypes'
import './nutrition-v3.css'

const chapters = [
  { id: 'project-overview', label: '01 / Project overview' },
  { id: 'product-context', label: '02 / Product context' },
  { id: 'product-design', label: '03 / Product design' },
  { id: 'usability-testing', label: '04 / Usability testing' },
  { id: 'post-launch', label: '05 / Post-launch development' },
  { id: 'learnings', label: '06 / Learnings' },
  { id: 'press', label: '07 / Live project and press' },
]
const hrefs: Record<string, string> = { live: liveUrl, 'press-0': press[0][1], 'press-1': press[1][1], 'press-2': press[2][1] }

function slot(box: Box, parentWidth: number): CSSProperties {
  const [x, y, width, height] = box
  const left = Math.max(0, x)
  return {
    '--nv-x': (left / parentWidth) * 100 + '%',
    '--nv-y': y + 'px',
    '--nv-width': (Math.min(width, parentWidth - left) / parentWidth) * 100 + '%',
    '--nv-height': height + 'px',
  } as CSSProperties
}

function TextLayer({ layer, style }: { layer: Extract<Node, { kind: 'text' }>; style: CSSProperties }) {
  const [size, lineHeight, weight] = layer.font
  const Tag = layer.tag
  const typography = {
    ...style, '--nv-size': size + 'px', '--nv-line-height': lineHeight + 'px',
    fontWeight: weight, color: layer.color, textAlign: layer.center ? 'center' : undefined,
  } as CSSProperties
  const className = 'nv-slot nv-text' + (layer.serif ? ' nv-serif' : '') + (layer.caption ? ' nv-caption' : '') + (layer.tagText ? ' nv-tag-text' : '')
  if (Tag === 'ul') {
    return <ul className={className} style={typography}>{layer.text.split('\n').map(item => <li key={item}>{item.replace(/^•\s*/, '')}</li>)}</ul>
  }
  if (Tag === 'a') {
    return <a className={className} style={typography} href={hrefs[layer.link ?? '']} target="_blank" rel="noopener">{layer.text}</a>
  }
  return <Tag id={layer.heading} className={className} style={typography}>{layer.desktopText
    ? <><span className="nv-desktop-text" style={{ letterSpacing: layer.desktopTracking }}>{layer.desktopText}</span><span className="nv-fluid-text">{layer.text}</span></>
    : layer.text}</Tag>
}

function LayoutLayer({ layer, parentWidth }: { layer: Node; parentWidth: number }) {
  const placement = slot(layer.box, parentWidth)
  const width = layer.box[2]
  switch (layer.kind) {
    case 'text': return <TextLayer layer={layer} style={placement} />
    case 'back': return <div className="nv-slot" style={placement}>
      <CaseBackLink className="nv-back" />
    </div>
    case 'image': {
      const isDiagram = layer.src.endsWith('.svg')
      // The mobile layout used the 1.5× export width as its display cap.
      const mobileWidth = isDiagram ? undefined : { '--nv-mobile-image-width': Math.round(width * 1.5) + 'px' } as CSSProperties
      const isDevice = !isDiagram && width <= 280 && layer.box[3] >= 440
      return <div className={'nv-slot nv-visual' + (isDiagram ? ' nv-diagram' : '') + (isDevice ? ' nv-visual-device' : '')} style={{ ...placement, ...mobileWidth }}>
        <img src={assetRoot + layer.src} width={Math.round(width)} height={Math.round(layer.box[3])}
          alt={layer.label} loading={layer.src === 'hero-figma.webp' ? 'eager' : 'lazy'} decoding="async" />
        {isDiagram && <CaseFlow name={layer.src.slice(0, -4)} />}
      </div>
    }
    case 'onboarding': return <div className="nv-slot nv-layout nv-surface nv-onboarding-panel" style={placement}>
      <Onboarding deviceStyle={slot(layer.deviceBox, width)} detailsStyle={slot(layer.detailsBox, width)}>
        <LayoutLayer layer={layer.intro} parentWidth={width} />
      </Onboarding>
    </div>
    case 'meal': return <figure className="nv-slot nv-meal" style={{ ...placement, background: layer.bg }} aria-label={layer.label}>
      <figcaption className="nv-meal-intro"><h3>From meal plan to grocery cart</h3><p>A clear information hierarchy guides users from understanding their nutritional needs to exploring meals and shopping for ingredients</p></figcaption>
      <MealPlan explanations={explanations.map(([label, heading, body]) => <div key={label}>
        <span className="nv-meal-label">{label}</span><h4>{heading}</h4><p>{body}</p>
      </div>)} />
    </figure>
    case 'group': {
      const Tag = layer.tag ?? 'div'
      const className = layer.divider ? 'nv-slot nv-divider' + (layer.pressRule ? ' nv-press-rule' : '') : 'nv-slot nv-layout' + (layer.bg ? ' nv-surface' : '')
      return <Tag className={className + (layer.mobileLayout ? ' case-' + layer.mobileLayout : '')} style={{
        ...placement, background: layer.bg, borderRadius: layer.radius,
        boxShadow: layer.stroke ? 'inset 0 0 0 1px ' + layer.stroke : undefined,
      }} aria-hidden={layer.divider || undefined}>
        {layer.children?.map((node, index) => <LayoutLayer layer={node} parentWidth={width} key={index} />)}
      </Tag>
    }
  }
}

function CaseBlock({ block }: { block: Block }) {
  const Tag = block.kind === 'hero' ? 'header' : 'section'
  const isChapter = block.kind === 'chapter'
  return <Tag id={block.id} tabIndex={isChapter ? -1 : undefined} aria-labelledby={isChapter ? block.id + '-heading' : undefined}
    className={'nv-block nv-layout nv-block--' + block.kind} style={{ '--nv-block-gap': block.gap + 'px', '--nv-height': block.height + 'px' } as CSSProperties}>
    {block.nodes.map((node, index) => <LayoutLayer layer={node} parentWidth={1280} key={index} />)}
  </Tag>
}

export default function NutritionV3Case() {
  useEffect(() => {
    const title = document.title
    document.title = 'Nutrition Assistant · Olga Antsinova'
    return () => { document.title = title }
  }, [])

  return <main className="nv-case case-responsive" id="main">
    <article className="nv-article">
      <ChapterMenu items={chapters} menuId="nv-contents" />
      {blocks.map(block => <CaseBlock block={block} key={block.id} />)}
      <CaseNavigation caseId="nutrition-assistant" previousLabel="‹ BACK" nextLabel="NEXT ›" />
    </article>
    <div className="nv-footer"><PortfolioFooter /></div>
  </main>
}
