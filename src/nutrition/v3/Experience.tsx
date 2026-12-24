import { useCallback, useEffect, useEffectEvent, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import mealPlanImage from './meal-plan.webp'

export const assetRoot = import.meta.env.BASE_URL + 'nutrition-v3/'

const slides = [
  { title: 'A small time investment', description: 'A 5-minute questionnaire to save hours of meal planning' },
  { title: 'Tailored to your goals', description: 'From supporting energy levels to planning meals for the whole family' },
  { title: 'Designed by nutritionists', description: 'Specialists from the University of Educational Medicine selected the dishes' },
  { title: 'Order from a recipe in one click', description: 'All the ingredients for a dish are available to order' },
  { title: 'More variety in your meals', description: 'Dietitian-reviewed ready-to-eat options without sugar, gluten or lactose' },
]

type MeasureStops = (viewport: HTMLDivElement) => number[]

const onboardingStops: MeasureStops = viewport => slides.map((_, index) => index * viewport.clientWidth)

const mealPlanStops: MeasureStops = viewport => {
  const height = viewport.querySelector('img')?.offsetHeight ?? 0
  const max = viewport.scrollHeight - viewport.clientHeight
  const clamp = (position: number) => Math.round(Math.max(0, Math.min(max, position)))

  // Move to the day tabs, then put the full-plan order button in the viewport.
  return [0, clamp(height * .18), clamp(height * .81 - viewport.clientHeight * .42)]
}

function useDemoPlayback({
  axis, stops, panelSelector, dwell, duration,
}: {
  axis: 'x' | 'y'
  stops: MeasureStops
  panelSelector: string
  dwell: number
  duration: number
}) {
  const viewport = useRef<HTMLDivElement>(null)
  const animation = useRef<{ frame: number; automatic: boolean } | null>(null)
  const [active, setActive] = useState(0)
  const [visible, setVisible] = useState(false)
  const [pageVisible, setPageVisible] = useState(() => !document.hidden)
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [requested, setRequested] = useState(true)
  const [moving, setMoving] = useState(false)

  const cancelMotion = useCallback(() => {
    if (!animation.current) return
    cancelAnimationFrame(animation.current.frame)
    animation.current = null
    viewport.current?.removeAttribute('data-moving')
    setMoving(false)
  }, [])

  useEffect(() => {
    const node = viewport.current
    const panel = node?.closest(panelSelector)
    if (!panel) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= .25), { threshold: .25 })
    observer.observe(panel)
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = (event: MediaQueryListEvent) => setReducedMotion(event.matches)
    const updatePageVisibility = () => setPageVisible(!document.hidden)
    preference.addEventListener('change', updatePreference)
    document.addEventListener('visibilitychange', updatePageVisibility)
    return () => {
      observer.disconnect()
      preference.removeEventListener('change', updatePreference)
      document.removeEventListener('visibilitychange', updatePageVisibility)
      if (animation.current) cancelAnimationFrame(animation.current.frame)
    }
  }, [panelSelector])

  useEffect(() => {
    if (reducedMotion || ((!visible || !pageVisible) && animation.current?.automatic)) cancelMotion()
  }, [visible, pageVisible, reducedMotion, cancelMotion])

  function updateActive(node: HTMLDivElement) {
    const positions = stops(node)
    const scrollPosition = axis === 'x' ? node.scrollLeft : node.scrollTop
    const index = positions.reduce((result, position, item) => {
      if (!item || position <= 0) return result
      const threshold = axis === 'x'
        ? (positions[item - 1] + position) / 2
        : position - Math.min(node.clientHeight / 4, (position - positions[item - 1]) / 2)
      return scrollPosition >= threshold ? item : result
    }, 0)
    setActive(index)
  }

  function go(index: number, automatic = false, instant = false) {
    const node = viewport.current
    if (!node) return
    cancelMotion()
    const positions = stops(node)
    const target = positions[Math.max(0, Math.min(index, positions.length - 1))]
    const property = axis === 'x' ? 'scrollLeft' : 'scrollTop'
    const start = node[property]
    if (instant || reducedMotion || Math.abs(target - start) < 1) {
      node[property] = target
      updateActive(node)
      return
    }

    node.setAttribute('data-moving', '')
    setMoving(true)
    const started = performance.now()
    const render = (time: number) => {
      const elapsed = Math.min(1, (time - started) / duration)
      const eased = elapsed * elapsed * (3 - 2 * elapsed)
      node[property] = start + (target - start) * eased
      if (elapsed < 1) {
        animation.current = { frame: requestAnimationFrame(render), automatic }
      } else {
        animation.current = null
        node.removeAttribute('data-moving')
        setMoving(false)
        updateActive(node)
      }
    }
    animation.current = { frame: requestAnimationFrame(render), automatic }
  }

  const advance = useEffectEvent(() => {
    const node = viewport.current
    if (!node) return
    const positions = stops(node)
    if (active < positions.length - 1) {
      // The lazy-loaded long image must have a scrollable range before playback starts.
      if (positions[active + 1] > positions[active]) go(active + 1, true)
      else setRequested(false)
    } else {
      setRequested(false)
    }
  })

  const playing = requested && !reducedMotion
  useEffect(() => {
    if (!playing || !visible || !pageVisible || moving) return
    const timer = window.setTimeout(advance, dwell)
    return () => clearTimeout(timer)
  }, [active, dwell, moving, pageVisible, playing, visible])

  function pause() {
    setRequested(false)
    cancelMotion()
  }

  function toggle() {
    if (requested) {
      pause()
      return
    }
    const node = viewport.current
    if (node && active === stops(node).length - 1) go(0, false, true)
    setRequested(true)
  }

  function select(index: number) {
    pause()
    go(index)
  }

  return { viewport, active, playing, reducedMotion, pause, toggle, select, updateActive }
}

