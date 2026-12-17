import { InviteArt, VoltArt } from '../art/Artwork'
import { services } from '../data/content'
import { Button, Dash, Reveal, Title } from './ui'

type Svc = (typeof services)[keyof typeof services]

function Num({ n, dark }: { n: string; dark?: boolean }) {
  return <span className={`tnum font-display text-sm font-medium ${dark ? 'text-orange' : 'text-orange-ink'}`}>Service {n}</span>
}

function Bullets({ items, cols = 2, big = false, dark = false }: { items: readonly string[]; cols?: 1 | 2; big?: boolean; dark?: boolean }) {
  return (
    <ul className={`grid gap-x-8 ${cols === 2 ? 'sm:grid-cols-2' : ''} ${big ? 'gap-y-3' : 'gap-y-2'}`}>
      {items.map((it) => (
        <li key={it} className={`flex items-start gap-3 ${big ? 'font-display text-xl font-medium leading-snug sm:text-2xl' : 'text-[0.95rem]'} ${dark ? 'text-paper' : 'text-charcoal'}`}>
          <Dash className={`${big ? 'mt-[0.55em]' : 'mt-[0.6em]'} h-0.5 w-3`} />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  )
}

function Web({ s }: { s: Svc }) {
  return (
    <Reveal className="grid gap-10 border-t border-charcoal py-14 lg:grid-cols-12 lg:gap-12 lg:py-20">
      <div className="lg:col-span-5">
        <Num n={s.n} />
        <h3 className="display mt-3 text-4xl lg:text-5xl">{s.title}</h3>
        <p className="mt-5 max-w-md text-charcoal/80">{s.description}</p>
        <div className="mt-8"><Button href={s.target} variant="outline">{s.cta}</Button></div>
      </div>
      <div className="lg:col-span-7 lg:pt-8"><Bullets items={s.items} big /></div>
    </Reveal>
  )
}

function Catalogue({ s }: { s: Svc }) {
  return (
    <Reveal className="bg-beige">
      <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-14 lg:p-14">
        <div className="order-2 lg:order-1 lg:col-span-7">
          <div className="overflow-hidden bg-white shadow-[0_2px_4px_rgba(36,36,36,0.14),0_18px_40px_-20px_rgba(36,36,36,0.3)]">
            <div className="aspect-[10/7]"><VoltArt /></div>
          </div>
          <p className="mt-3 text-xs text-muted">Concept: VoltEdge Electricals catalogue (fictional)</p>
        </div>
        <div className="order-1 lg:order-2 lg:col-span-5">
          <div className="flex items-center gap-3"><Num n={s.n} /><span className="flex items-center gap-2 border border-charcoal/25 px-2.5 py-0.5 text-xs font-medium"><Dash className="h-0.5 w-3" />Key offering</span></div>
          <h3 className="display mt-3 text-4xl lg:text-6xl">{s.title}</h3>
          <p className="mt-5 text-charcoal/80">{s.description}</p>
          <div className="mt-7"><Bullets items={s.items} /></div>
          <div className="mt-9"><Button href={s.target}>{s.cta}</Button></div>
        </div>
      </div>
    </Reveal>
  )
}

function Creative({ s }: { s: Svc }) {
  return (
    <Reveal className="on-dark mt-4 bg-charcoal text-paper">
      <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-14">
        <div className="lg:col-span-5">
          <Num n={s.n} dark />
          <h3 className="display mt-3 text-4xl lg:text-5xl">{s.title}</h3>
          <p className="mt-5 max-w-md text-paper/75">{s.description}</p>
          <div className="mt-8"><Button href={s.target} variant="light">{s.cta}</Button></div>
        </div>
        <p className="font-display text-[clamp(1.6rem,3.4vw,2.75rem)] font-medium leading-[1.2] text-paper lg:col-span-7" style={{ fontStretch: '90%' }}>
          {s.items.map((it, i) => (
            <span key={it}>
              {it}
              {i < s.items.length - 1 && <Dash className="mx-[0.4em] h-[0.06em] min-h-[2px] w-[0.5em] align-middle" />}
            </span>
          ))}
        </p>
      </div>
    </Reveal>
  )
}

function Branding({ s }: { s: Svc }) {
  const sw = [['#242424', 'Charcoal'], ['#FF6538', 'Orange'], ['#E9E3D8', 'Beige'], ['#777777', 'Grey']]
  return (
    <Reveal className="grid gap-10 border-t border-charcoal py-14 lg:grid-cols-12 lg:gap-12 lg:py-20">
      <div className="lg:col-span-5 lg:order-2">
        <Num n={s.n} />
        <h3 className="display mt-3 text-4xl lg:text-5xl">{s.title}</h3>
        <p className="mt-5 max-w-md text-charcoal/80">{s.description}</p>
        <div className="mt-6"><Bullets items={s.items} /></div>
        <div className="mt-8"><Button href={s.target} variant="outline">{s.cta}</Button></div>
      </div>
      <div className="lg:col-span-7 lg:order-1" aria-hidden>
        <div className="grid grid-cols-4 gap-0 border border-charcoal/15">
          {sw.map(([c, n]) => (
            <div key={c} className="flex h-44 flex-col justify-end p-3 text-xs sm:h-60" style={{ background: c, color: c === '#E9E3D8' ? '#242424' : '#F7F5EF' }}>
              <span className="font-medium">{n}</span><span className="tnum opacity-80">{c}</span>
            </div>
          ))}
        </div>
        <div className="mt-px flex items-end justify-between border border-t-0 border-charcoal/15 p-5">
          <span className="font-display text-7xl font-semibold leading-none sm:text-8xl">Aa</span>
          <span className="text-right text-sm text-muted">Typeface pairing<br />Logo · Card · Brochure</span>
        </div>
      </div>
    </Reveal>
  )
}

function Invitation({ s }: { s: Svc }) {
  return (
    <Reveal className="grid gap-8 border-t border-charcoal py-14 sm:grid-cols-[180px_1fr] lg:grid-cols-[220px_1fr_auto] lg:items-center lg:gap-12 lg:py-20">
      <div className="w-40 overflow-hidden bg-white shadow-[0_2px_4px_rgba(36,36,36,0.14),0_14px_30px_-16px_rgba(36,36,36,0.3)] sm:w-full">
        <div className="aspect-[3/4]"><InviteArt /></div>
      </div>
      <div>
        <Num n={s.n} />
        <h3 className="display mt-3 text-4xl lg:text-5xl">{s.title}</h3>
        <p className="mt-5 max-w-xl text-charcoal/80">{s.description}</p>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted">{s.items.join(' · ')}</p>
      </div>
      <div className="sm:col-span-2 lg:col-span-1"><Button href={s.target} variant="outline">{s.cta}</Button></div>
    </Reveal>
  )
}

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-paper py-24 lg:py-32">
      <div className="wrap">
        <Reveal className="grid gap-6 pb-14 lg:grid-cols-12 lg:items-end lg:pb-20">
          <div className="lg:col-span-8">
            <p className="eyebrow mb-5 flex items-center gap-3"><Dash className="h-0.5 w-5" />Our services</p>
            <div id="services-title"><Title className="text-[clamp(2.6rem,7vw,6rem)]">What we create.</Title></div>
          </div>
          <p className="max-w-sm text-lg text-charcoal/80 lg:col-span-4 lg:justify-self-end">
            Everything your business needs to build, present and grow its digital identity.
          </p>
        </Reveal>
        <Web s={services.web} />
        <Catalogue s={services.catalogue} />
        <Creative s={services.creative} />
        <Branding s={services.branding} />
        <Invitation s={services.invitation} />
      </div>
    </section>
  )
}
