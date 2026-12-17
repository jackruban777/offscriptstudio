import { ApexArt, LaunchArt, NovaArt, VoltArt } from '../art/Artwork'
import { Button, Dash, Reveal } from './ui'

function Mark({ pos }: { pos: string }) {
  return <span aria-hidden className={`absolute h-3 w-3 border-charcoal/40 ${pos}`} />
}

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="border-b border-charcoal/10">
      <div className="wrap grid items-center gap-12 py-12 sm:py-16 lg:min-h-[calc(100svh-65px)] lg:grid-cols-12 lg:gap-10 lg:py-14">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="eyebrow mb-6 flex items-center gap-3"><Dash className="h-0.5 w-5" />Digital agency · Websites, catalogues, branding</p>
            <h1 id="hero-title" className="display text-[clamp(2.6rem,6.2vw,5.5rem)]">
              We build digital experiences that move businesses forward<Dash className="ml-[0.1em] h-[0.065em] w-[0.34em] min-h-[3px] min-w-4" />
            </h1>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-charcoal/80">
              From professional websites and digital product catalogues to creative advertisements and branding, we help businesses turn their ideas into a powerful digital presence.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="#services">Explore Our Services</Button>
              <Button href="#work" variant="outline">View Our Work</Button>
            </div>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-charcoal/15 pt-5 text-sm font-medium tracking-[0.06em] text-charcoal">
              <span>CREATIVE THINKING.</span><span>DIGITAL SOLUTIONS.</span><span>REAL RESULTS.</span>
            </p>
          </Reveal>
        </div>

        {/* Proof sheet: the one rich moment on this screen */}
        <Reveal delay={0.12} className="lg:col-span-6">
          <figure aria-label="Concept work: a website, a digital catalogue, an advertisement and a brand identity">
            <div className="relative p-5">
              <Mark pos="left-0 top-0 border-l border-t" /><Mark pos="right-0 top-0 border-r border-t" />
              <Mark pos="bottom-0 left-0 border-b border-l" /><Mark pos="bottom-0 right-0 border-b border-r" />
              <div className="grid grid-cols-6 gap-2.5 bg-beige p-2.5">
                <div className="col-span-4 aspect-[10/7] overflow-hidden bg-white shadow-[0_1px_2px_rgba(36,36,36,0.12)]"><ApexArt /></div>
                <div className="relative col-span-2 overflow-hidden bg-white shadow-[0_1px_2px_rgba(36,36,36,0.12)]"><div className="absolute inset-0"><LaunchArt /></div></div>
                <div className="col-span-3 aspect-[10/7] overflow-hidden bg-white shadow-[0_1px_2px_rgba(36,36,36,0.12)]"><VoltArt /></div>
                <div className="col-span-3 aspect-[10/7] overflow-hidden bg-white shadow-[0_1px_2px_rgba(36,36,36,0.12)]"><NovaArt /></div>
              </div>
            </div>
            <figcaption className="mt-2 flex justify-between px-5 text-xs text-muted">
              <span>Website · Catalogue · Advertisement · Brand identity</span>
              <span>Concept work</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
