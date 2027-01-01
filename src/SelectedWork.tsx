import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type TouchEvent } from 'react'
import { copy, type Language } from './content'
import { clamp, deckFoldAngle, deckPose, mix, swipeSteps } from './deckMotion'
import { selectedProjects } from './selectedProjects'
import { CaseBackArrow } from './CaseBackLink'
import { ProjectArrow } from './OtherProjects'
import './selected-work-mobile.css'
import { nutritionTitles } from './nutrition/content'
import { nutritionUrl } from './nutrition/route'
import { isSameTabClick, saveWorkPosition, takeWorkReturn, workHistoryPosition } from './workReturn'
import folderBack from './assets/selected-work/folder-back.webp'
import folderFront from './assets/selected-work/folder-front.svg'

const last = selectedProjects.length - 1
const foldSteps = 1.15
const totalSteps = last + foldSteps * 2 + .5
const detailEasing = 'cubic-bezier(.38,0,.25,1)'
const smoothStep = (value: number) => value * value * (3 - 2 * value)

function ProjectVisual({ project, alt = '', showDescription = false }: { project: (typeof selectedProjects)[number]; alt?: string; showDescription?: boolean }) {
  const { coverDescription, coverHeading, coverMetrics } = project
  const copyTop = coverHeading ? 201 : coverDescription.top
  const copyBottom = coverMetrics?.bottom ?? coverDescription.top + coverDescription.originalHeight
  const copyStyle = {
    '--work-copy-top': `${copyTop / 728 * 100}%`,
    '--work-copy-mask-height': `${(copyBottom - copyTop) / 728 * 100}%`,
    '--work-metrics-source-top': coverMetrics ? `calc(${coverMetrics.top} / 1280 * 100cqw)` : undefined,
    '--work-metrics-height': coverMetrics ? `calc(${coverMetrics.bottom - coverMetrics.top} / 1280 * 100cqw)` : undefined,
  } as CSSProperties

  return <span className="work-project-visual">
    <img className="work-cover" src={project.image} alt={alt} width={1280} height={728} draggable={false} />
    {showDescription && <span className="work-cover-copy" style={copyStyle}>
      {coverHeading && <span className="work-cover-heading" role="heading" aria-level={3}>{coverHeading}</span>}
      <span className="work-cover-description" data-compact={coverDescription.compact || undefined}>{coverDescription.text}</span>
      {coverMetrics && <span className="work-cover-metrics" aria-hidden="true">
        <img src={project.image} alt="" width={1280} height={728} draggable={false} />
      </span>}
    </span>}
  </span>
}

const mobileWorkQuery = '(max-width: 760px)'

