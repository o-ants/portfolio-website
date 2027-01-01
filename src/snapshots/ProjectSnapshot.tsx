import { Fragment, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { CaseBackArrow } from '../CaseBackLink'
import { ProjectArrow, RelatedProjects } from '../OtherProjects'
import { snapshots } from './content'
import type { SnapshotId } from './route'
import './snapshot.css'

function WebPreview({ title, src, width, height }: {
  title: string
  src: string
  width: number
  height: number
}) {
  const titleId = useId()
  const viewportId = useId()
  const frame = useRef<HTMLElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const scrollPosition = useRef(0)
  const restoreFocus = useRef(false)
  const [expanded, setExpanded] = useState(false)

  useLayoutEffect(() => {
    if (expanded || !viewport.current) return
    viewport.current.scrollTop = scrollPosition.current
    if (restoreFocus.current) {
      restoreFocus.current = false
      frame.current?.scrollIntoView({ behavior: 'instant', block: 'start' })
      toggle.current?.focus({ preventScroll: true })
    }
  }, [expanded])

  function showFullPage() {
    scrollPosition.current = viewport.current?.scrollTop ?? 0
    setExpanded(true)
  }

  function showScrollPreview() {
    restoreFocus.current = true
    setExpanded(false)
  }

  return (
    <section className="snapshot-web" ref={frame} data-expanded={expanded} aria-labelledby={titleId}>
      <div className="snapshot-web-bar">
        <h2 id={titleId}>{title}</h2>
        {!expanded && <span className="snapshot-scroll-cue">Scroll inside preview</span>}
        <button ref={toggle} type="button" aria-controls={viewportId} aria-expanded={expanded} onClick={expanded ? showScrollPreview : showFullPage}>
          {expanded ? 'Back to scroll preview' : 'View full page'}
        </button>
      </div>
      <div className="snapshot-web-viewport" id={viewportId} ref={viewport} tabIndex={expanded ? undefined : 0} role="region" aria-labelledby={titleId}>
        <img src={src} width={width} height={height} alt={`${title} website screenshot`} loading="lazy" decoding="async" />
      </div>
      {expanded && <button className="snapshot-collapse-bottom" type="button" aria-controls={viewportId} onClick={showScrollPreview}>Back to scroll preview</button>}
    </section>
  )
}

export default function ProjectSnapshot({ id }: { id: SnapshotId }) {
  const project = snapshots[id]
  const frameVisuals = id === 'sber-cib'

  useEffect(() => {
    const originalTitle = document.title
    document.title = `${project.title} | Olga Antsinova`
    return () => { document.title = originalTitle }
  }, [project.title])

  return (
    <main className="snapshot">
      <div className="snapshot-content">
        <header className="snapshot-header">
          <div className="snapshot-navigation">
            <a href={`${import.meta.env.BASE_URL}#other`}><CaseBackArrow /><span>Back to Projects</span></a>
            {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="snapshot-live-project"><span>Live project</span><ProjectArrow /></a>}
          </div>
          <ul className="snapshot-tags" aria-label="Project tags">
            {project.tags.map(label => <li key={label}>{label}</li>)}
          </ul>
          <div className="snapshot-intro">
            <p className="snapshot-company">{project.company}</p>
            <h1>{project.title}</h1>
            <p className="snapshot-description">{project.description}</p>
          </div>
        </header>

        <section className="snapshot-overview" aria-label="Project overview">
          <div><h2>Task</h2><p>{project.task}</p></div>
          <div><h2>My Contribution</h2><p>{project.contribution}</p></div>
          <div><h2>Outcome</h2>{project.outcomeTitle && <strong>{project.outcomeTitle}</strong>}<p>{project.outcome}</p></div>
        </section>

        <section className="snapshot-visuals" aria-label="Project visuals">
          {project.phoneVisuals && (
            <div className="snapshot-phone-flow">
              {project.phoneVisuals.map(({ title, src, width, height }) => (
                <img key={title} className="snapshot-composition" src={src} alt={title} width={width} height={height} loading="lazy" decoding="async" />
              ))}
            </div>
          )}
          {project.visuals?.map(({ title, src, width, height }) => {
            const screen = <img className="snapshot-composition" src={src} alt={title} width={width} height={height} loading="lazy" decoding="async" />
            return frameVisuals
              ? <div key={title} className="snapshot-screen-frame">{screen}</div>
              : <Fragment key={title}>{screen}</Fragment>
          })}
          {project.webPreviews?.map(visual => <WebPreview key={visual.title} {...visual} />)}
        </section>

        <RelatedProjects active={id} />
      </div>
    </main>
  )
}
