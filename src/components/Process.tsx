import { process } from '../data/content'
import { Dash, Reveal, Title } from './ui'

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="bg-beige py-24 lg:py-32">
      <div className="wrap">
        <Reveal className="pb-14 lg:pb-20">
          <p className="eyebrow mb-5 flex items-center gap-3"><Dash className="h-0.5 w-5" />Our working process</p>
          <div id="process-title"><Title className="text-[clamp(2.6rem,7vw,6rem)]">From idea to delivery.</Title></div>
        </Reveal>

        <Reveal>
          <ol className="relative grid gap-0 lg:grid-cols-7 lg:gap-6">
            {/* desktop rail */}
            <span aria-hidden className="absolute left-0 right-0 top-[7px] hidden h-px bg-charcoal lg:block" />
            {process.map((s, i) => (
              <li key={s.n} className="relative flex gap-5 pb-10 last:pb-0 lg:block lg:pb-0">
                {/* mobile rail */}
                {i < process.length - 1 && <span aria-hidden className="absolute bottom-0 left-[7px] top-3 w-px bg-charcoal lg:hidden" />}
                <span aria-hidden className={`relative z-10 block mt-[11px] h-[3px] w-4 shrink-0 lg:mt-[6px] lg:w-7 ${i === process.length - 1 ? 'bg-orange' : 'bg-charcoal'}`} />
                <div className="lg:mt-6">
                  <span className="tnum font-display text-sm font-medium text-orange-ink">{s.n}</span>
                  <h3 className="display mt-1 text-3xl lg:text-[1.75rem] xl:text-3xl">{s.title}</h3>
                  <p className="mt-3 max-w-xs text-[0.95rem] text-charcoal/75">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
