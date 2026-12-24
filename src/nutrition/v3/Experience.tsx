import { useId, useRef, useState, type ReactNode } from 'react'
import mealPlanImage from './meal-plan.webp'

export const assetRoot = import.meta.env.BASE_URL + 'nutrition-v3/'

const slides = [1, 2, 3, 4, 5]
const slideNames = ['Meet the assistant', 'Personalized recommendations', 'Plan your week', 'Shop for the plan', 'Get started']

export function Onboarding() {
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const carouselId = useId()
  const go = (index: number) => {
    const viewport = track.current
    if (!viewport) return
    const target = Math.min(slides.length - 1, Math.max(0, index))
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    viewport.scrollTo({ left: target * viewport.clientWidth, behavior: reducedMotion ? 'instant' : 'smooth' })
  }

  return <div className="nv-onboarding-device">
    <div className="nv-onboarding-track" id={carouselId} role="region" aria-label="Onboarding preview" tabIndex={0} ref={track}
      onScroll={event => {
        const node = event.currentTarget
        setActive(Math.round(node.scrollLeft / node.clientWidth))
      }}
      onKeyDown={event => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
        event.preventDefault()
        go(active + (event.key === 'ArrowRight' ? 1 : -1))
      }}>
      {slides.map((slide, index) => <div className="nv-onboarding-slide" key={slide}>
        <img src={assetRoot + 'onboarding-' + slide + '.webp'} width="208" height="444" alt={slideNames[index]} loading="lazy" />
        {index < slides.length - 1 && <button className="nv-onboarding-cta" aria-label={'Next onboarding screen: ' + slideNames[index + 1]} tabIndex={active === index ? 0 : -1} onClick={() => go(index + 1)} />}
      </div>)}
    </div>
    <div className="nv-onboarding-controls">
      <button type="button" aria-label="Previous onboarding screen" aria-controls={carouselId} onClick={() => go(active - 1)} disabled={active === 0}>‹</button>
      <span aria-live="polite">{active + 1} / {slides.length}</span>
      <button type="button" aria-label="Next onboarding screen" aria-controls={carouselId} onClick={() => go(active + 1)} disabled={active === slides.length - 1}>›</button>
    </div>
  </div>
}

export function MealPlan({ explanations }: { explanations: ReactNode[] }) {
  const [active, setActive] = useState(0)
  return <>
    <div className="nv-meal-viewport" role="region" aria-label="Scrollable meal plan preview" tabIndex={0}
      onScroll={event => {
        const viewport = event.currentTarget
        const progress = viewport.scrollTop / Math.max(1, viewport.scrollHeight - viewport.clientHeight)
        setActive(progress >= .75 ? 2 : progress >= .16 ? 1 : 0)
      }}>
      <img src={mealPlanImage} alt="Continuous meal plan, from personalized nutrition targets to ordering the full plan" width="750" height="8506" loading="lazy" />
    </div>
    <div className="nv-meal-details" aria-live="polite">{explanations[active]}</div>
  </>
}
