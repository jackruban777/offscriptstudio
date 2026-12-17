import { useCallback, useEffect, useRef, useState } from 'react'
import { Eye, X } from 'lucide-react'
import { ProjectArt, projectAspect } from '../art/Artwork'
import { projects, type Project, type ProjectId } from '../data/content'
import { Button, Dash, Reveal, Title, type EnquireFn } from './ui'

const span: Record<ProjectId, string> = {
  apex: 'lg:col-span-7', voltedge: 'lg:col-span-5',
  launch: 'lg:col-span-4', woodora: 'lg:col-span-8',
  nova: 'lg:col-span-8', annualday: 'lg:col-span-4',
}
// Row order on desktop: apex+volt, launch+woodora, nova+annualday; mobile follows content order
const order: ProjectId[] = ['apex', 'voltedge', 'launch', 'woodora', 'nova', 'annualday']

function ProjectDialog({ project, onClose, onEnquire }: { project: Project; onClose: () => void; onEnquire: EnquireFn }) {
  const ref = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { onClose(); return }
      if (e.key !== 'Tab' || !ref.current) return
      const f = ref.current.querySelectorAll<HTMLElement>('button, a[href]')
      if (!f.length) return
      const first = f[0], last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = overflow; prev?.focus() }
  }, [onClose])

  const portrait = project.id === 'launch' || project.id === 'annualday'
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-ink/75 p-3 sm:p-6" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby="dlg-title" className="relative mx-auto grid max-w-6xl bg-paper text-charcoal lg:grid-cols-12">
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close project" className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center bg-paper/95 hover:bg-orange">
          <X size={20} strokeWidth={1.5} />
        </button>
        <div className="flex items-center justify-center bg-beige p-5 sm:p-8 lg:col-span-7">
          <div className={`w-full overflow-hidden bg-white shadow-[0_2px_4px_rgba(36,36,36,0.14),0_20px_44px_-20px_rgba(36,36,36,0.35)] ${projectAspect[project.id]} ${portrait ? 'max-w-[380px]' : ''}`}>
            <ProjectArt id={project.id} fit="meet" />
          </div>
        </div>
        <div className="flex flex-col p-6 sm:p-10 lg:col-span-5">
          <p className="flex items-center gap-2 text-sm font-medium text-muted"><Dash className="h-0.5 w-5" />Concept project · fictional client</p>
          <h3 id="dlg-title" className="display mt-4 text-4xl sm:text-5xl">{project.name}</h3>
          <p className="mt-3 font-medium text-orange-ink">{project.category}</p>
          <p className="mt-5 text-charcoal/80">{project.description}</p>
          <h4 className="mt-8 text-sm font-medium text-muted">What this concept shows</h4>
          <ul className="mt-3 space-y-2">
            {project.shows.map((s) => (<li key={s} className="flex items-start gap-3 text-[0.95rem]"><Dash className="mt-[0.6em] h-0.5 w-3" />{s}</li>))}
          </ul>
          <p className="mt-8 border-t border-charcoal/15 pt-5 text-sm text-muted">
            This is a sample created by Offscript Studio to demonstrate its design and development capabilities. It is not a real client or a completed commercial project.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 lg:mt-auto lg:pt-6">
            <Button variant="accent" onClick={() => { onEnquire({ service: project.enquiry, note: `I'd like something similar to the “${project.name}” concept.` }); onClose() }}>Request something similar</Button>
            <Button variant="outline" arrow={false} onClick={onClose}>Close</Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Work({ onEnquire }: { onEnquire: EnquireFn }) {
  const [openId, setOpenId] = useState<ProjectId | null>(null)

  useEffect(() => {
    const m = window.location.hash.match(/^#work\/(\w+)$/)
    const found = m && projects.find((p) => p.id === m[1])
    if (found) setOpenId(found.id)
  }, [])

  const open = (id: ProjectId) => { setOpenId(id); history.replaceState(null, '', `#work/${id}`) }
  const close = useCallback(() => { setOpenId(null); history.replaceState(null, '', '#work') }, [])
  const current = projects.find((p) => p.id === openId)

  return (
    <section id="work" aria-labelledby="work-title" className="on-dark bg-charcoal py-24 text-paper lg:py-32">
      <div className="wrap">
        <Reveal className="grid gap-6 pb-14 lg:grid-cols-12 lg:items-end lg:pb-20">
          <div className="lg:col-span-8">
            <p className="eyebrow mb-5 flex items-center gap-3"><Dash className="h-0.5 w-5" />Our work · concept projects</p>
            <div id="work-title"><Title className="text-[clamp(2.6rem,7vw,6rem)]">Our work speaks for itself.</Title></div>
          </div>
          <p className="max-w-sm text-lg text-paper/75 lg:col-span-4 lg:justify-self-end">
            Explore how our creative and digital solutions can transform the way businesses present themselves.
          </p>
        </Reveal>

        <p className="mb-10 max-w-2xl border-l-2 border-orange pl-4 text-sm text-paper/75">
          Every project below is a fictional demonstration created by Offscript Studio to show what we can design and build. None of them is a real client or a completed commercial project.
        </p>

        <div className="grid gap-x-6 gap-y-16 lg:grid-cols-12 lg:gap-y-20">
          {order.map((id, i) => {
            const p = projects.find((x) => x.id === id)!
            return (
              <Reveal key={id} delay={(i % 2) * 0.06} className={`${span[id]} flex flex-col`}>
                <button type="button" onClick={() => open(id)} aria-label={`View ${p.name} concept project`} className="group relative block w-full overflow-hidden bg-white text-left">
                  <div className={`${projectAspect[id]} w-full`}><ProjectArt id={id} /></div>
                  <span className="absolute left-3 top-3 bg-ink/90 px-2.5 py-1 text-xs font-medium text-paper">Concept project</span>
                  <span className="absolute inset-0 flex items-end bg-ink/0 p-4 transition-colors duration-300 ease-studio group-hover:bg-ink/35">
                    <span className="inline-flex translate-y-1 items-center gap-2 bg-orange px-3 py-2 text-sm font-medium text-ink opacity-0 transition duration-300 ease-studio group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                      <Eye size={16} strokeWidth={1.5} />View concept
                    </span>
                  </span>
                </button>
                <div className="mt-5 flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
                  <div className="flex gap-4">
                    <span className="tnum pt-1.5 font-display text-sm font-medium text-orange">{p.n}</span>
                    <div>
                      <h3 className="font-display text-2xl font-semibold">{p.name}</h3>
                      <p className="text-sm font-medium text-muted-dark">{p.category}</p>
                    </div>
                  </div>
                  <Button variant="outline-light" size="sm" onClick={() => open(id)}>View Project</Button>
                </div>
                <p className="mt-3 max-w-md pl-8 text-[0.95rem] text-paper/70">{p.description}</p>
              </Reveal>
            )
          })}
        </div>
      </div>
      {current && <ProjectDialog project={current} onClose={close} onEnquire={onEnquire} />}
    </section>
  )
}
