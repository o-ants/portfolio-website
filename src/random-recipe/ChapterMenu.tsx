import { useEffect, useRef, useState, type ReactNode } from 'react'
import { chapters } from './content'

type Chapter = { id: string; label: string }

export function ChapterMenu({ items = chapters, menuId = 'rr-contents', leading }: { items?: readonly Chapter[]; menuId?: string; leading?: ReactNode }) {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const sections = items.map(({ id }) => document.getElementById(id))
    const update = () => {
      let current = 0
      sections.forEach((section, index) => {
        if (section && section.getBoundingClientRect().top <= 110) current = index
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
  return <div className={leading ? 'rr-menu-anchor rr-menu-anchor--paired' : 'rr-menu-anchor'}>{leading}<div className="rr-menu" ref={menu}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}>
    <button ref={trigger} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(!open)}>
      <span className="case-menu-label">{items[active].label}</span><span aria-hidden="true" className="rr-menu-chevron" />
    </button>
    <nav id={menuId} aria-label="Case chapters" hidden={!open}>
      {items.map(({ id, label }, index) => <a key={id} href={'#' + id}
        aria-current={index === active ? 'location' : undefined}
        onClick={() => { setOpen(false); document.getElementById(id)?.focus({ preventScroll: true }) }}>{label}</a>)}
    </nav>
  </div></div>
}