function subscribeToMobileWork(onChange: () => void) {
  const media = window.matchMedia(mobileWorkQuery)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

type WorkProject = (typeof selectedProjects)[number]

function workAction(language: Language) {
  return language === 'ru' ? 'Смотреть проект' : 'View Project'
}

function workHref(item: WorkProject, language: Language) {
  return item.caseHref?.startsWith('?project=') ? item.caseHref : nutritionUrl(language)
}

function workTitle(item: WorkProject, language: Language) {
  return item.caseHref === nutritionUrl() && language === 'ru' ? nutritionTitles.ru : item.title
}

function MobileSelectedWork({ language }: { language: Language }) {
  const list = useRef<HTMLDivElement>(null)
  const returnVisit = useRef<ReturnType<typeof takeWorkReturn> | null>(null)

  useLayoutEffect(() => {
    const restore = (entry: NonNullable<ReturnType<typeof takeWorkReturn>>) => {
      const card = list.current?.children[entry.index]
      if (!card) return
      if (location.href !== entry.home) history.replaceState(history.state, '', entry.home)
      card.scrollIntoView({ block: 'start', behavior: 'instant' })
    }
    if (returnVisit.current === null) returnVisit.current = takeWorkReturn()
    if (returnVisit.current) restore(returnVisit.current)

    const onPageShow = (event: PageTransitionEvent) => {
      const entry = event.persisted ? workHistoryPosition() : undefined
      if (entry) restore(entry)
    }
    window.addEventListener('pageshow', onPageShow)
    return () => window.removeEventListener('pageshow', onPageShow)
  }, [])

  return <div ref={list} className="work-mobile-list">
    {selectedProjects.map((item, index) => {
      const title = workTitle(item, language)
      const action = workAction(language)
      const { category, tags, heading, metrics } = item.mobileCard
      return <article key={item.title} className="work-mobile-card" style={{ '--work-accent': item.glow } as CSSProperties}>
        <div className="work-mobile-top">
          <p className="work-mobile-name">{title}</p>
          {item.caseHref
            ? <a className="work-mobile-action" href={workHref(item, language)} aria-label={`${action}: ${title}`}
                onClick={event => {
                  if (isSameTabClick(event)) saveWorkPosition(event.currentTarget.href, index, foldSteps + index)
                }}>
                <span className="work-mobile-arrow"><ProjectArrow size={20} /></span>
              </a>
            : <span className="work-mobile-status">{language === 'ru' ? 'Скоро' : 'Coming soon'}</span>}
        </div>
        <div className="work-mobile-visual">
          <img src={item.image} alt={`${title} — interface preview`} width={1280} height={728}
            loading={index === 0 ? undefined : 'lazy'} decoding="async" />
        </div>
        <div className="work-mobile-body">
          <p className="work-mobile-category">{category}</p>
          <ul className="work-mobile-tags" aria-label="Project tags">
            {tags.map(tag => <li key={tag}>{tag}</li>)}
          </ul>
          <h3>{item.coverHeading ?? heading}</h3>
          <p className="work-mobile-description">{item.coverDescription.text}</p>
          {metrics && <dl className="work-mobile-metrics">
            {metrics.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>}
        </div>
      </article>
    })}
  </div>
}

export default function SelectedWork({ language }: { language: Language }) {
  const mobile = useSyncExternalStore(subscribeToMobileWork, () => window.matchMedia(mobileWorkQuery).matches)
  return (
    <section id="work" className="selected-section work-gallery" aria-labelledby="selected-title">
      <div className="section-heading">
        <h2 id="selected-title"><span className="section-index">Case/01</span>Selected Projects</h2>
      </div>
      {mobile ? <MobileSelectedWork language={language} /> : <DesktopSelectedWork language={language} />}
    </section>
  )
}

function DesktopSelectedWork({ language }: { language: Language }) {
  const text = copy[language]
  const projectAction = workAction(language)
  const projectHref = (item: WorkProject) => workHref(item, language)
  const projectTitle = (item: WorkProject) => workTitle(item, language)
  const [detail, setDetail] = useState<number | null>(null)
  const track = useRef<HTMLDivElement>(null)
  const scene = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const deck = useRef<HTMLDivElement>(null)
  const cards = useRef<HTMLDivElement[]>([])
  const dialog = useRef<HTMLDialogElement>(null)
  const detailPanel = useRef<HTMLDivElement>(null)
  const back = useRef<HTMLButtonElement>(null)
  const animations = useRef<Animation[]>([])
  const phase = useRef<'stack' | 'opening' | 'detail' | 'closing'>('stack')
  const hover = useRef<number | null>(null)
  const focus = useRef<number | null>(null)
  const touchSelection = useRef<number | null>(null)
  const pointer = useRef<{ x: number; y: number } | null>(null)
  const touch = useRef<{ x: number; y: number; index: number; selected: boolean; step: number } | null>(null)
  const swipeEnd = useRef(-Infinity)
  const schedule = useRef(() => {})
  const returnIndex = useRef(0)
  const returnScroll = useRef(0)
  const returnVisit = useRef<ReturnType<typeof takeWorkReturn> | null>(null)
  const restoredCard = useRef<{ index: number; y: number } | null>(null)

  const scrollMetrics = () => {
    const bounds = track.current!.getBoundingClientRect()
    const height = scene.current!.clientHeight
    const interval = Math.max(1, (bounds.height - height) / totalSteps)
    const progress = clamp(-bounds.top / interval, 0, totalSteps)
    return { height, interval, start: window.scrollY + bounds.top, progress, position: clamp(progress - foldSteps, 0, last), pinned: bounds.top <= 1 && bounds.bottom >= height - 1 }
  }

  useLayoutEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let previous = 0
    let position = 0
    let scrollProgress = 0
    let poses: number[][] = []
    let eased: number[][] = []
    const header = document.querySelector<HTMLElement>('.folio-header')

    const draw = (time: number) => {
      frame = 0
      if (phase.current !== 'stack') return
      const { position: target, progress } = scrollMetrics()
      const dt = previous ? clamp(time - previous, 1, 64) : 16
      const response = (ms: number) => reduced.matches ? 1 : 1 - Math.exp(-dt / ms)
      position = Math.abs(position - target) < .0005 ? target : mix(position, target, response(78))
      scrollProgress = Math.abs(scrollProgress - progress) < .0005 ? progress : mix(scrollProgress, progress, response(78))
      const fold = Math.min(clamp(scrollProgress / foldSteps, 0, 1), clamp((totalSteps - .5 - scrollProgress) / foldSteps, 0, 1))
      const openness = smoothStep(fold)
      const stageElement = stage.current!
      stageElement.style.setProperty('--folder-open', String(reduced.matches ? Number(openness > .5) : openness))
      const entryProgress = smoothStep(clamp(scrollProgress / foldSteps, 0, 1))
      stageElement.style.setProperty('--folder-entry', String(1 - entryProgress))
      const coverTurn = openness
      stageElement.style.setProperty('--folder-angle', `${reduced.matches ? 0 : coverTurn * deckFoldAngle}deg`)
      deck.current!.inert = openness < .999
      const selected = openness >= .999 ? focus.current ?? hover.current ?? touchSelection.current ?? restoredCard.current?.index ?? Math.round(position) : null
      const label = selected ?? Math.round(position)
      const reveal = smoothStep(clamp((openness - .68) / .32, 0, 1))

      const height = deck.current!.clientHeight
      const cardHeight = cards.current[0].offsetHeight
      const deckTop = deck.current!.getBoundingClientRect().top
      const sceneTop = scene.current!.getBoundingClientRect().top
      const headerInset = clamp((header?.getBoundingClientRect().bottom ?? sceneTop) - sceneTop, 0, height * .2)
      const topLimit = sceneTop + headerInset + 10 - (deckTop + height / 2)
      const topBand = Math.max(1, height * .025)
      const closedFront = scrollProgress > totalSteps / 2 ? last : 0
      let moving = position !== target || scrollProgress !== progress
      const frameCards = cards.current.map((card, index) => {
        const rank = index >= label ? index - label : last - index
        const layer = last - rank
        const closedLayer = last - Math.abs(index - closedFront)
        const fanPose = deckPose(index, position, null, layer, last, height, cardHeight, topLimit, reduced.matches)
        const previewPose = deckPose(index, position, label, layer, last, height, cardHeight, topLimit, reduced.matches)
        // The real project tab remains part of its card throughout the fold.
        const closedScale = .86 + closedLayer * .018
        const closedPose = [height * .13 + closedLayer * height * .008, -30 + closedLayer * 6, 0, closedScale, closedScale]
        const paintLayer = mix(closedLayer, layer, openness)
        const goal = fanPose.map((value, axis) => mix(mix(closedPose[axis], value, openness), previewPose[axis], reveal))
        const amount = response(index === label ? 105 : 72)
        const interpolate = (from: number[] | undefined, to: number[]) => to.map((value, axis) => {
          const old = from?.[axis]
          if (old === undefined || Math.abs(old - value) < (axis > 2 ? .001 : .1)) return value
          return mix(old, value, amount)
        })
        eased[index] = interpolate(eased[index], goal)
        const pose = interpolate(poses[index], eased[index])
        poses[index] = pose
        const [y, z, angle, scaleX, scaleY] = pose
        // Keep the nearest projected edge inside the shared folder width.
        const radians = angle * Math.PI / 180
        const topOffset = -cardHeight * scaleY / 2
        const topDepth = topOffset * Math.sin(radians) / 1240
        const projectedDepth = Math.abs(topDepth) * 1240
        const fit = Math.min(1, (1 - z / 1240) / (scaleX + projectedDepth / 1240))
        const cameraDepth = 1 - z / 1240
        const depthScale = cameraDepth - fit * topDepth
        const topSlope = topOffset * Math.cos(radians)
        const projectedTop = (y + fit * topSlope) / depthScale
        const projectedWidth = scaleX * fit / depthScale
        moving ||= pose.some((value, axis) => value !== goal[axis]) || eased[index].some((value, axis) => value !== goal[axis])
        return { card, index, paintLayer, z, angle, scaleX, scaleY, fit, cameraDepth, topDepth, topSlope, projectedTop, projectedWidth }
      })

      const frontCard = frameCards.reduce((front, card) => card.paintLayer > front.paintLayer ? card : front)
      const backCard = frameCards.reduce((back, card) => card.paintLayer < back.paintLayer ? card : back)
      const layerSpan = Math.max(1, frontCard.paintLayer - backCard.paintLayer)
      const backWidth = Math.min(backCard.projectedWidth, frontCard.projectedWidth * (1 - .025 * layerSpan))
      const tabSpacing = height * mix(.009, .049, openness)
      const fanTop = Math.max(frontCard.projectedTop, topLimit + topBand + frontCard.paintLayer * tabSpacing)
      frameCards.forEach(({ card, index, paintLayer, z, angle, scaleX, scaleY, fit, cameraDepth, topDepth, topSlope, projectedTop }) => {
        const behind = frontCard.paintLayer - paintLayer
        const alignedTop = fanTop - behind * tabSpacing
        const top = mix(projectedTop, alignedTop, 1 - reveal)
        // Compress the upper part of the fan smoothly so adjacent tabs stay in order.
        const boundedTop = top < topLimit + topBand
          ? topLimit + topBand * Math.exp((top - topLimit - topBand) / topBand)
          : top
        // Space projected widths evenly between the front and back of the fan.
        const width = mix(frontCard.projectedWidth, backWidth, behind / layerSpan)
        const widthFit = width * cameraDepth / (scaleX + width * topDepth)
        const finalFit = mix(widthFit, fit, reveal)
        const boundedY = boundedTop * (cameraDepth - finalFit * topDepth) - finalFit * topSlope
        card.style.zIndex = String(Math.round(paintLayer * 100))
        card.toggleAttribute('data-stowed', index !== label && reveal >= .999)
        card.style.transform = `translate3d(0, ${boundedY}px, ${z}px) rotateX(${angle}deg) scale(${scaleX * finalFit}, ${scaleY * finalFit})`
        card.style.setProperty('--shade', String(Math.min(.16, Math.abs(index - (selected ?? position)) * .02)))
      })
      previous = moving ? time : 0
      if (moving) schedule.current()
    }

    schedule.current = () => {
      if (!frame && phase.current === 'stack') frame = requestAnimationFrame(draw)
    }
    const restore = (entry: NonNullable<ReturnType<typeof workHistoryPosition>>) => {
      const { start, interval } = scrollMetrics()
      window.scrollTo({ top: start + entry.progress * interval, behavior: 'instant' })
      restoredCard.current = { index: entry.index, y: window.scrollY }
      const metrics = scrollMetrics()
      position = metrics.position
      scrollProgress = metrics.progress
      previous = 0
      poses = []
      eased = []
      cancelAnimationFrame(frame)
      draw(performance.now())
    }

    if (returnVisit.current === null) returnVisit.current = takeWorkReturn()
    const entry = returnVisit.current
    let active = true
    if (entry) {
      if (location.href !== entry.home) history.replaceState(history.state, '', entry.home)
      restore(entry)
      void document.fonts.ready.then(() => {
        if (active && restoredCard.current && Math.abs(window.scrollY - restoredCard.current.y) <= 1) restore(entry)
      })
    }

    const onScroll = () => {
      hover.current = null
      focus.current = null
      pointer.current = null
      if (restoredCard.current && Math.abs(window.scrollY - restoredCard.current.y) > 1) restoredCard.current = null
      if (!touch.current && !scrollMetrics().pinned) touchSelection.current = null
      schedule.current()
    }
    const onPageShow = (event: PageTransitionEvent) => {
      onScroll()
      const saved = event.persisted ? workHistoryPosition() : undefined
      if (saved) restore(saved)
    }
    const observer = new ResizeObserver(() => {
      poses = []
      eased = []
      const metrics = scrollMetrics()
      position = metrics.position
      scrollProgress = metrics.progress
      schedule.current()
    })
    const galleryPanel = stage.current!
    const casePanel = detailPanel.current!
    const captureSwipe = (event: globalThis.TouchEvent) => {
      const gesture = touch.current
      const finger = event.touches[0]
      if (!gesture || !finger || event.touches.length !== 1 || !event.cancelable) return
      const delta = gesture.y - finger.clientY
      if (Math.abs(delta) < 8 || Math.abs(delta) <= Math.abs(gesture.x - finger.clientX)) return
      if (event.currentTarget === casePanel) {
        if (casePanel.scrollHeight <= casePanel.clientHeight) event.preventDefault()
      } else if (gesture.selected) {
        if ((gesture.index === 0 && delta < 0) || (gesture.index === last && delta > 0)) {
          touch.current = null
          touchSelection.current = null
          schedule.current()
        } else event.preventDefault()
      }
    }
    galleryPanel.addEventListener('touchmove', captureSwipe, { passive: false })
    casePanel.addEventListener('touchmove', captureSwipe, { passive: false })
    observer.observe(scene.current!)
    observer.observe(stage.current!)
    observer.observe(cards.current[0])
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pageshow', onPageShow)
    reduced.addEventListener('change', schedule.current)
    const scheduleDraw = schedule.current
    scheduleDraw()
    return () => {
      active = false
      observer.disconnect()
      galleryPanel.removeEventListener('touchmove', captureSwipe)
      casePanel.removeEventListener('touchmove', captureSwipe)
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pageshow', onPageShow)
      reduced.removeEventListener('change', scheduleDraw)
      animations.current.forEach(animation => animation.cancel())
      document.documentElement.classList.remove('work-detail-open')
      schedule.current = () => {}
    }
  }, [])

  useEffect(() => {
    if (detail === null || phase.current !== 'opening') return
    const caseDialog = dialog.current!
    const outgoing = scene.current!.closest<HTMLElement>('.page') ?? scene.current!
    caseDialog.showModal()
    detailPanel.current!.scrollTop = 0
    back.current!.focus({ preventScroll: true })
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const travel = caseDialog.clientHeight
    const options: KeyframeAnimationOptions = { duration: reduced ? 110 : 620, easing: detailEasing, fill: 'both' }
    animations.current = [
      outgoing.animate(reduced ? [{ opacity: 1 }, { opacity: 1 }] : [{ transform: 'translateY(0)' }, { transform: `translateY(${-travel}px)` }], options),
      detailPanel.current!.animate(reduced ? [{ opacity: 0 }, { opacity: 1 }] : [{ transform: `translateY(${travel}px)` }, { transform: 'translateY(0)' }], options),
    ]
    void Promise.all(animations.current.map(animation => animation.finished)).then(() => {
      if (phase.current === 'opening') phase.current = 'detail'
    }, () => {})
  }, [detail])

  const open = (index: number) => {
    if (phase.current !== 'stack' || performance.now() - swipeEnd.current < 350) return
    returnIndex.current = index
    returnScroll.current = window.scrollY
    hover.current = focus.current = touchSelection.current = null
    phase.current = 'opening'
    document.documentElement.classList.add('work-detail-open')
    setDetail(index)
  }

  useEffect(() => {
    const requestedProject = new URLSearchParams(window.location.search).get('project')
    const projectIndex = selectedProjects.findIndex(project => project.title.toLowerCase().replaceAll(' ', '-') === requestedProject)
    if (projectIndex < 0 || selectedProjects[projectIndex].caseHref || selectedProjects[projectIndex].comingSoon) return
    const frame = requestAnimationFrame(() => open(projectIndex))
    return () => cancelAnimationFrame(frame)
  }, [])

  const close = async () => {
    if (phase.current !== 'opening' && phase.current !== 'detail') return
    phase.current = 'closing'
    const slides = animations.current
    slides.forEach(animation => animation.reverse())
    await Promise.allSettled(slides.map(animation => animation.finished))
    if (!dialog.current) return
    dialog.current.close()
    slides.forEach(animation => animation.cancel())
    animations.current = []
    document.documentElement.classList.remove('work-detail-open')
    window.scrollTo({ top: returnScroll.current, behavior: 'instant' })
    cards.current[returnIndex.current].focus({ preventScroll: true })
    setDetail(null)
    phase.current = 'stack'
    schedule.current()
  }

  const startTouch = (event: TouchEvent, inDetail = false) => {
    if (event.touches.length !== 1 || (inDetail ? phase.current !== 'detail' : !scrollMetrics().pinned)) return
    const { clientX: x, clientY: y } = event.touches[0]
    touch.current = { x, y, index: inDetail ? detail! : touchSelection.current ?? Math.round(scrollMetrics().position), selected: touchSelection.current !== null, step: 0 }
  }

  const moveTouch = (event: TouchEvent) => {
    const gesture = touch.current
    if (!gesture?.selected || event.touches.length !== 1) return
    const finger = event.touches[0]
    const steps = swipeSteps(gesture.y - finger.clientY, gesture.x - finger.clientX, scene.current!.clientHeight)
    if (steps === gesture.step) return
    gesture.step = steps
    touchSelection.current = clamp(gesture.index + steps, 0, last)
    schedule.current()
  }

  const finishTouch = (event: TouchEvent, inDetail = false) => {
    const gesture = touch.current
    touch.current = null
    const finger = event.changedTouches[0]
    if (!gesture || !finger || event.touches.length !== 0) return
    const { start, height, interval, position } = scrollMetrics()
    const steps = swipeSteps(gesture.y - finger.clientY, gesture.x - finger.clientX, height)
    if (!steps) return
    swipeEnd.current = performance.now()
    const index = clamp(gesture.index + steps, 0, last)
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (inDetail && phase.current === 'detail' && detail !== index) {
      setDetail(index)
      const panel = detailPanel.current!
      panel.scrollTop = 0
      if (!reduced) panel.querySelector('.work-detail-body')?.animate([
        { transform: `translateY(${Math.sign(steps) * 24}px)`, opacity: .72 },
        { transform: 'translateY(0)', opacity: 1 },
      ], { duration: 180, easing: 'ease-out' })
    } else if (!inDetail && (gesture.selected || Math.sign(steps) * (index - position) > .06)) {
      window.scrollTo({ top: start + (foldSteps + index) * interval, behavior: reduced ? 'instant' : 'smooth' })
    }
  }

  const project = detail === null ? null : selectedProjects[detail]
  return (
    <>
      <div ref={track} className="work-track" style={{ '--work-steps': totalSteps } as CSSProperties}>
        <div ref={scene} className="work-scene">
          <div ref={stage} className="work-panel"
            onPointerMove={event => {
              if (event.pointerType === 'touch' || event.buttons || phase.current !== 'stack') return
              const point = { x: event.clientX, y: event.clientY }
              const previous = pointer.current
              if (previous && Math.hypot(point.x - previous.x, point.y - previous.y) < 5) return
              pointer.current = point
              const card = (event.target as Element).closest<HTMLElement>('[data-work-index]')
              if (card) hover.current = Number(card.dataset.workIndex)
              schedule.current()
            }}
            onPointerLeave={() => { hover.current = pointer.current = null; schedule.current() }}
            onTouchStart={event => startTouch(event)}
            onTouchMove={moveTouch}
            onTouchEnd={event => finishTouch(event)}
            onTouchCancel={() => { touch.current = null; schedule.current() }}>
            <div className="work-assembly">
            <div className="work-folder work-folder-back" aria-hidden="true">
              <img className="work-folder-back-cover" src={folderBack} alt="" draggable={false} />
            </div>
            <div ref={deck} className="work-deck" inert>
              {selectedProjects.map((item, index) => (
                <div key={item.title} ref={element => { if (element) cards.current[index] = element }}
                  tabIndex={-1} className="work-card" style={{ zIndex: last - index, "--project-glow": item.glow, "--project-pulse-delay": `${index * -.8}s` } as CSSProperties}
                  data-work-index={index}
                  aria-label={projectTitle(item)}
                  onFocus={event => { if (phase.current === 'stack' && event.target.matches(':focus-visible')) { focus.current = index; schedule.current() } }}
                  onBlur={() => { if (focus.current === index) focus.current = null; schedule.current() }}
                  onClick={item.caseHref ? event => {
                    if (!(event.target as Element).closest('a') && isSameTabClick(event) && performance.now() - swipeEnd.current >= 350) {
                      const href = projectHref(item)
                      saveWorkPosition(href, index, scrollMetrics().progress)
                      window.location.assign(href)
                    }
                  } : undefined}
                  >
                  <ProjectVisual project={item} showDescription />
                  {item.caseHref
                    ? <a className="work-case-cta" href={projectHref(item)} aria-label={`${projectAction}: ${projectTitle(item)}`}
                        onClick={event => {
                          if (isSameTabClick(event)) saveWorkPosition(event.currentTarget.href, index, scrollMetrics().progress)
                        }}>{projectAction}</a>
                    : <span className="work-case-status">{language === 'ru' ? 'Скоро' : 'Coming soon'}</span>}
                </div>
              ))}
            </div>
            <div className="work-folder work-folder-front" aria-hidden="true">
              <img className="work-folder-face" src={folderFront} alt="" draggable={false} />
              <svg className="work-folder-ink" viewBox="0 0 866 910" textRendering="geometricPrecision">
                <text x="3" y="52" fontSize="54" textLength="449" lengthAdjust="spacingAndGlyphs">OLGA ANTSINOVA</text>
                <text className="work-folder-title" x="0" y="474" fontSize="324" textLength="710" lengthAdjust="spacing">Work</text>
                <text x="3" y="726" fontSize="78" textLength="389" lengthAdjust="spacingAndGlyphs">2021–2026</text>
                <text x="3" y="898" fontSize="54" textLength="844" lengthAdjust="spacingAndGlyphs">Five projects across product design</text>
              </svg>
            </div>
            </div>
          </div>
        </div>
      </div>
      <dialog ref={dialog} className="work-dialog" aria-labelledby="work-case-title" onCancel={event => { event.preventDefault(); void close() }}>
        <div ref={detailPanel} className="work-detail" onTouchStart={event => startTouch(event, true)}
          onTouchEnd={event => finishTouch(event, true)} onTouchCancel={() => { touch.current = null }}>
          <div className="work-detail-nav">
            <button ref={back} type="button" onClick={() => void close()}><CaseBackArrow /><span>{language === 'ru' ? 'К проектам' : 'Back to projects'}</span></button>
            <span>{text.details}</span>
          </div>
          {project && detail !== null && <div className="work-detail-body">
            <div className="work-detail-intro">
              <div><small>{project.category}</small><h2 id="work-case-title">{projectTitle(project)}</h2></div>
              <p lang="en">{project.description}</p>
            </div>
            {project.caseHref && <a className="work-case-cta" href={projectHref(project)}>{projectAction}</a>}
            <div className="work-case-visual"><ProjectVisual project={project} alt={`${text.preview}: ${projectTitle(project)}`} /></div>
          </div>}
        </div>
      </dialog>
    </>
  )
}
