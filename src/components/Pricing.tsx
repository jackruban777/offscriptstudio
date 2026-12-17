import { formatINR, packages, type Package } from '../data/content'
import { Button, Dash, Reveal, Title, type EnquireFn } from './ui'

function Panel({ p, onEnquire }: { p: Package; onEnquire: EnquireFn }) {
  const dark = p.id === 'complete'
  const wide = p.id === 'complete'
  return (
    <div
      id={`pkg-${p.id}`}
      className={`pkg-target flex flex-col border-b border-r border-charcoal/20 p-6 sm:p-8 ${dark ? 'on-dark bg-charcoal text-paper' : 'bg-paper'} ${wide ? 'md:col-span-2 lg:col-span-1' : ''}`}
    >
      <div className="flex items-start justify-between gap-4">
        <span className={`tnum font-display text-sm font-medium ${dark ? 'text-orange' : 'text-orange-ink'}`}>Package {p.n}</span>
        <span className={`text-sm ${dark ? 'text-muted-dark' : 'text-muted'}`}>{p.kind}</span>
      </div>
      <h3 className="display mt-4 text-4xl lg:text-[2.6rem]">{p.name}</h3>
      <div className="mt-2 h-7">
        {p.tag && (
          <span className={`inline-flex items-center gap-2 text-sm font-medium ${dark ? 'text-paper' : 'text-charcoal'}`}>
            <Dash className="h-0.5 w-5" />{p.tag}
          </span>
        )}
      </div>
      <p className={`mt-5 flex items-baseline gap-2 ${dark ? 'text-paper' : 'text-charcoal'}`}>
        <span className="tnum font-display text-6xl font-semibold leading-none tracking-tight">{formatINR(p.price)}</span>
      </p>
      <p className={`mt-2 text-sm ${dark ? 'text-muted-dark' : 'text-muted'}`}>Starting price</p>
      <p className={`mt-6 min-h-[3.2rem] ${dark ? 'text-paper/80' : 'text-charcoal/80'}`}>{p.description}</p>
      <ul className={`mt-6 flex-1 space-y-2 border-t pt-6 text-[0.95rem] ${dark ? 'border-paper/20' : 'border-charcoal/15'}`}>
        {p.features.map((f) => (
          <li key={f} className="flex items-start gap-3"><Dash className="mt-[0.6em] h-0.5 w-3 !bg-current opacity-60" />{f}</li>
        ))}
      </ul>
      <div className="mt-8">
        <Button
          className="w-full"
          variant={dark ? 'accent' : p.id === 'catalogue' ? 'accent' : 'primary'}
          onClick={() => onEnquire({ service: p.enquiry, note: `Package: ${p.name} (starting ${formatINR(p.price)})` })}
        >
          Get Started
        </Button>
      </div>
    </div>
  )
}

function Glance() {
  const sorted = [...packages].sort((a, b) => a.price - b.price)
  const max = Math.max(...packages.map((p) => p.price))
  return (
    <div className="mb-12 grid gap-8 lg:grid-cols-12">
      <h3 className="text-sm font-medium text-muted lg:col-span-3">Compare starting prices at a glance</h3>
      <ul className="space-y-2 lg:col-span-9">
        {sorted.map((p) => (
          <li key={p.id}>
            <a href={`#pkg-${p.id}`} className="group grid grid-cols-[7.5rem_1fr_4.5rem] items-center gap-3 text-sm sm:grid-cols-[10rem_1fr_5rem]">
              <span className="font-medium group-hover:underline">{p.name}</span>
              <span className="h-2 bg-beige"><span className="block h-full bg-charcoal transition-colors duration-200 group-hover:bg-orange" style={{ width: `${(p.price / max) * 100}%` }} /></span>
              <span className="tnum text-right">{formatINR(p.price)}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Pricing({ onEnquire }: { onEnquire: EnquireFn }) {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="py-24 lg:py-32">
      <div className="wrap">
        <Reveal className="grid gap-6 pb-14 lg:grid-cols-12 lg:items-end lg:pb-16">
          <div className="lg:col-span-9">
            <p className="eyebrow mb-5 flex items-center gap-3"><Dash className="h-0.5 w-5" />Our pricing</p>
            <div id="pricing-title"><Title className="text-[clamp(2.4rem,6.2vw,5.25rem)]">Quality digital solutions. Affordable pricing.</Title></div>
          </div>
          <p className="max-w-sm text-lg text-charcoal/80 lg:col-span-3 lg:justify-self-end">
            Choose a package that fits your business requirements. Custom solutions are also available.
          </p>
        </Reveal>

        <Reveal><Glance /></Reveal>

        <Reveal>
          <div className="grid border-l border-t border-charcoal/20 md:grid-cols-2 lg:grid-cols-3">
            {packages.map((p) => <Panel key={p.id} p={p} onEnquire={onEnquire} />)}
          </div>
        </Reveal>

        <p className="mt-8 max-w-3xl text-sm text-muted">
          All prices are starting prices. Final quotations depend on project requirements, content, features and complexity. Domain and hosting charges are separate unless specified.
        </p>
      </div>
    </section>
  )
}