function PlaybackButton({ playing, reducedMotion, controls, toggle }: {
  playing: boolean
  reducedMotion: boolean
  controls: string
  toggle: () => void
}) {
  const label = reducedMotion ? 'Autoplay disabled by reduced motion preference' : playing ? 'Pause autoplay' : 'Play demonstration'
  return <button type="button" className="nv-demo-playback" aria-label={label} title={label} aria-controls={controls} onClick={toggle} disabled={reducedMotion}>
    <span aria-hidden="true">{playing ? 'Ⅱ' : '▶'}</span>
  </button>
}

export function Onboarding({ children, deviceStyle, detailsStyle }: {
  children: ReactNode
  deviceStyle: CSSProperties
  detailsStyle: CSSProperties
}) {
  const demo = useDemoPlayback({ axis: 'x', stops: onboardingStops, panelSelector: '.nv-onboarding-panel', dwell: 4500, duration: 450 })
  const { active, pause, select } = demo
  const carouselId = useId()
  const slide = slides[active]

  return <>
    {children}
    <div className="nv-slot nv-onboarding" style={deviceStyle}>
      <div className="nv-onboarding-device">
        <div className="nv-onboarding-track" id={carouselId} role="region" aria-label="Onboarding preview" tabIndex={0} ref={demo.viewport}
          onScroll={event => demo.updateActive(event.currentTarget)}
          onFocus={pause} onPointerDown={pause} onWheel={pause}
          onKeyDown={event => {
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
              event.preventDefault()
              select(active + (event.key === 'ArrowRight' ? 1 : -1))
            } else if (['Home', 'End', 'PageUp', 'PageDown', ' '].includes(event.key)) {
              pause()
            }
          }}>
          {slides.map(({ title }, index) => <div className="nv-onboarding-slide" key={title}>
            <img src={assetRoot + 'onboarding-' + (index + 1) + '.webp'} width="208" height="444" alt={title} loading="lazy" />
            {index < slides.length - 1 && <button className="nv-onboarding-cta" aria-label={'Next onboarding screen: ' + slides[index + 1].title} tabIndex={active === index ? 0 : -1} onClick={() => select(index + 1)} />}
          </div>)}
        </div>
      </div>
      <div className="nv-onboarding-controls">
        <button type="button" aria-label="Previous onboarding screen" aria-controls={carouselId} onClick={() => select(active - 1)} disabled={active === 0}>‹</button>
        <PlaybackButton playing={demo.playing} reducedMotion={demo.reducedMotion} controls={carouselId} toggle={demo.toggle} />
        <button type="button" aria-label="Next onboarding screen" aria-controls={carouselId} onClick={() => select(active + 1)} disabled={active === slides.length - 1}>›</button>
      </div>
    </div>
    <div className="nv-slot nv-onboarding-details" style={detailsStyle} aria-live={demo.playing ? 'off' : 'polite'}>
      <span className="nv-onboarding-label">{String(active + 1).padStart(2, '0')}/ 05</span>
      <h3>{slide.title}</h3>
      <p>{slide.description}</p>
    </div>
  </>
}

export function MealPlan({ explanations }: { explanations: ReactNode[] }) {
  const demo = useDemoPlayback({ axis: 'y', stops: mealPlanStops, panelSelector: '.nv-meal', dwell: 3500, duration: 850 })
  const planId = useId()

  return <>
    <div className="nv-meal-device">
      <div className="nv-meal-viewport" id={planId} role="region" aria-label="Scrollable meal plan preview" tabIndex={0}
        ref={demo.viewport} onScroll={event => demo.updateActive(event.currentTarget)}
        onFocus={demo.pause} onWheel={demo.pause} onPointerDown={demo.pause}
        onKeyDown={event => {
          if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key)) demo.pause()
        }}>
        <img src={mealPlanImage} alt="Continuous meal plan, from personalized nutrition targets to ordering the full plan" width="750" height="8506" loading="lazy" />
      </div>
      <div className="nv-meal-controls">
        <PlaybackButton playing={demo.playing} reducedMotion={demo.reducedMotion} controls={planId} toggle={demo.toggle} />
      </div>
    </div>
    <div className="nv-meal-details" aria-live={demo.playing ? 'off' : 'polite'}>{explanations[demo.active]}</div>
  </>
}
