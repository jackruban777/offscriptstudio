import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../data/content'
import { Button, Logo } from './ui'

export default function Nav({ onStart }: { onStart: () => void }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const btnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1))
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); btnRef.current?.focus() } }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-charcoal/10 bg-paper">
      <nav aria-label="Primary" className="wrap flex h-16 items-center justify-between">
        <a href="#home" aria-label="Offscript Studio — home" onClick={() => setOpen(false)}><Logo /></a>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((l) => {
            const on = active === l.href.slice(1)
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={on ? 'true' : undefined}
                  className={`relative py-2 text-[0.95rem] transition-colors duration-200 ease-studio hover:text-charcoal ${on ? 'text-charcoal' : 'text-muted'} after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:bg-orange after:transition-transform after:duration-300 after:ease-studio ${on ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'}`}
                >
                  {l.label}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-3">
          <Button variant="accent" size="sm" onClick={onStart} className="hidden sm:inline-flex">Start a Project</Button>
          <button
            ref={btnRef}
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center border border-charcoal/20 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-charcoal/10 bg-paper lg:hidden">
          <ul className="wrap flex flex-col py-2">
            {navLinks.map((l) => (
              <li key={l.href} className="border-b border-charcoal/10">
                <a href={l.href} onClick={() => setOpen(false)} className="flex h-14 items-center justify-between font-display text-2xl font-semibold uppercase" style={{ fontStretch: '85%' }}>
                  {l.label}
                  <span aria-hidden className="h-0.5 w-5 bg-orange" />
                </a>
              </li>
            ))}
            <li className="py-4">
              <Button variant="accent" className="w-full" onClick={() => { setOpen(false); onStart() }}>Start a Project</Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
