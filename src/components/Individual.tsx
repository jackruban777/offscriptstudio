import { individualServices } from '../data/content'
import { Button, Dash, Reveal, Title, type EnquireFn } from './ui'

export default function Individual({ onEnquire }: { onEnquire: EnquireFn }) {
  const half = Math.ceil(individualServices.length / 2)
  const cols = [individualServices.slice(0, half), individualServices.slice(half)]
  return (
    <section id="individual" aria-labelledby="individual-title" className="bg-beige py-24 lg:py-32">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow mb-5 flex items-center gap-3"><Dash className="h-0.5 w-5" />Individual services</p>
          <div id="individual-title"><Title className="text-[clamp(2.4rem,5vw,4.25rem)]">Need something specific?</Title></div>
          <p className="mt-6 max-w-sm text-charcoal/80">Buy a single service without choosing a package. Starting prices shown.</p>
          <div className="mt-8">
            <Button onClick={() => onEnquire({ service: 'Other', note: 'I would like a custom quote for: ' })}>Request a Custom Quote</Button>
          </div>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-8">
          <div className="grid gap-x-12 md:grid-cols-2">
            {cols.map((col, ci) => (
              <ul key={ci} className="border-t border-charcoal">
                {col.map((s) => (
                  <li key={s.name} className="flex items-baseline gap-3 border-b border-charcoal/20 py-4">
                    <span className="font-medium">{s.name}</span>
                    <span aria-hidden className="relative -top-1 min-w-4 flex-1 border-b border-dotted border-charcoal/40" />
                    <span className="tnum whitespace-nowrap font-display text-xl font-semibold">{s.price}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
