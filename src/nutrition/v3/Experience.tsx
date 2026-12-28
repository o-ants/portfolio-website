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

// Artwork starts in the original 416 × 888 screen exports. The first screen is the alignment reference.
const illustrationStarts = [168, 224, 226, 198, 186]
const firstScreen = assetRoot + 'onboarding-1.webp'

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
  axis, stops, dwell, duration,
}: {
  axis: 'x' | 'y'
  stops: MeasureStops
  dwell: number
  duration: number
}) {
  const viewport = useRef<HTMLDivElement>(null)
  const animation = useRef<{ frame: number; automatic: boolean } | null>(null)
  const [active, setActive] = useState(0)
  const [visible, setVisible] = useState(false)
  const [ready, setReady] = useState(axis === 'x')
  const [pageVisible, setPageVisible] = useState(() => !document.hidden)
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [playback, setPlayback] = useState<'auto' | 'manual' | 'paused'>('auto')
  const visited = useRef(false)
  const betweenCycles = useRef(false)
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
    if (!node) return
    const checkVisibility = () => {
      const { top, bottom } = node.getBoundingClientRect()
      setVisible(bottom > 0 && top < window.innerHeight)
    }
    const observer = new IntersectionObserver(checkVisibility)
    observer.observe(node)
    window.addEventListener('scroll', checkVisibility, { passive: true })
    window.addEventListener('resize', checkVisibility)
    checkVisibility()
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = (event: MediaQueryListEvent) => setReducedMotion(event.matches)
    const updatePageVisibility = () => setPageVisible(!document.hidden)
    preference.addEventListener('change', updatePreference)
    document.addEventListener('visibilitychange', updatePageVisibility)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', checkVisibility)
      window.removeEventListener('resize', checkVisibility)
      preference.removeEventListener('change', updatePreference)
      document.removeEventListener('visibilitychange', updatePageVisibility)
      if (animation.current) cancelAnimationFrame(animation.current.frame)
    }
  }, [])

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
    // Keep the longer automatic scroll leg at a readable speed.
    const transitionTime = axis === 'y' && automatic
      ? Math.max(duration, Math.abs(target - start) / .18)
      : duration
    const started = performance.now()
    const render = (time: number) => {
      const elapsed = Math.min(1, (time - started) / transitionTime)
      const eased = axis === 'y' && automatic ? elapsed : elapsed * elapsed * (3 - 2 * elapsed)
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
    betweenCycles.current = active === positions.length - 1
    if (betweenCycles.current) go(0, true, true)
    else go(active + 1, true)
  })

  const resetForNextVisit = useEffectEvent(() => {
    if (playback === 'paused' || reducedMotion) return
    betweenCycles.current = false
    go(0, false, true)
    setPlayback('auto')
  })

  useEffect(() => {
    if (visible) {
      visited.current = true
    } else if (visited.current) {
      visited.current = false
      resetForNextVisit()
    }
  }, [visible])

  const playing = playback === 'auto' && !reducedMotion
  useEffect(() => {
    if (!playing || !visible || !pageVisible || !ready || moving) return
    if (active === 0 && !betweenCycles.current) {
      advance()
      return
    }
    const timer = window.setTimeout(advance, dwell)
    return () => clearTimeout(timer)
  }, [active, dwell, moving, pageVisible, playing, ready, visible])

  function pause() {
    setPlayback(current => current === 'paused' ? current : 'manual')
    cancelMotion()
  }

  function toggle() {
    const node = viewport.current
    if (playback === 'auto') {
      node?.setAttribute('data-paused', '')
      setPlayback('paused')
      cancelMotion()
      return
    }
    node?.removeAttribute('data-paused')
    if (node && active === stops(node).length - 1) go(0, false, true)
    setPlayback('auto')
  }

  function select(index: number) {
    pause()
    go(index)
  }

  return { viewport, active, playing, reducedMotion, pause, toggle, select, updateActive, markReady: () => setReady(true) }
}

