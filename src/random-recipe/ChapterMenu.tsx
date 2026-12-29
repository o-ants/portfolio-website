import { useEffect, useRef, useState } from 'react'
import { chapters } from './content'
import { CaseBackLink } from '../CaseBackLink'

type Chapter = { id: string; label: string }

export function ChapterMenu({ items = chapters, menuId = 'rr-contents' }: { items?: readonly Chapter[]; menuId?: string }) {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(false)
  const bar = useRef<HTMLDivElement>(null)
  const menu = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const sections = items.map(({ id }) => document.getElementById(id))
    const update = () => {
      const threshold = (bar.current?.getBoundingClientRect().bottom ?? 0) + 10
      let current = 0
      sections.forEach((section, index) => {
        if (section && section.getBoundingClientRect().top <= threshold) current = index
      })
      setActive(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [items])
  useEffect(() => {
    if (!open) return
    const outside = (event: PointerEvent) => {
      if (!menu.current?.contains(event.target as Node)) setOpen(false)
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); trigger.current?.focus() }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [open])
  return <div className="case-chapter-bar" ref={bar}><CaseBackLink /><div className="case-chapter-menu" ref={menu}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}>
    <button className="case-chapter-trigger" type="button" ref={trigger} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(!open)}>
      <span className="case-menu-label">{items[active].label}</span><span aria-hidden="true" className="case-chapter-chevron" />
    </button>
    <nav id={menuId} aria-label="Case chapters" hidden={!open}>
      {items.map(({ id, label }, index) => <a key={id} href={'#' + id}
        aria-current={index === active ? 'location' : undefined}
        onClick={() => { setOpen(false); document.getElementById(id)?.focus({ preventScroll: true }) }}>{label}</a>)}
    </nav>
  </div></div>
}
