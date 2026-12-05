import { useEffect, useId, useRef, useState } from 'react'
import illustration from './assets/layout/hero-illustration.webp'
import photo from './assets/layout/hero-photo.webp'

import { createPortraitParticles } from './portraitParticles'

const surfaceSize = 768
const duration = 560
const clamp = (value: number) => Math.min(1, Math.max(0, value))
const smooth = (value: number) => {
  const t = clamp(value)
  return t * t * (3 - 2 * t)
}

export default function HeroPortrait() {
  const ringId = useId()
  const canvas = useRef<HTMLCanvasElement>(null)
  const avatar = useRef<HTMLImageElement>(null)
  const realPhoto = useRef<HTMLImageElement>(null)
  const progress = useRef(0)
  const renderer = useRef<ReturnType<typeof createPortraitParticles> | undefined>(undefined)
  useEffect(() => () => { renderer.current?.dispose(); renderer.current = undefined }, [])
  const [hovered, setHovered] = useState(false)
  const [pinned, setPinned] = useState(false)
  const [imagesReady, setImagesReady] = useState(false)
  const showPhoto = imagesReady && (hovered || pinned)

  const checkImages = () => {
    if (avatar.current?.naturalWidth && realPhoto.current?.naturalWidth) setImagesReady(true)
  }

  useEffect(() => {
    if (!imagesReady || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const layer = canvas.current
    const source = avatar.current
    const destination = realPhoto.current
    if (layer && source && destination && renderer.current === undefined) {
      renderer.current = createPortraitParticles(layer, source, destination)
      renderer.current?.draw(0)
    }
  }, [imagesReady])

  useEffect(() => {
    const layer = canvas.current
    const source = avatar.current
    const destination = realPhoto.current
    if (!layer || !source || !destination) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const target = showPhoto ? 1 : 0
    let frame = 0

    const paint = (amount: number, animated: boolean) => {
      progress.current = amount
      const particles = animated && renderer.current?.draw(amount)
      const avatarOpacity = particles ? smooth(1 - amount / .16) : 1 - amount
      const photoOpacity = particles ? smooth((amount - .84) / .16) : amount
      layer.style.visibility = particles ? 'visible' : 'hidden'
      source.style.opacity = String(avatarOpacity)
      destination.style.opacity = String(photoOpacity)
    }

    const start = () => {
      cancelAnimationFrame(frame)
      const from = progress.current
      if (preference.matches || !source.naturalWidth || !destination.naturalWidth || from === target) {
        paint(target, false)
        return
      }
      if (renderer.current === undefined) renderer.current = createPortraitParticles(layer, source, destination)
      const launched = performance.now()
      const draw = (now: number) => {
        const elapsed = Math.min(1, (now - launched) / (duration * Math.abs(target - from)))
        paint(from + (target - from) * elapsed, elapsed < 1)
        if (elapsed < 1) frame = requestAnimationFrame(draw)
      }
      frame = requestAnimationFrame(draw)
    }

    start()
    preference.addEventListener('change', start)
    return () => {
      cancelAnimationFrame(frame)
      preference.removeEventListener('change', start)
    }
  }, [showPhoto])

  return <div className="folio-portrait">
    <svg viewBox="0 0 432 432" aria-hidden="true" focusable="false">
      <defs><path id={ringId} d="M216 12a204 204 0 1 1 0 408a204 204 0 1 1 0-408" /></defs>
      <text><textPath href={`#${ringId}`} textLength="1277" lengthAdjust="spacing">
        • PRODUCT DESIGNER • 5+ YEARS • B2B • B2C • PRODUCT DESIGNER • 5+ YEARS • B2B • B2C
      </textPath></text>
    </svg>
    <button type="button" className="folio-portrait-button" aria-label="Show Olga’s photo" aria-pressed={pinned}
      onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true) }}
      onPointerLeave={() => setHovered(false)}
      onPointerCancel={() => setHovered(false)}
      onClick={event => {
        const pointerType = (event.nativeEvent as PointerEvent).pointerType
        if (!pointerType || pointerType === 'touch' || pointerType === 'pen') setPinned(value => !value)
      }}>
      <img ref={realPhoto} className="folio-portrait-photo" src={photo} alt="" width="772" height="772" draggable={false} onLoad={checkImages} />
      <img ref={avatar} src={illustration} alt="" width="772" height="772" draggable={false} fetchPriority="high" onLoad={checkImages} />
      <canvas ref={canvas} width={surfaceSize} height={surfaceSize} aria-hidden="true" />
    </button>
  </div>
}