function DemoControls({ demo, controls, count, label }: {
  demo: ReturnType<typeof useDemoPlayback>
  controls: string
  count: number
  label: string
}) {
  const { active, playing, reducedMotion, select, toggle } = demo
  const playbackLabel = reducedMotion ? 'Autoplay disabled by reduced motion preference' : playing ? 'Pause autoplay' : 'Play demonstration'
  return <div className="nv-demo-controls" role="group" aria-label={label + ' controls'}>
    <button type="button" className="nv-demo-round" aria-label={'Previous ' + label} aria-controls={controls} onClick={() => select(active - 1)} disabled={active === 0}>
      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M7.5 2.5 4.5 6l3 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </button>
    <div className="nv-demo-steps">
      {Array.from({ length: count }, (_, index) => <button type="button" key={index} aria-label={'Show ' + label + ' ' + (index + 1) + ' of ' + count}
        aria-controls={controls} aria-current={index === active ? 'step' : undefined} onClick={() => select(index)} />)}
    </div>
    <button type="button" className="nv-demo-round" aria-label={'Next ' + label} aria-controls={controls} onClick={() => select(active + 1)} disabled={active === count - 1}>
      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M4.5 2.5 7.5 6l-3 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </button>
    <button type="button" className="nv-demo-round nv-demo-playback" aria-label={playbackLabel} title={playbackLabel} aria-controls={controls} onClick={toggle} disabled={reducedMotion}>
      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14">
        {playing
          ? <path d="M5 3.5v7m4-7v7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          : <path d="M5 3.25 11.25 7 5 10.75Z" fill="currentColor" stroke="currentColor" strokeLinejoin="round" />}
      </svg>
    </button>
  </div>
}

export function Onboarding({ children, deviceStyle, detailsStyle }: {
  children: ReactNode
  deviceStyle: CSSProperties
  detailsStyle: CSSProperties
}) {
  const demo = useDemoPlayback({ axis: 'x', stops: onboardingStops, dwell: 1800, duration: 350 })
  const { active, pause, select } = demo
  const carouselId = useId()

  return <>
    {children}
    <div className="nv-slot nv-onboarding" style={deviceStyle}>
      <div className="nv-onboarding-device">
        <div className="nv-onboarding-track" id={carouselId} role="region" aria-label="Onboarding preview" tabIndex={0} ref={demo.viewport}
          onScroll={event => demo.updateActive(event.currentTarget)}
          onFocus={pause} onPointerDown={pause}
          onWheel={event => { if (event.deltaX || event.shiftKey) pause() }}
          onKeyDown={event => {
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
              event.preventDefault()
              select(active + (event.key === 'ArrowRight' ? 1 : -1))
            } else if (['Home', 'End', 'PageUp', 'PageDown', ' '].includes(event.key)) {
              pause()
            }
          }}>
          {slides.map(({ title }, index) => {
            const screen = assetRoot + 'onboarding-' + (index + 1) + '.webp'
            const style = {
              '--nv-art-start': (illustrationStarts[index] / 888 * 100) + '%',
              '--nv-art-offset': ((illustrationStarts[0] - illustrationStarts[index]) / 888 * 100) + '%',
            } as CSSProperties
            return <div className="nv-onboarding-slide" key={title} style={style}>
              <img className="nv-onboarding-chrome" src={screen} width="208" height="444" alt={title} loading="lazy" />
              <img className="nv-onboarding-art" src={screen} width="208" height="444" alt="" loading="lazy" />
              {index < slides.length - 1 && <>
                <span className="nv-onboarding-skip-label" aria-hidden="true" style={{ backgroundImage: 'url(' + firstScreen + ')' }} />
                <button type="button" className="nv-onboarding-skip" aria-label="Пропустить" lang="ru" tabIndex={active === index ? 0 : -1}
                  onClick={() => select(slides.length - 1)} />
                <button type="button" className="nv-onboarding-cta" aria-label={'Next onboarding screen: ' + slides[index + 1].title}
                  tabIndex={active === index ? 0 : -1} onClick={() => select(index + 1)} />
              </>}
            </div>
          })}
        </div>
      </div>
      <DemoControls demo={demo} controls={carouselId} count={slides.length} label="onboarding screen" />
    </div>
    <div className="nv-slot nv-onboarding-details nv-demo-captions" style={detailsStyle} aria-live={demo.playing ? 'off' : 'polite'}>
      {slides.map(({ title, description }, index) => <div key={title} aria-hidden={active !== index}>
        <span className="nv-onboarding-label">{String(index + 1).padStart(2, '0')} / 05</span>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>)}
    </div>
  </>
}

export function MealPlan({ explanations }: { explanations: ReactNode[] }) {
  const demo = useDemoPlayback({ axis: 'y', stops: mealPlanStops, dwell: 2500, duration: 850 })
  const planId = useId()

  return <>
    <div className="nv-meal-device">
      <div className="nv-meal-viewport" id={planId} role="region" aria-label="Scrollable meal plan preview" aria-description="Focus the phone to scroll the plan manually." tabIndex={0}
        data-auto-playing={demo.playing || undefined}
        ref={demo.viewport} onScroll={event => demo.updateActive(event.currentTarget)}
        onFocus={demo.pause} onPointerDown={demo.pause}
        onKeyDown={event => {
          if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key)) demo.pause()
        }}>
        <img src={mealPlanImage} alt="Continuous meal plan, from personalized nutrition targets to ordering the full plan" width="750" height="8506" fetchPriority="low" onLoad={demo.markReady} />
      </div>
      <DemoControls demo={demo} controls={planId} count={explanations.length} label="meal plan stop" />
    </div>
    <div className="nv-meal-details nv-demo-captions" aria-live={demo.playing ? 'off' : 'polite'}>
      {explanations.map((explanation, index) => <div key={index} aria-hidden={demo.active !== index}>{explanation}</div>)}
    </div>
  </>
}
