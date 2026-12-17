import { useState } from 'react'
import { reasons } from '../data/content'
import { Dash, Reveal, Title } from './ui'

export default function Why() {
  const [hot, setHot] = useState<number | null>(null)
  return (
    <section id="why" aria-labelledby="why-title" className="py-24 lg:py-32">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow mb-5 flex items-center gap-3"><Dash className="h-0.5 w-5" />Why Offscript Studio</p>
            <div id="why-title"><Title className="text-[clamp(2.4rem,5.4vw,4.75rem)]">Why choose Offscript Studio?</Title></div>
            {/* a broken grid of eight offset rectangles, one per reason; the active reason fills its rectangle */}
            <div aria-hidden className="mt-10 max-w-[300px] space-y-2">
              {[[0, 1, 2, 3], [4, 5, 6, 7]].map((row, r) => (
                <div key={r} className={`flex items-end gap-2 ${r ? 'ml-8' : ''}`}>
                  {row.map((i) => (
                    <span key={i} className={`border transition-colors duration-200 ease-studio ${['w-14 h-9', 'w-8 h-12', 'w-20 h-7', 'w-10 h-10', 'w-9 h-8', 'w-16 h-11', 'w-8 h-6', 'w-20 h-9'][i]} ${hot === i ? 'border-orange bg-orange' : 'border-charcoal'}`} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.06} className="lg:col-span-7">
          <ol className="border-t border-charcoal">
            {reasons.map((r, i) => (
              <li
                key={r.title}
                onMouseEnter={() => setHot(i)} onMouseLeave={() => setHot(null)}
                onFocus={() => setHot(i)} onBlur={() => setHot(null)}
                tabIndex={0}
                className="grid grid-cols-[2.25rem_1fr] gap-x-3 border-b border-charcoal/20 py-5 outline-offset-[-2px] sm:py-6"
              >
                <span className="tnum pt-1.5 font-display text-sm font-medium text-orange-ink">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="font-display text-[clamp(1.35rem,2.4vw,2rem)] font-semibold leading-tight tracking-tight">{r.title}</h3>
                  <p className="mt-1.5 text-[0.95rem] text-charcoal/75">{r.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
