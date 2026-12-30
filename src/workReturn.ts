import type { MouseEvent } from 'react'

type WorkPosition = {
  index: number
  progress: number
  home: string
  casePath: string
}

const key = 'portfolio-work-position'
const pendingKey = key + '-return'
const storageKey = (name: string) => import.meta.env.BASE_URL + name

export function isSameTabClick(event: MouseEvent) {
  return event.button === 0 && !event.defaultPrevented && !event.metaKey &&
    !event.ctrlKey && !event.shiftKey && !event.altKey
}

export function saveWorkPosition(href: string, index: number, progress: number) {
  const target = new URL(href, location.href)
  const position: WorkPosition = {
    index, progress, home: location.href,
    casePath: target.pathname + target.search,
  }
  history.replaceState({ ...history.state, [key]: position }, '')
  try {
    sessionStorage.setItem(storageKey(key), JSON.stringify(position))
  } catch {
    // The browser's history can still restore the source entry.
  }
}

export function workHistoryPosition(): WorkPosition | undefined {
  return history.state?.[key]
}

export function takeWorkReturn(): WorkPosition | undefined {
  try {
    const raw = sessionStorage.getItem(storageKey(pendingKey))
    if (raw) {
      sessionStorage.removeItem(storageKey(pendingKey))
      return JSON.parse(raw) as WorkPosition
    }
  } catch {
    // Treat sessions without storage as ordinary visits.
  }
  const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
  return navigation?.type === 'back_forward' ? workHistoryPosition() : undefined
}

export function returnToWork(event: MouseEvent<HTMLAnchorElement>) {
  if (!isSameTabClick(event)) return
  try {
    const raw = sessionStorage.getItem(storageKey(key))
    if (!raw) return
    const position: WorkPosition = JSON.parse(raw)
    if (position.casePath !== location.pathname + location.search ||
        position.home.split('#')[0] !== document.referrer.split('#')[0]) return
    sessionStorage.setItem(storageKey(pendingKey), raw)
  } catch {
    return
  }
  event.preventDefault()
  location.assign(import.meta.env.BASE_URL)
}
